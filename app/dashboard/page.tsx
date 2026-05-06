'use client'
import { useAuth } from '@/context/AuthContext'
import { AuthGuard } from '@/components/AuthGuard'
import FluencyRing from '@/components/FluencyRing'
import ProgressBar from '@/components/ProgressBar'
import Button from '@/components/Button'

interface StatusCard {
  icon: string
  label: string
  value: string
  sub: string
  done: boolean
  locked: boolean
  cta: { label: string; href: string }
}

function DashboardContent() {
  const { user, userDoc } = useAuth()

  const progress = userDoc?.progress ?? 0
  const quizScore = userDoc?.quizScore ?? 0
  const labProgress = userDoc?.labProgress ?? 0
  const fluency = userDoc?.fluencyScore ?? 0
  const paymentDone = userDoc?.paymentCompleted ?? false
  const certified = userDoc?.certified ?? false

  const displayName = userDoc?.name ?? user?.displayName ?? 'Learner'

  const cards: StatusCard[] = [
    {
      icon: '📚',
      label: 'Course',
      value: `${progress}%`,
      sub: progress === 100 ? 'Complete' : progress > 0 ? 'In Progress' : 'Not started',
      done: progress === 100,
      locked: false,
      cta: { label: progress === 100 ? 'Review Course' : 'Continue Course', href: '/course' },
    },
    {
      icon: '🧪',
      label: 'Language Lab',
      value: `${labProgress}%`,
      sub: labProgress === 100 ? 'Complete' : labProgress > 0 ? 'In Progress' : 'Not started',
      done: labProgress === 100,
      locked: false,
      cta: { label: labProgress > 0 ? 'Continue Lab' : 'Start Lab', href: '/lab' },
    },
    {
      icon: '🎯',
      label: 'Assessment',
      value: quizScore > 0 ? `${quizScore}%` : '—',
      sub: quizScore >= 70 ? 'Passed ✓' : quizScore > 0 ? `${70 - quizScore}% to pass` : 'Not taken',
      done: quizScore >= 70,
      locked: false,
      cta: { label: quizScore > 0 ? 'Retake Quiz' : 'Take Quiz', href: '/quiz' },
    },
    {
      icon: '🏆',
      label: 'Certificate',
      value: certified ? 'Issued' : paymentDone ? 'Ready' : '£5',
      sub: certified ? 'Certified ✓' : paymentDone ? 'Generate now' : quizScore >= 70 ? 'Pay to unlock' : 'Pass quiz first',
      done: certified,
      locked: quizScore < 70 && !certified,
      cta: {
        label: certified ? 'View Certificate' : paymentDone ? 'Get Certificate' : 'Pay £5',
        href: certified || paymentDone ? '/certificate' : '/payment',
      },
    },
  ]

  return (
    <div className="min-h-screen grid-bg py-10 sm:py-14">
      {/* Ambient glows */}
      <div className="fixed top-0 right-0 w-[600px] h-[400px] bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-[400px] h-[300px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">

        {/* ── Header ── */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 animate-fade-in">
          <div>
            <p className="text-accent text-xs uppercase tracking-widest font-semibold mb-2">
              AI Parenting Academy · Dashboard
            </p>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              Welcome back,{' '}
              <span className="gradient-text">{displayName}</span>
            </h1>
            <p className="text-gray-500 mt-2 text-sm">
              {certified
                ? '🎉 You are certified! Share your achievement.'
                : `AI Fluency score updates as you learn. Keep going.`}
            </p>
          </div>
          <div className="flex-shrink-0">
            <FluencyRing score={fluency} size={132} />
          </div>
        </div>

        {/* ── Overall progress ── */}
        <div
          className="glass rounded-2xl p-5 sm:p-6 animate-fade-in"
          style={{ animationDelay: '0.05s' }}
        >
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-white font-semibold text-sm">Overall Journey Progress</h2>
            <span className="text-accent text-xs font-bold">
              {Math.round((progress + labProgress + (quizScore >= 70 ? 100 : quizScore) + (paymentDone ? 100 : 0)) / 4)}%
            </span>
          </div>
          <div className="flex gap-2 mb-4 mt-3">
            {['Course', 'Lab', 'Quiz', 'Payment'].map((step, i) => {
              const vals = [progress, labProgress, quizScore, paymentDone ? 100 : 0]
              return (
                <div key={step} className="flex-1">
                  <div className="h-1.5 rounded-full overflow-hidden bg-white/[0.07] mb-1.5">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${vals[i]}%`,
                        background: vals[i] >= 100 ? '#00F5D4' : 'rgba(0,245,212,0.5)',
                        boxShadow: vals[i] > 0 ? '0 0 6px rgba(0,245,212,0.5)' : 'none',
                      }}
                    />
                  </div>
                  <p className="text-gray-600 text-xs text-center">{step}</p>
                </div>
              )
            })}
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.06]">
            {[
              { label: 'Course Progress', value: `${progress}%` },
              { label: 'Lab Decoded', value: `${labProgress}%` },
              { label: 'Quiz Score', value: quizScore > 0 ? `${quizScore}%` : '—' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-white font-bold text-lg">{stat.value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Status cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <div
              key={card.label}
              className={[
                'glass rounded-2xl p-5 flex flex-col transition-all duration-300 animate-fade-in',
                card.done ? 'border-accent/30 shadow-glow' : '',
                card.locked ? 'opacity-60' : '',
              ].join(' ')}
              style={{ animationDelay: `${0.1 + i * 0.05}s` }}
            >
              <div className="text-3xl mb-3">{card.icon}</div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{card.label}</p>
              <p className={`text-2xl font-black mb-0.5 ${card.done ? 'text-accent glow-text' : 'text-white'}`}>
                {card.value}
              </p>
              <p className={`text-xs mb-4 ${card.done ? 'text-accent/70' : card.locked ? 'text-gray-600' : 'text-gray-500'}`}>
                {card.sub}
              </p>
              <div className="mt-auto">
                <Button
                  href={card.locked ? undefined : card.cta.href}
                  variant={card.done ? 'outline' : 'primary'}
                  size="sm"
                  fullWidth
                  disabled={card.locked}
                >
                  {card.locked ? '🔒 Locked' : card.cta.label}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* ── Fluency breakdown ── */}
        <div
          className="glass rounded-2xl p-5 sm:p-6 animate-fade-in"
          style={{ animationDelay: '0.3s' }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-semibold">AI Fluency Score Breakdown</h2>
              <p className="text-gray-500 text-xs mt-0.5">
                course (40%) + quiz (40%) + lab (20%)
              </p>
            </div>
            <span
              className="text-2xl font-black text-accent glow-text"
            >
              {fluency}
              <span className="text-sm text-gray-500 font-normal ml-0.5">/100</span>
            </span>
          </div>

          <div className="space-y-3">
            {[
              { label: 'Course completion', value: progress, weight: '40%' },
              { label: 'Assessment score', value: quizScore, weight: '40%' },
              { label: 'Language Lab', value: labProgress, weight: '20%' },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gray-400">{row.label}</span>
                  <span className="text-gray-500">{row.value}% · weight {row.weight}</span>
                </div>
                <ProgressBar progress={row.value} showLabel={false} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Quick actions ── */}
        <div
          className="flex flex-wrap gap-3 animate-fade-in"
          style={{ animationDelay: '0.35s' }}
        >
          <Button href="/course" variant="secondary" size="sm">📚 Course</Button>
          <Button href="/lab" variant="secondary" size="sm">🧪 Language Lab</Button>
          <Button href="/quiz" variant="secondary" size="sm">🎯 Quiz</Button>
          {quizScore >= 70 && !paymentDone && (
            <Button href="/payment" variant="primary" size="sm">💳 Unlock Certificate</Button>
          )}
          {certified && (
            <Button href="/certificate" variant="outline" size="sm">🏆 View Certificate</Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <AuthGuard>
      <DashboardContent />
    </AuthGuard>
  )
}
