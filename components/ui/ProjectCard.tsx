'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'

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

// Helper to map fallback icon names to clean emojis
const getIconEmoji = (iconName?: string) => {
  switch (iconName) {
    case 'bank':
      return '🏦'
    case 'chart-bar':
      return '📊'
    case 'academic-cap':
    case 'computer-desktop':
      return '🎓'
    case 'folder-open':
      return '🗂️'
    case 'beaker':
      return '⚡'
    case 'cloud-server':
      return '☁️'
    case 'briefcase':
      return '🏛️'
    default:
      return '🚀'
  }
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
  const locale = useLocale()
  const isEn = locale === 'en'

  return (
    <div
      className={`glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between hover:border-brand-sky/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden ${className}`}
    >
      {/* Subtle Ambient Hover Glow */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-brand-blue/10 rounded-full blur-2xl group-hover:bg-brand-blue/20 transition-all pointer-events-none" />

      <div className="space-y-4 relative z-10">
        {/* Header: Project Logo Container + Category Badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="w-16 h-16 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            {logo && !imageError ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={logo}
                  alt={`${title} - Project Logo`}
                  fill
                  sizes="(max-width: 768px) 64px, 80px"
                  className="object-contain p-1"
                  onError={() => setImageError(true)}
                  unoptimized={logo.endsWith('.svg') || logo.endsWith('.png')}
                />
              </div>
            ) : (
              /* Fallback UI when image fails to load or is missing */
              <div className="w-full h-full rounded-lg bg-gradient-to-tr from-brand-blue/10 via-brand-sky/20 to-brand-cyan/30 flex items-center justify-center text-2xl">
                {getIconEmoji(iconName)}
              </div>
            )}
          </div>

          {category && (
            <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-sky text-[11px] font-bold tracking-wide border border-brand-sky/20 shrink-0">
              {category}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-lg group-hover:text-brand-blue dark:group-hover:text-brand-cyan transition-colors leading-snug">
            {title}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Tags List */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold border border-slate-200 dark:border-slate-700"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Indicator */}
      <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-brand-sky group-hover:text-brand-blue dark:group-hover:text-brand-cyan transition-colors">
        <span>{isEn ? 'Completed National Project' : 'مشروع وطني منفذ'}</span>
        <span className="group-hover:translate-x-1 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
          {isEn ? '→' : '←'}
        </span>
      </div>
    </div>
  )
}
