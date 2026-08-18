'use client'

import { cn } from '@/lib/utils'
import { useInteractiveCard } from '@/hooks/useInteractiveCard'

interface CardProps {
  variant?: 'glass' | 'solid' | 'dark'
  interactive?: boolean
  className?: string
  children: React.ReactNode
}

const variantClasses = {
  glass: 'glass-card',
  solid: 'bg-white border border-slate-200 shadow-sm',
  dark: 'glass-card-dark text-white',
}

export function Card({ variant = 'glass', interactive = false, className, children }: CardProps) {
  const { handleMouseMove } = useInteractiveCard()

  return (
    <div
      onMouseMove={interactive ? handleMouseMove : undefined}
      className={cn(
        'rounded-2xl p-6 sm:p-8 relative',
        variantClasses[variant],
        interactive && 'interactive-card',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardIcon({ children, color = 'blue' }: { children: React.ReactNode; color?: 'blue' | 'sky' | 'cyan' }) {
  const colorClasses = {
    blue: 'bg-brand-blue/10 text-brand-blue',
    sky: 'bg-brand-sky/10 text-brand-sky',
    cyan: 'bg-brand-cyan/10 text-brand-sky',
  }
  return (
    <div className={cn('w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl', colorClasses[color])}>
      {children}
    </div>
  )
}
