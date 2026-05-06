import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  glowing?: boolean
  onClick?: () => void
}

export default function Card({ children, className = '', glowing = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={[
        'glass rounded-2xl transition-all duration-200',
        glowing ? 'border-accent/30 shadow-glow' : '',
        onClick
          ? 'cursor-pointer hover:border-accent/25 hover:shadow-glow hover:-translate-y-0.5'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  )
}
