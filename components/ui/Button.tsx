import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'sky'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

const variantClasses = {
  primary: 'bg-brand-blue hover:bg-brand-blue/90 text-white shadow-lg hover:shadow-brand-blue/30',
  sky: 'bg-brand-sky hover:bg-brand-sky/90 text-white shadow-lg hover:shadow-brand-sky/30',
  outline: 'border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white',
  secondary: 'border border-slate-300 hover:border-brand-sky hover:text-brand-sky text-slate-600',
  ghost: 'bg-transparent text-brand-blue hover:text-brand-sky',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-xs rounded-lg',
  md: 'px-6 py-2.5 text-sm rounded-full',
  lg: 'px-8 py-4 text-base rounded-full',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center font-bold transition-all duration-300 cursor-pointer',
        'hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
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
