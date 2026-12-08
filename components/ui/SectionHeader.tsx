interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({ label, title, description, className }: SectionHeaderProps) {
  return (
    <div className={`section-header ${className || ''}`}>
      <span className="nsr-mark">{label}</span>
      <h2 className="section-title">{title}</h2>
      {description && <p className="text-fg-2 text-base leading-relaxed max-w-2xl">{description}</p>}
    </div>
  )
}
