import { CARD, BORDER, SHADOW, TRANSITION } from '@/lib/constants'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  return (
    <div
      className={`${CARD.base} ${hover ? CARD.hover : ''} ${className}`}
    >
      {children}
    </div>
  )
}

interface ColoredCardProps {
  children: React.ReactNode
  color: string
}

export function ColoredCard({ children, color }: ColoredCardProps) {
  return <div className={CARD.colored(color)}>{children}</div>
}
