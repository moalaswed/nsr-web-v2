'use client'

import { useState } from 'react'
import { Link } from '@/i18n/routing'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { PartnerCard } from '@/components/ui/PartnerCard'
import { partnersContent } from '@/lib/content'

export default function PublicPartnersPage() {
  const t = useTranslations('PartnersPage')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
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
    <div className="space-y-20 pb-20 pt-12">
      {/* HERO SECTION */}
      <section className="relative py-20 bg-slate-900 text-white grid-bg overflow-hidden border-b border-slate-800">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-brand-sky/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-semibold">
            <Link href="/" className="hover:text-white transition-colors">
              {t('home')}
            </Link>
            <span>/</span>
            <span className="text-brand-cyan">{t('partners')}</span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-sky/30 text-xs font-bold text-brand-cyan shadow-sm">
            <span>🤝 {t('badge')}</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
            <span className="gradient-text">{t('titleHighlight')}</span>{' '}
            {t('titleMain')}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t('subtitle')}
          </p>

          {/* Hero Stats Cards */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="glass-card-dark p-4 rounded-2xl border border-slate-800">
              <div className="text-3xl font-black text-brand-cyan">{t('stats.0.value')}</div>
              <div className="text-xs text-slate-400 font-bold mt-1">{t('stats.0.label')}</div>
            </div>
            <div className="glass-card-dark p-4 rounded-2xl border border-slate-800">
              <div className="text-3xl font-black text-brand-cyan">{t('stats.1.value')}</div>
              <div className="text-xs text-slate-400 font-bold mt-1">{t('stats.1.label')}</div>
            </div>
            <div className="glass-card-dark p-4 rounded-2xl border border-slate-800">
              <div className="text-3xl font-black text-brand-cyan">{t('stats.2.value')}</div>
              <div className="text-xs text-slate-400 font-bold mt-1">{t('stats.2.label')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS GRID & FILTER */}
      <section className="container mx-auto px-6 space-y-10">
        <SectionHeader
          label={t('gridLabel')}
          title={t('gridTitle')}
          description={t('gridSubtitle')}
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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

      {/* CTA CARD */}
      <section className="container mx-auto px-6">
        <div className="glass-card-dark p-8 md:p-12 rounded-3xl text-center space-y-6 max-w-4xl mx-auto shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 to-brand-sky/10 pointer-events-none" />
          <h2 className="text-3xl font-extrabold text-white">
            {t('cta.prefix')}{' '}
            <span className="text-brand-cyan">{t('cta.highlight')}</span>؟
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto leading-relaxed">
            {t('cta.desc')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link href="/#contact">
              <Button variant="primary" size="lg" className="glow-hover">
                {t('cta.contactBtn')}
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" size="lg">
                {t('cta.homeBtn')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
