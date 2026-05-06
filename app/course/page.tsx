'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { updateUserDoc, calculateFluencyScore } from '@/lib/firestore'
import ProgressBar from '@/components/ProgressBar'
import Button from '@/components/Button'

const SECTIONS = [
  {
    id: 1,
    title: 'What Is AI Literacy?',
    body: [
      'Artificial Intelligence literacy is the ability to understand, use, and critically evaluate AI systems. Just like reading and writing, AI literacy is rapidly becoming a foundational skill for the 21st century.',
      'AI-literate individuals can identify how AI-generated content is produced, recognise biases embedded in algorithms, and make informed decisions about when and how to leverage AI in daily life.',
    ],
    insight: 'AI literacy is as fundamental for the next generation as reading and writing was for ours.',
  },
  {
    id: 2,
    title: 'The AI Opportunity for Children',
    body: [
      'Children who learn about AI early gain a compounding advantage. They develop computational thinking, pattern recognition, and the ability to collaborate with AI systems rather than compete against them.',
      "Research consistently shows that early AI exposure helps children build critical thinking skills and prepares them for careers that don't yet exist — while others are still catching up.",
    ],
    insight: 'Early AI education gives children a compounding advantage that only grows with time.',
  },
  {
    id: 3,
    title: 'How AI Thinks: Pattern Recognition',
    body: [
      'AI systems learn by identifying patterns across massive datasets. Understanding this mechanism helps children think about problems differently — breaking complex questions into learnable patterns.',
      'This "pattern thinking" is the foundation of every AI system: from recommendation engines that suggest what to watch, to language models that write essays and answer questions.',
    ],
    insight: 'Teaching children how AI learns helps them think more precisely and creatively.',
  },
  {
    id: 4,
    title: 'Prompting: The New Literacy',
    body: [
      'Prompting — the art of communicating with AI — is the most valuable skill of the next decade. Well-crafted prompts produce dramatically better AI results. Poor prompts produce poor outputs.',
      'Teaching children to write precise prompts develops clarity of thought, logical sequencing, and contextual awareness — skills that benefit them across every subject.',
    ],
    insight: 'Prompt engineering is the new programming — and every child can master it.',
  },
]

export default function CoursePage() {
  const router = useRouter()
  const { user, userDoc, refreshUserDoc } = useAuth()
  const [activeIdx, setActiveIdx] = useState(0)
  const [completed, setCompleted] = useState<Set<number>>(new Set())
  const [saving, setSaving] = useState(false)

  const section = SECTIONS[activeIdx]
  const isLast = activeIdx === SECTIONS.length - 1
  const progress = Math.round((completed.size / SECTIONS.length) * 100)

  const handleNext = async () => {
    const newCompleted = new Set(completed).add(activeIdx)
    setCompleted(newCompleted)

    if (!isLast) {
      setActiveIdx((i) => i + 1)
    } else {
      setSaving(true)
      if (user) {
        const newFluency = calculateFluencyScore(
          100,
          userDoc?.quizScore ?? 0,
          userDoc?.labProgress ?? 0
        )
        await updateUserDoc(user.uid, { progress: 100, fluencyScore: newFluency })
        await refreshUserDoc()
      }
      setSaving(false)
      router.push('/lab')
    }
  }

  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <div className="border-b border-white/[0.06] py-8 sm:py-10"
        style={{ background: 'rgba(5,15,30,0.8)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-accent text-xs font-semibold uppercase tracking-widest mb-1">
            AI Parenting Level 1
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-5">AI Literacy for Families</h1>
          <ProgressBar progress={progress} label="Course Progress" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Video embed */}
        <div className="rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="relative bg-black aspect-video">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/ad79nYk2keg?rel=0"
              title="AI Literacy Introduction"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="px-5 py-3"
            style={{ background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-gray-300">Module 1:</span> Introduction to AI Literacy
            </p>
          </div>
        </div>

        {/* Section tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {SECTIONS.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveIdx(idx)}
              className={[
                'flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150',
                idx === activeIdx
                  ? 'bg-accent text-primary'
                  : completed.has(idx)
                  ? 'text-accent'
                  : 'text-gray-500',
              ].join(' ')}
              style={
                idx !== activeIdx
                  ? {
                      background: completed.has(idx)
                        ? 'rgba(0,245,212,0.1)'
                        : 'rgba(255,255,255,0.05)',
                      border: completed.has(idx)
                        ? '1px solid rgba(0,245,212,0.3)'
                        : '1px solid rgba(255,255,255,0.08)',
                    }
                  : undefined
              }
            >
              {completed.has(idx) ? '✓ ' : ''}Section {s.id}
            </button>
          ))}
        </div>

        {/* Active section */}
        <div className="glass rounded-2xl p-6 sm:p-8 animate-fade-in">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">{section.title}</h2>
          <div className="space-y-4 mb-6">
            {section.body.map((para, i) => (
              <p key={i} className="text-gray-400 leading-relaxed text-sm sm:text-base">{para}</p>
            ))}
          </div>
          <div className="rounded-xl p-4"
            style={{ background: 'rgba(0,245,212,0.06)', border: '1px solid rgba(0,245,212,0.2)' }}>
            <p className="text-accent text-sm font-semibold">💡 {section.insight}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Button
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            variant="secondary"
            disabled={activeIdx === 0}
          >
            ← Previous
          </Button>
          <Button onClick={handleNext} size="lg" disabled={saving}>
            {saving ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                Saving…
              </span>
            ) : isLast ? 'Enter the Language Lab →' : 'Next Section →'}
          </Button>
        </div>
      </div>
    </div>
  )
}
