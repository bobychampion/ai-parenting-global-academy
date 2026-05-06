interface ProgressBarProps {
  progress: number
  label?: string
  className?: string
  showLabel?: boolean
}

export default function ProgressBar({
  progress,
  label,
  className = '',
  showLabel = true,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <div className={`w-full ${className}`}>
      {label && showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
          <span className="text-xs font-bold text-accent">{Math.round(clamped)}%</span>
        </div>
      )}
      <div className="w-full bg-white/[0.07] rounded-full h-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${clamped}%`,
            background: 'linear-gradient(90deg, #00F5D4, #4fffed)',
            boxShadow: clamped > 0 ? '0 0 8px rgba(0,245,212,0.5)' : 'none',
          }}
        />
      </div>
    </div>
  )
}
