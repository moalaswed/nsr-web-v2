import type { ReactNode } from 'react'

interface PageHeaderProps {
  label: string
  title: ReactNode
  description?: ReactNode
  meta?: ReactNode
  children?: ReactNode
}

// Header for inner pages: label with the NSR mark, a plain title, and an optional
// toolbar (filters, search) underneath. Sits on the page background, start-aligned.
export function PageHeader({ label, title, description, meta, children }: PageHeaderProps) {
  return (
    <section className="border-b border-line">
      <div className="container mx-auto px-6 pt-16 pb-12 sm:pt-20 space-y-6">
        <span className="nsr-mark">{label}</span>
        <h1 className="text-[2rem] sm:text-[2.75rem] font-semibold text-fg leading-[1.3] max-w-3xl text-balance">
          {title}
        </h1>
        {description && <p className="text-fg-2 text-lg leading-relaxed max-w-2xl">{description}</p>}
        {meta && <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-3">{meta}</div>}
        {children && <div className="pt-4">{children}</div>}
      </div>
    </section>
  )
}

interface FilterChipsProps<T extends string> {
  options: { key: T; label: string }[]
  active: T
  onChange: (key: T) => void
}

export function FilterChips<T extends string>({ options, active, onChange }: FilterChipsProps<T>) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group">
      {options.map((opt) => {
        const isActive = opt.key === active
        return (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            aria-pressed={isActive}
            className={`h-10 sm:h-9 px-3.5 rounded-lg text-sm transition-colors duration-150 ease-standard cursor-pointer border ${
              isActive
                ? 'bg-fg text-bg border-fg'
                : 'bg-card text-fg-2 border-line hover:text-fg hover:border-line-strong'
            }`}
          >
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
