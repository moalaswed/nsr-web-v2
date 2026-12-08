import { cn } from '@/lib/utils'

interface CardProps {
  variant?: 'glass' | 'solid' | 'dark'
  interactive?: boolean
  className?: string
  children: React.ReactNode
}

const variantClasses = {
  glass: 'bg-card border border-line',
  solid: 'bg-card border border-line shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
  dark: 'bg-[#11141c] border border-white/[0.08] text-white',
}

export function Card({ variant = 'glass', interactive = false, className, children }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 relative',
        variantClasses[variant],
        interactive && 'interactive-card',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardIcon({ children }: { children: React.ReactNode; color?: 'blue' | 'sky' | 'cyan' }) {
  return (
    <div className="w-10 h-10 rounded-[10px] bg-raised text-fg-2 flex items-center justify-center mb-5">
      {children}
    </div>
  )
}
