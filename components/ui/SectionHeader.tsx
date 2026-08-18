interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({ label, title, description, className }: SectionHeaderProps) {
  return (
    <div className={`section-header ${className || ''}`}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-divider" />
      {description && <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto">{description}</p>}
    </div>
  )
}
