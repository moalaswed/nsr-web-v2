'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Link } from '@/i18n/routing'
import { useTranslations, useLocale } from 'next-intl'
import {
  ArrowRight,
  Check,
  Clock,
  CodeXml,
  Cloud,
  Cpu,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Settings2,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ContactForm } from '@/components/ui/ContactForm'
import { PartnerCard } from '@/components/ui/PartnerCard'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { FadeInSection, StaggerContainer, StaggerItem, AnimatedCounter } from '@/components/animations'
import { projectsContent, partnersContent } from '@/lib/content'
import { NewsItem } from '@/lib/news-data'
import { getPublishedNews } from '@/app/actions/news'
import { getProjectsListAction } from '@/app/actions/projects'
import { ProjectItem } from '@/content/types'
import { getMediaUrl } from '@/lib/utils'

const serviceIcons: Record<string, LucideIcon> = {
  'custom-software': CodeXml,
  'cloud-solutions': Cloud,
  cybersecurity: ShieldCheck,
  'ai-bigdata': Cpu,
  'it-consulting': Lightbulb,
  'devops-managed': Settings2,
}

// Forward arrow: points left in Arabic, right in English
// One calm tone per service, the brand blue leading
const serviceTones: Record<string, string> = {
  'custom-software': 'tone-blue',
  'cloud-solutions': 'tone-sky',
  cybersecurity: 'tone-teal',
  'ai-bigdata': 'tone-indigo',
  'it-consulting': 'tone-amber',
  'devops-managed': 'tone-emerald',
}

function ForwardArrow({ className = '' }: { className?: string }) {
  return <ArrowRight className={`w-4 h-4 rtl:-scale-x-100 ${className}`} strokeWidth={1.5} aria-hidden />
}

export default function HomePage() {
  const locale = useLocale()
  const isEn = locale === 'en'
  const tHero = useTranslations('Hero')
  const tStats = useTranslations('Stats')
  const tServices = useTranslations('Services')
  const tProjects = useTranslations('Projects')
  const tAbout = useTranslations('About')
  const tPartners = useTranslations('Partners')
  const tNews = useTranslations('News')
  const tContact = useTranslations('Contact')

  const [publishedNews, setPublishedNews] = useState<NewsItem[]>([])
  const [dbProjects, setDbProjects] = useState<ProjectItem[]>([])

  useEffect(() => {
    async function loadHomeNews() {
      try {
        const liveNews = await getPublishedNews()
        setPublishedNews((liveNews || []).slice(0, 3))
      } catch (err) {
        console.warn('Failed to load home published news:', err)
      }
    }
    async function loadHomeProjects() {
      try {
        const liveProjects = await getProjectsListAction()
        setDbProjects(liveProjects || [])
      } catch (err) {
        console.warn('Failed to load home projects:', err)
      }
    }
    loadHomeNews()
    loadHomeProjects()
  }, [])

  const statsList = [1, 2, 3, 4].map((n) => ({
    id: String(n),
    targetNumber: tStats(`stat${n}.target`),
    suffix: tStats(`stat${n}.suffix`),
    label: tStats(`stat${n}.label`),
  }))

  const serviceItems = [
    'custom-software',
    'cloud-solutions',
    'cybersecurity',
    'ai-bigdata',
    'it-consulting',
    'devops-managed',
  ].map((id, idx) => ({
    id,
    title: tServices(`items.${idx}.title`),
    description: tServices(`items.${idx}.description`),
    ctaLabel: tServices(`items.${idx}.cta`),
    Icon: serviceIcons[id],
    tone: serviceTones[id],
  }))

  const projectItems = (dbProjects || []).map((project) => {
    let title = project.title
    let description = project.description
    let category = project.category
    let tags = project.tags

    // Translations follow the order of the static content, not the database order,
    // so pair each record with its translation by id (or title); keep the record's
    // own text when it has no translation
    const idx = projectsContent.findIndex((item) => item.id === project.id || item.title === project.title)
    if (idx === -1) return project

    try {
      title = tProjects(`items.${idx}.title`)
      description = tProjects(`items.${idx}.description`)
      category = tProjects(`items.${idx}.category`)
      tags = [
        tProjects(`items.${idx}.tags.0`),
        tProjects(`items.${idx}.tags.1`),
        tProjects(`items.${idx}.tags.2`),
      ]
    } catch {
      // Fallback to static values
    }

    return { ...project, title, description, category, tags }
  })

  // Client register in the hero: the same project records as the projects section
  // (logos from the database); static content only until those load
  const registerItems = projectItems.length > 0
    ? projectItems.slice(0, 5).map(({ id, title, category, logo }) => ({ id, title, category, logo }))
    : projectsContent.slice(0, 5).map((project, idx) => {
        let title = project.title
        let category = project.category
        try {
          title = tProjects(`items.${idx}.title`)
          category = tProjects(`items.${idx}.category`)
        } catch {
          // Fallback to static values
        }
        return { id: project.id, title, category, logo: project.logo }
      })

  return (
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. HERO */}
      <section className="container mx-auto px-6 min-h-[calc(100svh-80px)] flex flex-col justify-center gap-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <FadeInSection className="lg:col-span-7 space-y-8">
            <span className="nsr-mark">{tHero('badgeText')}</span>

            <h1 className="text-[2.25rem] sm:text-[2.75rem] xl:text-[3.25rem] font-semibold text-fg leading-[1.3] text-balance">
              {tHero('titlePrefix')}{' '}
              <span className="text-fg-3">{tHero('titleHighlight')}</span>
            </h1>

            <p className="text-fg-2 text-lg leading-relaxed max-w-xl">{tHero('description')}</p>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/#services">
                <Button variant="primary" size="lg">
                  {tHero('ctaPrimary')}
                </Button>
              </Link>
              <Link href="/#contact">
                <Button variant="outline" size="lg">
                  {tHero('ctaSecondary')}
                </Button>
              </Link>
            </div>
          </FadeInSection>

          {/* Moment: the client register */}
          <FadeInSection delay={0.1} className="lg:col-span-5">
            <div className="bg-card border border-line rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-2">
              <div className="flex items-center justify-between px-4 pt-3 pb-4">
                <span className="nsr-mark">{isEn ? 'From our project record' : 'من سجل أعمالنا'}</span>
                <Link
                  href="/#projects"
                  className="tap-target inline-flex items-center gap-1 text-[13px] text-fg-3 hover:text-fg transition-colors duration-150 ease-standard"
                >
                  {isEn ? 'All projects' : 'كل المشاريع'}
                  <ForwardArrow className="w-3.5 h-3.5" />
                </Link>
              </div>
              <ol className="bg-bg rounded-xl border border-line divide-y divide-line">
                {registerItems.map((item) => (
                  <li key={item.id} className="flex items-center gap-4 px-4 py-3">
                    <div className="w-11 h-11 rounded-lg bg-white border border-line relative shrink-0 overflow-hidden">
                      {item.logo && (
                        <Image src={getMediaUrl(item.logo)} alt="" fill sizes="44px" className="object-contain p-1.5" unoptimized />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-medium text-fg truncate">{item.title}</div>
                      <div className="text-[13px] text-fg-3 truncate">{item.category}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </FadeInSection>
        </div>

        {/* Key figures */}
        <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-line">
          {statsList.map((stat, idx) => (
            <div
              key={stat.id}
              className={`py-6 px-4 sm:px-6 border-line ${idx % 2 === 1 ? 'border-s' : ''} ${idx > 0 ? 'md:border-s' : ''} ${idx > 1 ? 'border-t md:border-t-0' : ''}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <AnimatedCounter
                  target={String(stat.targetNumber)}
                  suffix={stat.suffix}
                  className="inline-block text-[2rem] sm:text-4xl font-medium text-fg leading-none"
                />
                <span className="block text-sm text-fg-2 mt-3">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 2. SERVICES */}
      <section id="services" className="container mx-auto px-6 scroll-mt-28">
        <SectionHeader label={tServices('label')} title={tServices('title')} description={tServices('description')} />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-2xl overflow-hidden">
          {serviceItems.map(({ id, title, description, ctaLabel, Icon, tone }) => (
            <StaggerItem key={id} className={`${tone} tone-surface tone-card`}>
              <div className="flex flex-col h-full p-6 sm:p-8">
                <span className="tone-chip w-10 h-10 rounded-[10px] flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="text-lg font-semibold text-fg mb-2">{title}</h3>
                <p className="text-fg-2 text-sm leading-relaxed mb-6 flex-1">{description}</p>
                <Link
                  href="/#contact"
                  className="tap-target inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80 transition-opacity duration-150 ease-standard self-start"
                >
                  {ctaLabel}
                  <ForwardArrow />
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 3. PROJECTS */}
      <section id="projects" className="container mx-auto px-6 scroll-mt-28">
        <SectionHeader label={tProjects('label')} title={tProjects('title')} description={tProjects('description')} />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectItems.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard
                id={project.id}
                title={project.title}
                description={project.description}
                category={project.category}
                iconName={project.iconName}
                logo={project.logo}
                tags={project.tags}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 4. ABOUT */}
      <section id="about" className="bg-band text-white py-24 scroll-mt-28">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <FadeInSection className="lg:col-span-7 space-y-6">
              <span className="nsr-mark text-white/60 [--accent:#1cbce8]">{tAbout('sectionTag')}</span>
              <h2 className="text-[1.75rem] sm:text-4xl font-semibold leading-[1.35] text-white">{tAbout('title')}</h2>

              <div className="space-y-4 text-white/70 text-base leading-[1.8] max-w-2xl">
                <p>{tAbout('p1')}</p>
                <p>{tAbout('p2')}</p>
              </div>

              <ul className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {[0, 1, 2, 3].map((index) => (
                  <li key={index} className="flex items-center gap-3 py-3 border-t border-white/[0.08] text-sm text-white/80">
                    <Check className="w-4 h-4 text-brand-sky shrink-0" strokeWidth={1.5} aria-hidden />
                    {tAbout(`coreValues.${index}`)}
                  </li>
                ))}
              </ul>
            </FadeInSection>

            <FadeInSection delay={0.1} className="lg:col-span-5">
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-[20px] p-8 space-y-6">
                <span className="text-sm text-white/60">{tAbout('visionCard.tag')}</span>
                <p className="text-2xl font-medium text-white leading-snug">{tAbout('visionCard.headline')}</p>
                <dl className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                  {[1, 2, 3].map((m) => (
                    <div key={m} className="flex items-baseline gap-4 py-4">
                      <dt className="sr-only">{tAbout(`visionCard.m${m}Label`)}</dt>
                      <dd className="w-20 shrink-0 text-[1.75rem] font-medium text-white tabular-nums leading-none">
                        <bdi dir="ltr">{tAbout(`visionCard.m${m}Value`)}</bdi>
                      </dd>
                      <dd className="text-sm text-white/60 leading-snug">{tAbout(`visionCard.m${m}Label`)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* 5. PARTNERS */}
      <section id="partners" className="container mx-auto px-6 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            label={tPartners('label')}
            title={tPartners('title')}
            description={tPartners('subtitle')}
            className="mb-0"
          />
          <Link href="/partners" className="shrink-0">
            <Button variant="secondary" size="md">
              {isEn ? 'All partners' : 'كل الشركاء'}
              <ForwardArrow />
            </Button>
          </Link>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(partnersContent?.partnersList ?? []).slice(0, 8).map((partner, index) => (
            <StaggerItem key={partner.name + index}>
              <PartnerCard
                name={partner.name}
                logo={partner.logo}
                category={partner.category}
                description={partner.description}
                descriptionEn={partner.descriptionEn}
                compact={false}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 6. NEWS */}
      <section className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader label={tNews('label')} title={tNews('title')} description={tNews('subtitle')} className="mb-0" />
          <Link href="/news" className="shrink-0">
            <Button variant="secondary" size="md">
              {isEn ? 'All news' : 'كل الأخبار'}
              <ForwardArrow />
            </Button>
          </Link>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publishedNews.map((news) => {
            const newsCategory = isEn && news.categoryEn ? news.categoryEn : news.category
            const newsTitle = isEn && news.titleEn ? news.titleEn : news.title
            const newsSummary = isEn && news.summaryEn ? news.summaryEn : news.summary

            return (
              <StaggerItem key={news.id}>
                <article className="bg-card border border-line rounded-2xl p-6 flex flex-col h-full transition-[border-color] duration-150 ease-standard hover:border-line-strong">
                  <div className="flex items-center justify-between gap-3 text-[13px] text-fg-3 mb-4">
                    <span className="text-accent">{newsCategory}</span>
                    <span className="tabular-nums">{news.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-fg leading-snug line-clamp-2 mb-3">
                    <Link href={`/news/${news.slug || news.id}`} className="hover:text-accent transition-colors duration-150 ease-standard">
                      {newsTitle}
                    </Link>
                  </h3>
                  <p className="text-fg-2 text-sm line-clamp-3 leading-relaxed flex-1">{newsSummary}</p>
                  <Link
                    href={`/news/${news.slug || news.id}`}
                    className="mt-6 pt-4 border-t border-line inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80 transition-opacity duration-150 ease-standard"
                  >
                    {tNews('readMore')}
                    <ForwardArrow />
                  </Link>
                </article>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </section>

      {/* 7. CONTACT */}
      <section id="contact" className="container mx-auto px-6 scroll-mt-28">
        <div className="bg-card border border-line rounded-[20px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <span className="nsr-mark">{tContact('label')}</span>
              <h2 className="section-title">{tContact('title')}</h2>
              <p className="text-fg-2 text-base leading-relaxed max-w-md">{tContact('subtitle')}</p>

              <ul className="pt-2 divide-y divide-line border-y border-line">
                {[
                  { Icon: MapPin, title: tContact('mainOfficeTitle'), value: tContact('mainOfficeAddr') },
                  { Icon: MapPin, title: tContact('secOfficeTitle'), value: tContact('secOfficeAddr') },
                  { Icon: Clock, title: tContact('workingHoursLabel'), value: tContact('workingHoursValue') },
                ].map(({ Icon, title, value }) => (
                  <li key={title} className="flex items-start gap-3 py-4">
                    <Icon className="w-[18px] h-[18px] text-fg-3 mt-0.5 shrink-0" strokeWidth={1.5} aria-hidden />
                    <div>
                      <div className="text-sm font-medium text-fg">{title}</div>
                      <div className="text-sm text-fg-2 leading-relaxed">{value}</div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <a href="tel:00218912243773" className="tap-target inline-flex items-center gap-2 text-fg hover:text-accent transition-colors duration-150 ease-standard">
                  <Phone className="w-[18px] h-[18px] text-fg-3" strokeWidth={1.5} aria-hidden />
                  <bdi dir="ltr" className="tabular-nums">00218 91 2243 773</bdi>
                </a>
                <a href="mailto:info@nsr-it.com" className="tap-target inline-flex items-center gap-2 text-fg hover:text-accent transition-colors duration-150 ease-standard">
                  <Mail className="w-[18px] h-[18px] text-fg-3" strokeWidth={1.5} aria-hidden />
                  <bdi>info@nsr-it.com</bdi>
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
