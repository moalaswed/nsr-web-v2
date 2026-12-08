import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sky'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const variantClasses = {
  primary: 'bg-accent text-on-accent hover:bg-accent/90',
  sky: 'bg-brand-sky text-slate-950 hover:bg-brand-sky/90',
  outline: 'border border-line-strong bg-card text-fg hover:bg-raised',
  secondary: 'border border-line-strong bg-card text-fg hover:bg-raised',
  ghost: 'bg-transparent text-accent hover:bg-raised',
}

const sizeClasses = {
  sm: 'h-8 px-3 text-xs rounded-lg',
  md: 'h-10 px-4 text-sm rounded-lg',
  lg: 'h-12 px-5 text-[15px] rounded-[10px]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium cursor-pointer select-none',
        'transition-[background-color,border-color,color,transform] duration-150 ease-standard',
        'active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
)

Button.displayName = 'Button'
