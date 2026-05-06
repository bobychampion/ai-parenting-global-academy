'use client'
import { useEffect, useState } from 'react'

interface FluencyRingProps {
  score: number
  size?: number
  strokeWidth?: number
  label?: string
}

export default function FluencyRing({
  score,
  size = 140,
  strokeWidth = 8,
  label = 'AI Fluency',
}: FluencyRingProps) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(score), 120)
    return () => clearTimeout(t)
  }, [score])

  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const center = size / 2
  const offset = circumference - (animated / 100) * circumference

  const colour =
    score >= 70 ? '#00F5D4' : score >= 40 ? '#facc15' : '#f87171'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        {/* Track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        {/* Arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colour}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)',
            filter: `drop-shadow(0 0 8px ${colour}99)`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-3xl font-black leading-none" style={{ color: colour }}>
          {score}
        </span>
        <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{label}</span>
      </div>
    </div>
  )
}
