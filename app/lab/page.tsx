'use client'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { updateUserDoc, calculateFluencyScore } from '@/lib/firestore'
import Button from '@/components/Button'

const EXAMPLES = [
  {
    emoji: '🤖 + 💬',
    question: 'What does this combination represent in AI?',
    hint: 'Think about how AI systems communicate with humans…',
    answer: 'AI Communication Pattern — An AI system capable of generating and understanding human language (like ChatGPT). The robot (🤖) is the AI system; the speech bubble (💬) is natural language processing. Together they represent conversational AI.',
  },
  {
    emoji: '🧠 ⚡ → 📊',
    question: 'What does this sequence describe in machine learning?',
    hint: 'Consider how AI "thinks" and what it produces from raw data…',
    answer: 'Neural Processing — The brain (🧠) is a neural network, the lightning bolt (⚡) represents fast parallel computation, and the chart (📊) is the structured output — data patterns and predictions. This is machine learning in three symbols.',
  },
  {
    emoji: '🌐 🔍 ✨',
    question: 'Decode this AI data workflow.',
    hint: 'How does AI gather and transform internet information?',
    answer: 'Web Scraping + AI Analysis — The globe (🌐) is the internet, the magnifying glass (🔍) is data collection, and the sparkles (✨) are AI-generated insights. This describes how AI learns from web data to generate answers.',
  },
  {
    emoji: '👤 → 🤖 → 🎯',
    question: 'What process does this arrow sequence describe?',
    hint: 'Think about the fundamental cycle of using an AI assistant…',
    answer: 'Prompt Engineering — A human (👤) crafts a prompt, sends it to an AI (🤖) which produces a precise, targeted result (🎯). This is the core input→process→output loop. Good prompts yield good targets.',
  },
  {
    emoji: '📷 🧠 = 🏷️',
    question: 'What AI capability does this equation represent?',
    hint: 'How does AI understand what it sees in a photograph?',
    answer: 'Computer Vision & Object Recognition — An image (📷) is processed by an AI brain (🧠) which outputs classification labels (🏷️). This powers facial recognition, self-driving car vision, medical imaging AI, and photo search engines.',
  },
]

export default function LabPage() {
  const { user, userDoc, refreshUserDoc } = useAuth()
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})

  const toggle = async (idx: number) => {
    const next = { ...revealed, [idx]: !revealed[idx] }
    setRevealed(next)

    const revealedCount = Object.values(next).filter(Boolean).length
    const labPct = Math.round((revealedCount / EXAMPLES.length) * 100)

    if (user) {
      const newFluency = calculateFluencyScore(
        userDoc?.progress ?? 0,
        userDoc?.quizScore ?? 0,
        labPct
      )
      await updateUserDoc(user.uid, { labProgress: labPct, fluencyScore: newFluency })
      await refreshUserDoc()
    }
  }

  const revealedCount = Object.values(revealed).filter(Boolean).length
  const allRevealed = revealedCount === EXAMPLES.length

  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <div className="border-b border-white/[0.06] py-12 sm:py-16 relative overflow-hidden"
        style={{ background: 'rgba(5,15,30,0.85)' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-accent/6 blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-5 text-accent text-xs font-semibold uppercase tracking-widest"
            style={{ background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.2)' }}>
            Hidden Language Lab
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Decode the <span className="gradient-text">Language of AI</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            AI systems communicate in patterns invisible to most people. Decode five symbolic sequences — each reveals how AI actually thinks.
          </p>
          {user && (
            <p className="text-accent/60 text-xs mt-4 font-medium">
              {revealedCount}/{EXAMPLES.length} decoded · progress saved automatically
            </p>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-5">
        {EXAMPLES.map((ex, idx) => (
          <div
            key={idx}
            className={[
              'glass rounded-2xl p-5 sm:p-6 transition-all duration-200',
              revealed[idx] ? 'border-accent/30' : '',
            ].join(' ')}
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              {/* Pattern pill */}
              <div
                className="flex-shrink-0 rounded-2xl px-5 py-4 text-center min-w-[120px]"
                style={{ background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.15)' }}>
                <div className="text-2xl sm:text-3xl font-mono leading-loose mb-1 select-none">
                  {ex.emoji}
                </div>
                <p className="text-accent text-xs font-semibold uppercase tracking-wider">
                  Pattern {idx + 1}
                </p>
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white mb-3 text-sm sm:text-base">{ex.question}</p>

                {!revealed[idx] ? (
                  <>
                    <p className="text-gray-600 text-sm italic mb-4">💭 {ex.hint}</p>
                    <Button onClick={() => toggle(idx)} variant="outline" size="sm">
                      Reveal Answer
                    </Button>
                  </>
                ) : (
                  <div className="animate-fade-in rounded-xl p-4"
                    style={{ background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.2)' }}>
                    <p className="text-gray-300 text-sm leading-relaxed">{ex.answer}</p>
                    <button
                      onClick={() => toggle(idx)}
                      className="text-accent/60 text-xs mt-3 hover:text-accent transition-colors">
                      Hide answer
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* CTA */}
        <div className="pt-4 text-center">
          {!allRevealed && (
            <p className="text-gray-600 text-sm mb-6">
              Reveal all patterns to prepare for the assessment.{' '}
              <span className="text-accent font-semibold">({revealedCount}/{EXAMPLES.length} revealed)</span>
            </p>
          )}
          {allRevealed && (
            <div className="rounded-2xl p-6 mb-8 animate-fade-in"
              style={{ background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.25)' }}>
              <p className="text-white font-bold text-lg mb-1">🎉 All patterns decoded!</p>
              <p className="text-gray-400 text-sm">You&apos;ve mastered the Hidden Language of AI. Time to prove it.</p>
            </div>
          )}
          <Button href="/quiz" size="lg">Take the Assessment →</Button>
          <p className="text-gray-600 text-xs mt-3">5 questions · Under 3 minutes</p>
        </div>
      </div>
    </div>
  )
}
