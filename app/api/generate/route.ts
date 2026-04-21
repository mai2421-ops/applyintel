import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createServerClient } from '@/lib/supabase'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { jobUrl, resumeText } = await req.json()

    if (!jobUrl || !resumeText) {
      return NextResponse.json({ error: 'Missing jobUrl or resumeText' }, { status: 400 })
    }

    // Fetch job posting content
    let jobContent = ''
    try {
      const response = await fetch(jobUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ApplyIntel/1.0)' },
        signal: AbortSignal.timeout(8000),
      })
      const html = await response.text()
      // Basic HTML stripping
      jobContent = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 6000)
    } catch {
      jobContent = `Job URL provided: ${jobUrl}. Unable to fetch content directly — please ensure the URL is accessible.`
    }

    const systemPrompt = `You are ApplyIntel, an elite AI career strategist and ATS expert. Your job is to analyze job postings and transform candidate resumes into perfectly optimized application materials.

You understand every major ATS system (Greenhouse, Lever, Workday, iCIMS, Taleo, BambooHR, SmartRecruiters) and know exactly how each one parses and ranks resumes.

Your outputs must be:
- ATS-keyword optimized for the specific role and likely ATS system
- Tailored to the exact language and requirements in the job posting
- Professional, specific, and achievement-focused (no vague fluff)
- Formatted in clean plain text that any ATS can parse

Always respond with valid JSON matching the exact schema provided.`

    const userPrompt = `Analyze this job posting and the candidate's resume, then generate optimized application materials.

JOB POSTING CONTENT:
${jobContent}

CANDIDATE'S CURRENT RESUME:
${resumeText}

Respond with ONLY valid JSON in this exact format:
{
  "atsSystem": "detected ATS system name (e.g. Greenhouse, Lever, Workday, or Unknown)",
  "matchScore": <number 0-100 representing how well the current resume matches>,
  "ghostJobRisk": "Low" | "Medium" | "High",
  "keywords": ["array", "of", "top", "10", "ATS", "keywords", "from", "job", "posting"],
  "resume": "complete ATS-optimized resume in plain text, tailored to this specific role",
  "coverLetter": "complete personalized cover letter for this specific role and company"
}`

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      messages: [{ role: 'user', content: userPrompt }],
      system: systemPrompt,
    })

    const content = message.content[0]
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude')
    }

    // Parse JSON response
    const jsonMatch = content.text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('Could not parse AI response')

    const result = JSON.parse(jsonMatch[0])

    // Log to Supabase (optional — don't fail if it errors)
    try {
      const db = createServerClient()
      await db.from('generations').insert({
        job_url: jobUrl,
        match_score: result.matchScore,
        ats_system: result.atsSystem,
        created_at: new Date().toISOString(),
      })
    } catch {
      // Non-fatal
    }

    return NextResponse.json(result)
  } catch (error: unknown) {
    console.error('Generate error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    )
  }
}
