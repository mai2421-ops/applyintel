import Link from 'next/link'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      {/* Nav */}
      <nav className="border-b border-white/5 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-sm">A</div>
          <span className="font-semibold text-lg tracking-tight">ApplyIntel</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="text-white/60 hover:text-white text-sm transition-colors">
            Sign in
          </Link>
          <Link
            href="/auth/signup"
            className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-600/10 border border-purple-500/20 text-purple-400 text-xs font-medium px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></span>
          AI-powered · ATS-optimized · 60 seconds
        </div>

        <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
          Stop getting rejected
          <br />
          <span className="text-purple-400">by robots.</span>
        </h1>

        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Paste any job URL. ApplyIntel reverse-engineers the ATS, scores your match, and generates a tailored resume + cover letter in under 60 seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 glow-purple"
          >
            Start for free →
          </Link>
          <p className="text-white/40 text-sm">No credit card required</p>
        </div>
      </section>

      {/* Demo Block */}
      <section className="max-w-3xl mx-auto px-6 mb-24">
        <div className="bg-[#111113] border border-white/8 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
            <span className="ml-2 text-white/30 text-xs font-mono">applyintel.app/dashboard</span>
          </div>
          <div className="space-y-3">
            <div className="bg-[#09090b] border border-white/8 rounded-lg p-3 flex items-center gap-3">
              <span className="text-white/30 text-sm">🔗</span>
              <span className="text-white/50 text-sm font-mono">https://jobs.lever.co/company/senior-engineer...</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-purple-600/10 border border-purple-500/20 rounded-lg p-3">
                <div className="text-purple-400 text-lg font-bold">94%</div>
                <div className="text-white/40 text-xs mt-1">ATS Match</div>
              </div>
              <div className="bg-green-600/10 border border-green-500/20 rounded-lg p-3">
                <div className="text-green-400 text-lg font-bold">Real</div>
                <div className="text-white/40 text-xs mt-1">Job Verified</div>
              </div>
              <div className="bg-blue-600/10 border border-blue-500/20 rounded-lg p-3">
                <div className="text-blue-400 text-lg font-bold">42s</div>
                <div className="text-white/40 text-xs mt-1">Generated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 mb-24">
        <h2 className="text-3xl font-bold text-center mb-12">Everything the job market is hiding from you</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: '🎯', title: 'ATS Fingerprinting', desc: 'We decode which ATS the employer uses and tailor your resume to that exact system\'s parsing rules.' },
            { icon: '📊', title: 'Match Scoring', desc: 'See your fit score before you apply. Know your odds. Fix the gaps. Submit with confidence.' },
            { icon: '👻', title: 'Ghost Job Detection', desc: 'Stop wasting time on jobs that were never real. We flag listings that show signs of being inactive.' },
            { icon: '✍️', title: 'Cover Letter AI', desc: 'Not a template. A custom letter that sounds like you — written around the exact role and company.' },
            { icon: '📬', title: 'Follow-Up Sequences', desc: 'Automated, personalized follow-ups at T+5 and T+14 days to stay top of mind.' },
            { icon: '📋', title: 'Application Tracker', desc: 'Your entire job search pipeline in one clean dashboard. No more spreadsheets.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#111113] border border-white/8 rounded-xl p-5 hover:border-purple-500/30 transition-colors">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 mb-24" id="pricing">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-white/50 text-center mb-12">One job offer pays for years of ApplyIntel.</p>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              name: 'Starter',
              price: '$29',
              desc: 'For active job seekers',
              features: ['10 applications/mo', 'ATS resume builder', 'Match scoring', 'Cover letter AI', 'Ghost job detection'],
              cta: 'Get Starter',
              highlight: false,
            },
            {
              name: 'Operator',
              price: '$79',
              desc: 'For serious candidates',
              features: ['50 applications/mo', 'Everything in Starter', 'Follow-up sequences', 'Employer intent scoring', 'Priority support'],
              cta: 'Get Operator',
              highlight: true,
            },
            {
              name: 'Career OS',
              price: '$199',
              desc: 'For career professionals',
              features: ['Unlimited applications', 'Everything in Operator', 'LinkedIn optimization', '1:1 strategy session', 'White-glove support'],
              cta: 'Get Career OS',
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border ${plan.highlight ? 'bg-purple-600/10 border-purple-500/40 ring-1 ring-purple-500/30' : 'bg-[#111113] border-white/8'}`}
            >
              {plan.highlight && (
                <div className="text-xs font-semibold text-purple-400 mb-3 uppercase tracking-wider">Most Popular</div>
              )}
              <div className="text-lg font-bold mb-1">{plan.name}</div>
              <div className="text-3xl font-extrabold mb-1">{plan.price}<span className="text-white/40 text-base font-normal">/mo</span></div>
              <div className="text-white/50 text-sm mb-5">{plan.desc}</div>
              <Link
                href="/auth/signup"
                className={`block text-center font-semibold py-3 rounded-lg text-sm transition-colors mb-5 ${plan.highlight ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-white/8 hover:bg-white/12 text-white'}`}
              >
                {plan.cta}
              </Link>
              <ul className="space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="text-purple-400">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-2xl mx-auto px-6 mb-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to fight back?</h2>
        <p className="text-white/50 mb-8">Join thousands of job seekers who stopped spraying and started landing.</p>
        <Link
          href="/auth/signup"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-xl text-lg transition-all hover:scale-105"
        >
          Start free today →
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-white/30 text-sm">
        <p>© 2026 ApplyIntel · <a href="mailto:hello@applyintel.app" className="hover:text-white/60 transition-colors">hello@applyintel.app</a></p>
      </footer>
    </main>
  )
}
