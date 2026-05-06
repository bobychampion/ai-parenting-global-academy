'use client'
export const dynamic = 'force-dynamic'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/context/AuthContext'
import { updateUserDoc } from '@/lib/firestore'
import CertificateCard from '@/components/CertificateCard'
import Button from '@/components/Button'

function generateCertId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  return (
    'AIPA-' +
    Array.from({ length: 4 }, () =>
      Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    ).join('-')
  )
}

function formatDate() {
  return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function CertificatePage() {
  const { user, userDoc, refreshUserDoc } = useAuth()
  const [nameInput, setNameInput] = useState('')
  const [confirmedName, setConfirmedName] = useState('')
  const [certId, setCertId] = useState('')
  const [date] = useState(formatDate)
  const [locked, setLocked] = useState(false)
  const [lockedReason, setLockedReason] = useState('')

  useEffect(() => {
    // Determine eligibility
    if (user && userDoc) {
      if (userDoc.quizScore < 70) {
        setLocked(true)
        setLockedReason('You need to pass the assessment (70%+) before generating a certificate.')
        return
      }
      if (!userDoc.paymentCompleted) {
        setLocked(true)
        setLockedReason('Complete payment first to unlock your certificate.')
        return
      }
      // Pre-fill from Firestore
      setNameInput(userDoc.name ?? '')
      if (userDoc.certified && userDoc.certId) {
        setConfirmedName(userDoc.name ?? '')
        setCertId(userDoc.certId)
        return
      }
    } else {
      // Guest flow — check localStorage
      const paidLocally = localStorage.getItem('payment_complete') === 'true'
      const score = parseInt(localStorage.getItem('quiz_score') ?? '0', 10)
      if (score < 70) {
        setLocked(true)
        setLockedReason('You need to pass the assessment (70%+) before generating a certificate.')
        return
      }
      if (!paidLocally) {
        setLocked(true)
        setLockedReason('Complete payment first to unlock your certificate.')
        return
      }
      const storedName = localStorage.getItem('user_name') ?? ''
      setNameInput(storedName)
    }
  }, [user, userDoc])

  const handleGenerate = useCallback(async () => {
    const trimmed = nameInput.trim()
    if (!trimmed) return

    const id = certId || generateCertId()
    setCertId(id)
    setConfirmedName(trimmed)

    if (user) {
      await updateUserDoc(user.uid, { certified: true, certId: id, name: trimmed })
      await refreshUserDoc()
    } else {
      localStorage.setItem('user_name', trimmed)
    }
  }, [nameInput, certId, user, refreshUserDoc])

  const handlePrint = () => window.print()

  if (locked) {
    return (
      <div className="min-h-screen grid-bg flex items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 max-w-md w-full text-center animate-fade-in"
          style={{ border: '1px solid rgba(251,191,36,0.25)' }}>
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-xl font-bold text-white mb-3">Certificate Locked</h2>
          <p className="text-gray-400 text-sm mb-6">{lockedReason}</p>
          <div className="space-y-3">
            <Button href="/quiz" fullWidth>Take the Assessment</Button>
            <Button href="/payment" variant="secondary" fullWidth>Go to Payment</Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen grid-bg py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 no-print">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-accent text-xs font-semibold uppercase tracking-widest"
            style={{ background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.2)' }}>
            🏆 Certification Complete
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Your Certificate is Ready</h1>
          <p className="text-gray-500 text-sm">
            {confirmedName ? 'Print or save as PDF using the button below.' : 'Enter your name to generate your official certificate.'}
          </p>
        </div>

        {/* Name input */}
        {!confirmedName ? (
          <div className="glass rounded-2xl p-6 sm:p-8 mb-8 max-w-md mx-auto no-print animate-fade-in">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
              Your Full Name
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="e.g. Emma Johnson"
              className="input-dark w-full mb-4"
            />
            <Button onClick={handleGenerate} fullWidth disabled={!nameInput.trim()}>
              Generate Certificate
            </Button>
          </div>
        ) : (
          <div className="text-center mb-5 no-print">
            <button onClick={() => setConfirmedName('')}
              className="text-sm text-accent hover:text-accent-dim transition-colors">
              ← Change name
            </button>
          </div>
        )}

        {/* Certificate */}
        {confirmedName && (
          <div className="animate-fade-in">
            <CertificateCard name={confirmedName} certId={certId} date={date} />

            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8 no-print">
              <Button onClick={handlePrint} size="lg">🖨️ Download / Print Certificate</Button>
              <Button href="/dashboard" variant="secondary">Back to Dashboard</Button>
            </div>

            <p className="text-center text-gray-600 text-xs mt-5 no-print">
              Certificate ID: {certId} · Issued {date}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
