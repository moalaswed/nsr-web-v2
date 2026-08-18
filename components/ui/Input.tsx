import { cn } from '@/lib/utils'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 w-full placeholder-slate-400',
        className
      )}
      {...props}
    />
  )
}

export function InputDark({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl',
        'text-sm text-white placeholder-slate-500 outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky/20',
        'transition-all w-full',
        className
      )}
      {...props}
    />
  )
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 resize-none w-full placeholder-slate-400',
        className
      )}
      {...props}
    />
  )
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'px-4 py-3 bg-white border border-slate-300 rounded-xl outline-none',
        'focus:border-brand-sky focus:ring-1 focus:ring-brand-sky',
        'transition-all text-sm text-slate-800 w-full',
        className
      )}
      {...props}
    />
  )
}
