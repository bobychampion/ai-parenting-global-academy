interface QuizQuestionProps {
  question: string
  options: string[]
  selectedAnswer: string | null
  onSelect: (answer: string) => void
  questionNumber: number
  total: number
}

export default function QuizQuestion({
  question,
  options,
  selectedAnswer,
  onSelect,
  questionNumber,
  total,
}: QuizQuestionProps) {
  return (
    <div>
      <div className="flex items-start gap-3 mb-6">
        <span className="flex-shrink-0 bg-accent/10 border border-accent/30 text-accent font-bold text-xs px-3 py-1.5 rounded-full mt-0.5 whitespace-nowrap">
          {questionNumber}/{total}
        </span>
        <p className="text-base sm:text-lg font-semibold text-white leading-snug">{question}</p>
      </div>

      <div className="grid gap-3">
        {options.map((option, idx) => {
          const selected = selectedAnswer === option
          return (
            <button
              key={idx}
              onClick={() => onSelect(option)}
              className={[
                'w-full text-left flex items-center gap-3 px-5 py-4 rounded-xl border transition-all duration-150 font-medium text-sm',
                selected
                  ? 'border-accent/60 text-white shadow-glow'
                  : 'border-white/[0.08] text-gray-300 hover:border-accent/30 hover:text-white',
              ].join(' ')}
              style={selected ? { background: 'rgba(0,245,212,0.08)' } : { background: 'rgba(255,255,255,0.03)' }}
            >
              <span
                className={[
                  'flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                  selected
                    ? 'bg-accent text-primary'
                    : 'bg-white/[0.07] text-gray-500',
                ].join(' ')}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}
