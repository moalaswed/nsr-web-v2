'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useLocale } from 'next-intl'

export interface PartnerCardProps {
  name: string
  logo?: string
  category?: string
  description?: string
  descriptionEn?: string
  className?: string
  compact?: boolean
}

export function PartnerCard({
  name,
  logo,
  category,
  description,
  descriptionEn,
  className = '',
  compact = false,
}: PartnerCardProps) {
  const [imageError, setImageError] = useState(false)
  const locale = useLocale()
  const isEn = locale === 'en'

  const activeDescription = isEn && descriptionEn ? descriptionEn : description

  // Extract first letter/initials for fallback badge
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()

  return (
    <div
      className={`glass-card p-6 rounded-2xl flex flex-col justify-between hover:border-brand-sky/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group relative overflow-hidden ${className}`}
    >
      {/* Subtle Ambient Hover Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-sky/10 rounded-full blur-xl group-hover:bg-brand-sky/20 transition-all pointer-events-none" />

      <div className="space-y-4 relative z-10">
        {/* Header: Logo Container + Category Badge */}
        <div className="flex items-center justify-between gap-3">
          <div className="w-16 h-16 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center p-2 shrink-0 group-hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            {logo && !imageError ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={logo}
                  alt={`${name} - Certified Partner`}
                  fill
                  sizes="(max-width: 768px) 64px, 80px"
                  className="object-contain p-1"
                  onError={() => setImageError(true)}
                  unoptimized={logo.endsWith('.svg')}
                />
              </div>
            ) : (
              /* Fallback UI when image fails to load or is missing */
              <div className="w-full h-full rounded-lg bg-gradient-to-tr from-brand-blue/10 via-brand-sky/20 to-brand-cyan/30 flex items-center justify-center font-extrabold text-brand-blue text-lg">
                {initials || '🏢'}
              </div>
            )}
          </div>

          {category && (
            <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-sky text-[11px] font-bold uppercase tracking-wider border border-brand-sky/20">
              {category}
            </span>
          )}
        </div>

        {/* Partner Name & Description */}
        <div className="space-y-1.5">
          <h3 className="font-extrabold text-slate-900 text-base sm:text-lg group-hover:text-brand-blue transition-colors">
            {name}
          </h3>
          {!compact && activeDescription && (
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
              {activeDescription}
            </p>
          )}
        </div>
      </div>

      {/* Footer indicator */}
      {!compact && (
        <div className="pt-4 mt-4 border-t border-slate-100/80 flex items-center justify-between text-[11px] font-bold text-slate-400 group-hover:text-brand-sky transition-colors">
          <span>{isEn ? 'Certified Strategic Partner' : 'شريك استراتيجي معتمد'}</span>
          <span className="group-hover:translate-x-1 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
            {isEn ? '→' : '←'}
          </span>
        </div>
      )}
    </div>
  )
}
