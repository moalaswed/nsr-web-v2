'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  Landmark,
  ChartColumn,
  GraduationCap,
  FolderOpen,
  FlaskConical,
  Server,
  Briefcase,
  Building2,
  type LucideIcon,
} from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'

export interface ProjectCardProps {
  id: string
  title: string
  description: string
  category?: string
  iconName?: string
  logo?: string
  tags?: string[]
  className?: string
}

// Fallback line icon when a project has no logo
const fallbackIcons: Record<string, LucideIcon> = {
  bank: Landmark,
  'chart-bar': ChartColumn,
  'academic-cap': GraduationCap,
  'computer-desktop': GraduationCap,
  'folder-open': FolderOpen,
  beaker: FlaskConical,
  'cloud-server': Server,
  briefcase: Briefcase,
}

// Sector colour: matched on the category text in Arabic or English.
// Finance is checked before government so "Government & Banking" reads as finance.
function sectorTone(category?: string): string {
  const c = (category || '').toLowerCase()
  if (/نفط|طاقة|oil|energy/.test(c)) return 'tone-amber'
  if (/تعليم|جامع|educat|universit/.test(c)) return 'tone-emerald'
  if (/أرشف|ارشف|archiv/.test(c)) return 'tone-teal'
  if (/مالي|مصرف|financ|bank/.test(c)) return 'tone-indigo'
  if (/تحول|transformation|digitalization/.test(c)) return 'tone-sky'
  return 'tone-blue'
}

export function ProjectCard({
  title,
  description,
  category,
  iconName,
  logo,
  tags = [],
  className = '',
}: ProjectCardProps) {
  const [imageError, setImageError] = useState(false)
  const FallbackIcon = (iconName && fallbackIcons[iconName]) || Building2
  const tone = sectorTone(category)

  return (
    <article
      className={`${tone} tone-surface tone-border tone-card border rounded-2xl p-6 flex flex-col gap-5 h-full ${className}`}
    >
      {/* Client logo + sector */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl bg-white border border-line flex items-center justify-center shrink-0 relative overflow-hidden">
          {logo && !imageError ? (
            <Image
              src={getMediaUrl(logo)}
              alt={title}
              fill
              sizes="56px"
              className="object-contain p-2"
              onError={() => setImageError(true)}
              unoptimized={logo.endsWith('.svg') || logo.endsWith('.png')}
            />
          ) : (
            <FallbackIcon className="w-[18px] h-[18px] text-slate-500" strokeWidth={1.5} aria-hidden />
          )}
        </div>
        {category && (
          <span className="tone-chip inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[13px] font-medium leading-snug">
            <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[var(--tone)] shrink-0" />
            {category}
          </span>
        )}
      </div>

      {/* Title & description */}
      <div className="space-y-2 flex-1">
        <h3 className="font-semibold text-fg text-lg leading-snug">{title}</h3>
        <p className="text-fg-2 text-sm leading-relaxed line-clamp-3">{description}</p>
      </div>

      {/* Scope of work */}
      {tags.length > 0 && (
        <ul className="flex flex-wrap gap-2 pt-4 border-t tone-border">
          {tags.map((tag, idx) => (
            <li key={idx} className="tone-chip-soft px-2 py-0.5 rounded-md text-xs">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}
