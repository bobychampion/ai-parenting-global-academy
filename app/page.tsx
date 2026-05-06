import Link from 'next/link'
import Button from '@/components/Button'

const STEPS = [
  { step: '01', icon: '📚', title: 'Learn', desc: 'Complete the 1-hour AI literacy course with your child — sections, video, key insights.' },
  { step: '02', icon: '🧪', title: 'Decode', desc: 'Explore the Hidden Language Lab. Decode 5 AI communication patterns humans can\'t see.' },
  { step: '03', icon: '🏆', title: 'Certify', desc: 'Pass the 5-question assessment and generate your official Level 1 Certificate.' },
]

const FEATURES = [
  'Full AI literacy course (1 hour)',
  'Hidden Language Lab — 5 patterns',
  '5-question AI assessment',
  'Official digital certificate',
  'Lifetime access to all content',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden grid-bg py-24 sm:py-36">
        {/* Ambient glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8 text-accent text-xs font-semibold uppercase tracking-widest"
              style={{ background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.25)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Level 1 Certification Programme · Only £5
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.06] tracking-tight mb-6">
              Is Your Child an{' '}
              <span className="gradient-text glow-text">AI Consumer</span>
              <br />
              or an{' '}
              <span className="gradient-text glow-text">AI Architect?</span>
            </h1>

            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              The AI revolution is happening now. Will your child shape it — or be shaped by it?
              Our 1-hour programme changes everything.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button href="/signup" size="lg">
                Start Certification — £5 →
              </Button>
              <Button href="/login" variant="secondary" size="lg">
                Sign In
              </Button>
            </div>

            <p className="text-gray-600 text-sm mt-8 flex flex-wrap gap-4 justify-center">
              <span>✓ No experience needed</span>
              <span>✓ Complete in 1 hour</span>
              <span>✓ Lifetime certificate</span>
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-16">
            {[
              { value: '2,400+', label: 'Families enrolled' },
              { value: '94%', label: 'Pass rate' },
              { value: '£5', label: 'One-time, forever' },
            ].map((stat) => (
              <div key={stat.label}
                className="text-center rounded-2xl py-5"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p className="text-2xl sm:text-3xl font-black text-accent glow-text">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              The AI Divide Is Already Here
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Two types of people will exist in 10 years.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Consumers */}
            <div className="rounded-2xl p-6"
              style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.15)' }}>
              <div className="text-4xl mb-4">📱</div>
              <h3 className="font-bold text-xl text-white mb-4">AI Consumers</h3>
              <ul className="space-y-3 text-sm">
                {['Use apps others built', 'Follow AI-generated content', 'Vulnerable to automation', 'React to the future'].map(i => (
                  <li key={i} className="flex items-center gap-2 text-gray-400">
                    <span className="text-red-400 font-bold">×</span> {i}
                  </li>
                ))}
              </ul>
            </div>

            {/* Architects */}
            <div className="rounded-2xl p-6"
              style={{ background: 'rgba(0,245,212,0.05)', border: '1px solid rgba(0,245,212,0.2)' }}>
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="font-bold text-xl text-accent mb-4">AI Architects</h3>
              <ul className="space-y-3 text-sm">
                {['Design AI tools and systems', 'Create content others consume', 'Future-proof career ready', 'Shape the future'].map(i => (
                  <li key={i} className="flex items-center gap-2 text-accent/80 font-medium">
                    <span className="font-bold">✓</span> {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Hidden Language Teaser ── */}
      <section className="py-20 sm:py-28 grid-bg relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-accent/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-accent text-xs font-semibold uppercase tracking-widest"
            style={{ background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.2)' }}>
            Exclusive Feature
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            The <span className="gradient-text">Hidden Language of AI</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            AI communicates in patterns invisible to most people. We teach children to see — and speak — this language.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            {[
              { emoji: '🤖 + 💬', label: 'Communication Pattern' },
              { emoji: '🧠 ⚡ → 📊', label: 'Neural Processing' },
              { emoji: '👤 → 🤖 → 🎯', label: 'Prompt Engineering' },
            ].map((item) => (
              <div key={item.label}
                className="rounded-xl p-5 group hover:border-accent/40 transition-all duration-200"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="text-2xl font-mono mb-2 group-hover:scale-110 transition-transform duration-200 select-none">
                  {item.emoji}
                </div>
                <p className="text-accent text-xs font-semibold uppercase tracking-wider">{item.label}</p>
              </div>
            ))}
          </div>

          <Button href="/lab" variant="outline" size="lg">
            Explore the Hidden Language Lab →
          </Button>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">How It Works</h2>
            <p className="text-gray-500 text-lg">Three steps to AI certification</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-10">
            {STEPS.map((item) => (
              <div key={item.step} className="text-center">
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl text-3xl mb-5"
                  style={{ background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.15)' }}>
                  {item.icon}
                </div>
                <div className="text-accent font-bold text-xs uppercase tracking-widest mb-2">Step {item.step}</div>
                <h3 className="font-bold text-xl text-white mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="py-20 sm:py-28 grid-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Simple Pricing</h2>
            <p className="text-gray-500 text-lg">One course. One price. Lifetime value.</p>
          </div>

          <div className="max-w-sm mx-auto">
            <div
              className="rounded-2xl p-8 text-center"
              style={{ background: 'rgba(0,245,212,0.05)', border: '1px solid rgba(0,245,212,0.2)', boxShadow: '0 0 40px rgba(0,245,212,0.1)' }}>
              <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">
                AI Parenting Level 1
              </p>
              <p className="text-6xl font-black text-white mb-1">£5</p>
              <p className="text-gray-500 text-sm mb-7">One-time · No subscription</p>

              <ul className="text-sm text-left space-y-3 mb-8">
                {FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-gray-300">
                    <span className="text-accent font-bold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button href="/signup" fullWidth size="lg">
                Start Now — £5
              </Button>
              <p className="text-gray-600 text-xs mt-4">Pay after passing the assessment</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Your child&apos;s AI future starts{' '}
            <span className="gradient-text glow-text">right now.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            In 60 minutes, they go from AI consumer to certified AI Architect. For £5.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/signup" size="lg">Create Free Account →</Button>
            <Link href="/course"
              className="inline-flex items-center justify-center text-gray-400 hover:text-accent text-base transition-colors">
              Or browse the course first
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
