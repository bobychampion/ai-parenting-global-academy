'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { updateUserDoc } from '@/lib/firestore'
import Button from '@/components/Button'

const FEATURES = [
  'Instant digital certificate (print / save as PDF)',
  'Lifetime access to course materials',
  'AI Parenting Level 1 credential',
  '100% secure payment',
]

export default function PaymentPage() {
  const router = useRouter()
  const { user, userDoc, refreshUserDoc } = useAuth()
  const [processing, setProcessing] = useState(false)

  const canPay = !user || (userDoc?.quizScore ?? 0) >= 70

  const handlePay = async () => {
    setProcessing(true)
    // Simulate a 2s payment gateway
    await new Promise((r) => setTimeout(r, 2000))
    if (user) {
      await updateUserDoc(user.uid, { paymentCompleted: true })
      await refreshUserDoc()
    } else {
      localStorage.setItem('payment_complete', 'true')
    }
    router.push('/certificate')
  }

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full space-y-5 animate-fade-in">

        {/* Locked state */}
        {user && (userDoc?.quizScore ?? 0) < 70 && (
          <div className="glass rounded-2xl p-5 text-center"
            style={{ border: '1px solid rgba(251,191,36,0.3)', background: 'rgba(251,191,36,0.05)' }}>
            <p className="text-yellow-400 font-semibold text-sm mb-2">🔒 Assessment Required</p>
            <p className="text-gray-400 text-xs mb-4">You need to score at least 70% on the quiz before unlocking your certificate.</p>
            <Button href="/quiz" size="sm">Take the Quiz →</Button>
          </div>
        )}

        {/* Order summary */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-lg font-bold text-white mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm mb-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-white">AI Parenting Level 1 Certification</p>
                <p className="text-gray-500 text-xs mt-0.5">Course access + Digital Certificate</p>
              </div>
              <span className="font-semibold text-white ml-4">£5.00</span>
            </div>
            <div className="border-t border-white/[0.06] pt-3 flex justify-between items-center">
              <span className="font-bold text-white">Total</span>
              <span className="font-black text-2xl text-white">£5.00</span>
            </div>
          </div>
          <ul className="space-y-2">
            {FEATURES.map((f) => (
              <li key={f} className="text-xs text-gray-500 flex items-center gap-2">
                <span className="text-accent font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
        </div>

        {/* Payment card */}
        <div className="glass rounded-2xl p-6"
          style={canPay ? { border: '1px solid rgba(0,245,212,0.2)', boxShadow: '0 0 30px rgba(0,245,212,0.08)' } : {}}>
          <h3 className="font-bold text-white mb-5">Complete Payment</h3>

          {/* Primary CTA */}
          <Button onClick={handlePay} fullWidth size="lg" disabled={processing || !canPay}>
            {processing ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                Processing payment…
              </span>
            ) : canPay ? 'Pay £5 & Unlock Certificate' : '🔒 Pass Quiz First'}
          </Button>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px flex-1 bg-white/[0.07]" />
            <span className="text-gray-600 text-xs">or pay via Stripe</span>
            <div className="h-px flex-1 bg-white/[0.07]" />
          </div>

          {/* Stripe placeholder */}
          <button
            onClick={canPay ? handlePay : undefined}
            disabled={processing || !canPay}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 disabled:opacity-40"
            style={{ background: '#635BFF', color: 'white' }}>
            <svg className="w-14 h-4" viewBox="0 0 60 25" fill="white">
              <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a10.13 10.13 0 01-4.56 1.06c-4.01 0-6.83-2.5-6.83-7.48C47.44 8.82 50.13 6 53.8 6c3.35 0 5.85 2.29 5.85 7.28l-.01 1zM53.77 9.1c-1.26 0-2.35.86-2.35 2.78h4.59c0-1.95-1.05-2.78-2.24-2.78zM20.9 6h-4.31v14.25h4.31V6zm-2.16-6c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5S20.12 0 18.74 0zM9.32 6.04v.73a5.3 5.3 0 00-3.26-1.02C2.73 5.75 0 8.6 0 13.12s2.73 7.38 6.06 7.38c1.14 0 2.25-.34 3.26-1.01v.73h4.3V6.04H9.32zm-2.68 11.8c-1.69 0-2.84-1.31-2.84-4.72 0-3.41 1.15-4.72 2.84-4.72 1.69 0 2.84 1.31 2.84 4.72 0 3.4-1.15 4.72-2.84 4.72z" />
            </svg>
            Pay with Stripe
          </button>

          <p className="text-xs text-gray-600 text-center mt-4 flex items-center justify-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            SSL encrypted · Secure checkout · Instant access
          </p>
        </div>

        <p className="text-center text-gray-600 text-xs">
          MVP demo — payment is simulated. No real charges are made.
        </p>
      </div>
    </div>
  )
}
