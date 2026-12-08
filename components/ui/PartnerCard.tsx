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

const categoryLabels: Record<string, { ar: string; en: string }> = {
  cctv: { ar: 'المراقبة بالكاميرات', en: 'CCTV' },
  creative: { ar: 'برمجيات التصميم', en: 'Creative software' },
  cybersecurity: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
  energy: { ar: 'الطاقة', en: 'Energy' },
  hardware: { ar: 'الأجهزة', en: 'Hardware' },
  infrastructure: { ar: 'البنية التحتية', en: 'Infrastructure' },
  integrations: { ar: 'التكامل والأنظمة', en: 'Integrations' },
  kiosks: { ar: 'أجهزة الخدمة الذاتية', en: 'Kiosks' },
  networks: { ar: 'الشبكات', en: 'Networks' },
  security: { ar: 'الأمن والسلامة', en: 'Security' },
  software: { ar: 'البرمجيات', en: 'Software' },
  wireless: { ar: 'الشبكات اللاسلكية', en: 'Wireless' },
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

  // Initials for the fallback mark
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .substring(0, 2)
    .toUpperCase()

  return (
    <article
      className={`bg-card border border-line rounded-2xl p-5 flex flex-col gap-4 h-full transition-[border-color] duration-150 ease-standard hover:border-line-strong ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="w-14 h-14 rounded-xl bg-white border border-line flex items-center justify-center shrink-0 relative overflow-hidden">
          {logo && !imageError ? (
            <Image
              src={logo}
              alt={name}
              fill
              sizes="56px"
              className="object-contain p-2"
              onError={() => setImageError(true)}
              unoptimized={logo.endsWith('.svg')}
            />
          ) : (
            <span className="font-semibold text-slate-600 text-base" dir="ltr">
              {initials}
            </span>
          )}
        </div>

        {category && (
          <span className="text-xs text-fg-3">
            {categoryLabels[category]?.[isEn ? 'en' : 'ar'] ?? category}
          </span>
        )}
      </div>

      <div className="space-y-1.5">
        <h3 className="font-semibold text-fg text-base">
          <bdi>{name}</bdi>
        </h3>
        {!compact && activeDescription && (
          <p className="text-fg-2 text-sm leading-relaxed line-clamp-3">{activeDescription}</p>
        )}
      </div>
    </article>
  )
}
