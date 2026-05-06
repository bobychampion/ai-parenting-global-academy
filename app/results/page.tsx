'use client'
import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import Button from '@/components/Button'

export default function ResultsPage() {
  const { user, userDoc } = useAuth()
  const [score, setScore] = useState<number | null>(null)
  const [raw, setRaw] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Prefer Firestore score for logged-in users
    if (user && userDoc) {
      setScore(userDoc.quizScore)
      setRaw('')
      setLoading(false)
      return
    }
    const s = localStorage.getItem('quiz_score')
    const r = localStorage.getItem('quiz_score_raw')
    if (s) setScore(parseInt(s, 10))
    if (r) setRaw(r)
    setLoading(false)
  }, [user, userDoc])

  if (loading) {
    return (
      <div className="min-h-screen grid-bg flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    )
  }

  if (score === null) {
    return (
      <div className="min-h-screen grid-bg flex flex-col items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md w-full text-center">
          <p className="text-gray-400 mb-6">No quiz results found. Take the assessment first.</p>
          <Button href="/quiz">Take the Quiz</Button>
        </div>
      </div>
    )
  }

  const passed = score >= 70

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full animate-fade-in">
        <div
          className="glass rounded-2xl p-8 sm:p-10"
          style={passed ? { border: '1px solid rgba(0,245,212,0.3)', boxShadow: '0 0 40px rgba(0,245,212,0.12)' } : {}}
        >
          {/* Score ring */}
          <div className="text-center mb-8">
            <div
              className="w-32 h-32 rounded-full mx-auto flex flex-col items-center justify-center mb-5"
              style={{
                border: `4px solid ${passed ? '#00F5D4' : '#f87171'}`,
                background: passed ? 'rgba(0,245,212,0.08)' : 'rgba(248,113,113,0.08)',
                boxShadow: passed ? '0 0 30px rgba(0,245,212,0.2)' : 'none',
              }}
            >
              <span
                className="text-4xl font-black leading-none"
                style={{ color: passed ? '#00F5D4' : '#f87171' }}
              >
                {score}%
              </span>
              {raw && <span className="text-xs text-gray-500 mt-1">{raw}</span>}
            </div>

            {passed ? (
              <>
                <div className="text-5xl mb-3">🎉</div>
                <h2 className="text-2xl font-bold text-white mb-2">Congratulations!</h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  You scored <span className="font-bold text-accent">{score}%</span> — above the 70% pass mark. AI literacy confirmed.
                </p>
              </>
            ) : (
              <>
                <div className="text-5xl mb-3">📖</div>
                <h2 className="text-2xl font-bold text-white mb-2">Almost There!</h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  You scored <span className="font-bold text-red-400">{score}%</span> — the passing mark is 70%. Review the material and try again.
                </p>
              </>
            )}
          </div>

          {passed ? (
            <>
              <div className="rounded-xl p-4 mb-7 text-center"
                style={{ background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.2)' }}>
                <p className="text-accent font-semibold text-sm">
                  ✓ AI Parenting Level 1 — Assessment Passed
                </p>
              </div>
              {user ? (
                <Button href="/payment" fullWidth size="lg">
                  Unlock Certificate — £5 →
                </Button>
              ) : (
                <>
                  <Button href="/signup" fullWidth size="lg" className="mb-3">
                    Create Account to Unlock Certificate
                  </Button>
                  <Button href="/payment" variant="secondary" fullWidth>
                    Continue without account
                  </Button>
                </>
              )}
              <p className="text-center text-gray-600 text-xs mt-3">One-time payment · Instant certificate</p>
            </>
          ) : (
            <div className="space-y-3">
              <Button href="/quiz" fullWidth size="lg">Retry the Quiz</Button>
              <Button href="/lab" variant="secondary" fullWidth>Revisit Language Lab</Button>
              <Button href="/course" variant="ghost" fullWidth>Review Course Material</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
