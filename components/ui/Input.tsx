import { cn } from '@/lib/utils'

const fieldBase =
  'px-3 bg-card border border-line-strong rounded-lg outline-none text-sm text-fg w-full placeholder:text-fg-3 ' +
  'focus:border-accent focus:ring-2 focus:ring-accent/20 transition-[border-color,box-shadow] duration-150 ease-standard'

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, 'h-10', className)} {...props} />
}

export function InputDark({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'h-10 px-3 bg-white/[0.04] border border-white/[0.12] rounded-lg',
        'text-sm text-white placeholder:text-white/40 outline-none',
        'focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/20',
        'transition-[border-color,box-shadow] duration-150 ease-standard w-full',
        className
      )}
      {...props}
    />
  )
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldBase, 'py-2.5 resize-none leading-relaxed', className)} {...props} />
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(fieldBase, 'h-10', className)} {...props} />
}
