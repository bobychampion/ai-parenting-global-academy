'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { updateUserDoc, calculateFluencyScore } from '@/lib/firestore'
import QuizQuestion from '@/components/QuizQuestion'
import ProgressBar from '@/components/ProgressBar'
import Button from '@/components/Button'

const QUESTIONS = [
  {
    question: 'What does "AI" stand for in the context of technology?',
    options: ['Artificial Intelligence', 'Automated Internet', 'Advanced Integration', 'Algorithmic Interface'],
    correct: 'Artificial Intelligence',
  },
  {
    question: 'Which best describes a "prompt" when working with an AI like ChatGPT?',
    options: [
      'A type of computer processor chip',
      'Instructions or a question you give to an AI',
      'A coding language used for robots',
      'An internet browser plugin',
    ],
    correct: 'Instructions or a question you give to an AI',
  },
  {
    question: 'What is machine learning?',
    options: [
      'AI learning patterns from large datasets',
      'A school subject about computers',
      'A gym programme for tech workers',
      'A brand of educational software',
    ],
    correct: 'AI learning patterns from large datasets',
  },
  {
    question: 'What makes someone an "AI Architect" rather than just an AI consumer?',
    options: [
      'They own the most expensive devices',
      'They design, direct, and build using AI tools',
      'They use more apps than average',
      'They have a computer science degree',
    ],
    correct: 'They design, direct, and build using AI tools',
  },
  {
    question: 'In the Hidden Language Lab, what does the sequence 👤 → 🤖 → 🎯 represent?',
    options: [
      'A human teaching a robot to play sports',
      'The prompt engineering cycle: human input → AI processing → targeted output',
      'A social media content funnel',
      'A job application process',
    ],
    correct: 'The prompt engineering cycle: human input → AI processing → targeted output',
  },
]

export default function QuizPage() {
  const router = useRouter()
  const { user, userDoc, refreshUserDoc } = useAuth()
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [submitting, setSubmitting] = useState(false)

  const progress = (current / QUESTIONS.length) * 100
  const isLast = current === QUESTIONS.length - 1
  const allAnswered = Object.keys(answers).length === QUESTIONS.length
  const answeredCount = Object.keys(answers).length

  const handleSelect = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [current]: answer }))
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    const score = QUESTIONS.reduce(
      (acc, q, idx) => (answers[idx] === q.correct ? acc + 1 : acc),
      0
    )
    const pct = Math.round((score / QUESTIONS.length) * 100)

    localStorage.setItem('quiz_score', pct.toString())
    localStorage.setItem('quiz_score_raw', `${score}/${QUESTIONS.length}`)

    if (user) {
      const newFluency = calculateFluencyScore(
        userDoc?.progress ?? 0,
        pct,
        userDoc?.labProgress ?? 0
      )
      await updateUserDoc(user.uid, { quizScore: pct, fluencyScore: newFluency })
      await refreshUserDoc()
    }

    setTimeout(() => router.push('/results'), 600)
  }

  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <div className="border-b border-white/[0.06] py-8 sm:py-10"
        style={{ background: 'rgba(5,15,30,0.85)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-1">AI Assessment</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-5">Level 1 Certification Quiz</h1>
          <ProgressBar progress={progress} label={`Question ${current + 1} of ${QUESTIONS.length}`} />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Question card */}
        <div className="glass rounded-2xl p-6 sm:p-8 animate-fade-in">
          <QuizQuestion
            question={QUESTIONS[current].question}
            options={QUESTIONS[current].options}
            selectedAnswer={answers[current] ?? null}
            onSelect={handleSelect}
            questionNumber={current + 1}
            total={QUESTIONS.length}
          />
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 justify-center">
          {QUESTIONS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              title={`Question ${idx + 1}`}
              className="rounded-full transition-all duration-200"
              style={{
                width: idx === current ? '24px' : '12px',
                height: '12px',
                background:
                  idx === current
                    ? '#ffffff'
                    : answers[idx]
                    ? '#00F5D4'
                    : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            onClick={() => setCurrent((i) => Math.max(0, i - 1))}
            variant="secondary"
            disabled={current === 0}
          >
            ← Back
          </Button>

          {isLast ? (
            <Button onClick={handleSubmit} size="lg" disabled={!allAnswered || submitting}>
              {submitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  Submitting…
                </span>
              ) : allAnswered ? 'Submit Quiz ✓' : `Submit (${answeredCount}/${QUESTIONS.length})`}
            </Button>
          ) : (
            <Button onClick={() => setCurrent((i) => i + 1)} disabled={!answers[current]}>
              Next →
            </Button>
          )}
        </div>

        {isLast && !allAnswered && (
          <p className="text-center text-gray-600 text-sm">
            {QUESTIONS.length - answeredCount} question{QUESTIONS.length - answeredCount > 1 ? 's' : ''} remaining — tap the dots above to navigate.
          </p>
        )}
      </div>
    </div>
  )
}
