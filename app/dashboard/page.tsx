'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

interface GenerateResult {
  atsSystem: string
  matchScore: number
  ghostJobRisk: string
  resume: string
  coverLetter: string
  keywords: string[]
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<{ email?: string } | null>(null)
  const [jobUrl, setJobUrl] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<GenerateResult | null>(null)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'resume' | 'cover'>('resume')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.push('/auth/login')
      } else {
        setUser(data.user)
      }
    })
  }, [router])

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault()
    if (!jobUrl.trim() || !resumeText.trim()) {
      setError('Please provide both a job URL and your current resume.')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobUrl, resumeText }),
      })

      const data = await res.json()

      if (!res.ok) {
        if (res.status === 402) {
          router.push('/api/stripe/checkout')
          return
        }
        throw new Error(data.error || 'Generation failed')
      }

      setResult(data)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text)
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-purple-600 rounded-md flex items-center justify-center font-bold text-xs">A</div>
            <span className="font-semibold">ApplyIntel</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/40 text-sm hidden sm:block">{user.email}</span>
            <button
              onClick={handleSignOut}
              className="text-white/40 hover:text-white text-sm transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-1">Generate Application</h1>
          <p className="text-white/50 text-sm">Paste a job URL and your resume. We&apos;ll handle the rest.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div>
            <form onSubmit={handleGenerate} className="space-y-5">
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Job URL</label>
                <input
                  type="url"
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  required
                  className="w-full bg-[#111113] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors"
                  placeholder="https://jobs.lever.co/company/role"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Your Current Resume</label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  required
                  rows={12}
                  className="w-full bg-[#111113] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors resize-none text-sm font-mono"
                  placeholder="Paste your resume text here..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Analyzing job & generating...
                  </>
                ) : (
                  '⚡ Generate Resume + Cover Letter'
                )}
              </button>
            </form>
          </div>

          {/* Output Panel */}
          <div>
            {result ? (
              <div className="space-y-4">
                {/* Scores */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-[#111113] border border-white/8 rounded-xl p-4 text-center">
                    <div className={`text-2xl font-bold ${result.matchScore >= 80 ? 'text-green-400' : result.matchScore >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.matchScore}%
                    </div>
                    <div className="text-white/40 text-xs mt-1">ATS Match</div>
                  </div>
                  <div className="bg-[#111113] border border-white/8 rounded-xl p-4 text-center">
                    <div className="text-white text-sm font-semibold">{result.atsSystem}</div>
                    <div className="text-white/40 text-xs mt-1">ATS System</div>
                  </div>
                  <div className={`border rounded-xl p-4 text-center ${result.ghostJobRisk === 'Low' ? 'bg-green-500/10 border-green-500/20' : result.ghostJobRisk === 'Medium' ? 'bg-yellow-500/10 border-yellow-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                    <div className={`text-sm font-semibold ${result.ghostJobRisk === 'Low' ? 'text-green-400' : result.ghostJobRisk === 'Medium' ? 'text-yellow-400' : 'text-red-400'}`}>
                      {result.ghostJobRisk}
                    </div>
                    <div className="text-white/40 text-xs mt-1">Ghost Risk</div>
                  </div>
                </div>

                {/* Keywords */}
                {result.keywords.length > 0 && (
                  <div className="bg-[#111113] border border-white/8 rounded-xl p-4">
                    <div className="text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Key ATS Terms</div>
                    <div className="flex flex-wrap gap-1.5">
                      {result.keywords.map((kw) => (
                        <span key={kw} className="bg-purple-600/15 text-purple-300 text-xs px-2 py-1 rounded-md border border-purple-500/20">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tabs */}
                <div className="bg-[#111113] border border-white/8 rounded-xl overflow-hidden">
                  <div className="flex border-b border-white/8">
                    <button
                      onClick={() => setActiveTab('resume')}
                      className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'resume' ? 'text-white border-b-2 border-purple-500' : 'text-white/40 hover:text-white/70'}`}
                    >
                      Resume
                    </button>
                    <button
                      onClick={() => setActiveTab('cover')}
                      className={`flex-1 py-3 text-sm font-medium transition-colors ${activeTab === 'cover' ? 'text-white border-b-2 border-purple-500' : 'text-white/40 hover:text-white/70'}`}
                    >
                      Cover Letter
                    </button>
                  </div>
                  <div className="p-4 relative">
                    <button
                      onClick={() => copyToClipboard(activeTab === 'resume' ? result.resume : result.coverLetter)}
                      className="absolute top-4 right-4 text-xs text-white/40 hover:text-white border border-white/10 hover:border-white/20 px-2 py-1 rounded-md transition-colors"
                    >
                      Copy
                    </button>
                    <pre className="text-white/80 text-xs leading-relaxed whitespace-pre-wrap font-mono max-h-80 overflow-y-auto pr-10">
                      {activeTab === 'resume' ? result.resume : result.coverLetter}
                    </pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-64 bg-[#111113] border border-white/8 border-dashed rounded-2xl flex items-center justify-center">
                <div className="text-center text-white/30">
                  <div className="text-4xl mb-3">⚡</div>
                  <p className="text-sm">Your results will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
