import { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'elevated'
}

const Card = ({ children, className, variant = 'default' }: CardProps) => {
  return (
    <div
      className={cn(
        'card',
        variant === 'elevated' && 'shadow-lg',
        className
      )}
    >
      {children}
    </div>
  )
}

export default Card