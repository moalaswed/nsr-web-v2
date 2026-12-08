'use client'

import { useState } from 'react'
import { Link } from '@/i18n/routing'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { PartnerCard } from '@/components/ui/PartnerCard'
import { PageHeader, FilterChips } from '@/components/ui/PageHeader'
import { partnersContent } from '@/lib/content'

type CategoryKey = 'all' | 'hardware' | 'software' | 'cybersecurity' | 'networks'

export default function PublicPartnersPage() {
  const t = useTranslations('PartnersPage')
  const isEn = useLocale() === 'en'
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all')

  const categories: { key: CategoryKey; label: string }[] = [
    { key: 'all', label: t('categories.all') },
    { key: 'hardware', label: t('categories.hardware') },
    { key: 'software', label: t('categories.software') },
    { key: 'cybersecurity', label: t('categories.cybersecurity') },
    { key: 'networks', label: t('categories.networks') },
  ]

  const filteredPartners = (partnersContent?.partnersList ?? []).filter((partner) => {
    if (selectedCategory === 'all') return true
    if (selectedCategory === 'hardware') return partner.category === 'hardware' || partner.category === 'infrastructure'
    if (selectedCategory === 'software') return partner.category === 'software' || partner.category === 'creative' || partner.category === 'integrations'
    if (selectedCategory === 'cybersecurity') return partner.category === 'cybersecurity' || partner.category === 'security'
    if (selectedCategory === 'networks') return partner.category === 'networks' || partner.category === 'wireless'
    return true
  })

  return (
    <div className="space-y-20 pb-24">
      <PageHeader
        label={t('badge')}
        title={`${t('titleHighlight')} ${t('titleMain')}`}
        description={t('subtitle')}
      >
        <nav aria-label="breadcrumb" className="sr-only">
          <Link href="/">{t('home')}</Link> / <span>{t('partners')}</span>
        </nav>
        <dl className="grid grid-cols-3 max-w-xl border-y border-line">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`py-5 px-4 ${i > 0 ? 'border-s border-line' : ''}`}>
              <dt className="sr-only">{t(`stats.${i}.label`)}</dt>
              <dd>
                <bdi dir="ltr" className="inline-block text-[1.75rem] font-medium text-fg leading-none tabular-nums">
                  {t(`stats.${i}.value`)}
                </bdi>
                <span className="block text-sm text-fg-2 mt-2">{t(`stats.${i}.label`)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      {/* Partners grid & filter */}
      <section className="container mx-auto px-6">
        <SectionHeader label={t('gridLabel')} title={t('gridTitle')} description={t('gridSubtitle')} className="mb-8" />

        <div className="mb-8">
          <FilterChips options={categories} active={selectedCategory} onChange={setSelectedCategory} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPartners.map((partner, index) => (
            <PartnerCard
              key={partner.name + index}
              name={partner.name}
              logo={partner.logo}
              category={partner.category}
              description={partner.description}
              descriptionEn={partner.descriptionEn}
            />
          ))}
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="container mx-auto px-6">
        <div className="bg-band text-white rounded-[20px] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-snug">
              {t('cta.prefix')} {t('cta.highlight')}{isEn ? '?' : '؟'}
            </h2>
            <p className="text-white/70 text-base leading-relaxed">{t('cta.desc')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link href="/#contact">
              <Button variant="sky" size="lg">
                {t('cta.contactBtn')}
              </Button>
            </Link>
            <Link href="/" className="text-sm text-white/70 hover:text-white transition-colors duration-150 ease-standard px-2">
              {t('cta.homeBtn')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
