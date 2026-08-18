'use client'

import { useState, useEffect, Suspense, lazy } from 'react'
import { Link } from '@/i18n/routing'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { Card, CardIcon } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Input, Textarea } from '@/components/ui/Input'
import { ContactForm } from '@/components/ui/ContactForm'
import { PartnerCard } from '@/components/ui/PartnerCard'
import { ProjectCard } from '@/components/ui/ProjectCard'
import {
  FadeInSection,
  StaggerContainer,
  StaggerItem,
  ScaleReveal,
  WordReveal,
  AnimatedCounter,
} from '@/components/animations'
import {
  heroContent,
  statsContent,
  servicesSectionHeader,
  servicesContent,
  projectsSectionHeader,
  projectsContent,
  aboutContent,
  contactContent,
  partnersContent,
} from '@/lib/content'
import { INITIAL_NEWS, NewsItem } from '@/lib/news-data'
import { getPublishedNews } from '@/app/actions/news'
import { getProjectsListAction } from '@/app/actions/projects'
import { ProjectItem } from '@/content/types'
import { motion } from 'framer-motion'

// Lazy load the heavy WebGL background
const WebGLBackground = lazy(() =>
  import('@/components/canvas/WebGLBackground').then((m) => ({
    default: m.WebGLBackground,
  }))
)

// Helper to map icon names to clean visual emojis/icons
const getIconEmoji = (iconName: string) => {
  switch (iconName) {
    case 'code-bracket':
      return '💻'
    case 'cloud':
    case 'cloud-server':
      return '☁️'
    case 'shield-check':
      return '🛡️'
    case 'cpu-chip':
    case 'light-bulb':
      return '🤖'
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
    case 'briefcase':
      return '🏛️'
    default:
      return '🚀'
  }
}

export default function HomePage() {
  const locale = useLocale()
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

  const statsList = [
    { id: '1', targetNumber: tStats('stat1.target'), suffix: tStats('stat1.suffix'), label: tStats('stat1.label') },
    { id: '2', targetNumber: tStats('stat2.target'), suffix: tStats('stat2.suffix'), label: tStats('stat2.label') },
    { id: '3', targetNumber: tStats('stat3.target'), suffix: tStats('stat3.suffix'), label: tStats('stat3.label') },
    { id: '4', targetNumber: tStats('stat4.target'), suffix: tStats('stat4.suffix'), label: tStats('stat4.label') },
  ]

  const serviceItems = [
    {
      id: "custom-software",
      title: tServices('items.0.title'),
      description: tServices('items.0.description'),
      iconName: "code-bracket",
      ctaLabel: tServices('items.0.cta')
    },
    {
      id: "cloud-solutions",
      title: tServices('items.1.title'),
      description: tServices('items.1.description'),
      iconName: "cloud",
      ctaLabel: tServices('items.1.cta')
    },
    {
      id: "cybersecurity",
      title: tServices('items.2.title'),
      description: tServices('items.2.description'),
      iconName: "shield-check",
      ctaLabel: tServices('items.2.cta')
    },
    {
      id: "ai-bigdata",
      title: tServices('items.3.title'),
      description: tServices('items.3.description'),
      iconName: "cpu-chip",
      ctaLabel: tServices('items.3.cta')
    },
    {
      id: "it-consulting",
      title: tServices('items.4.title'),
      description: tServices('items.4.description'),
      iconName: "light-bulb",
      ctaLabel: tServices('items.4.cta')
    },
    {
      id: "devops-managed",
      title: tServices('items.5.title'),
      description: tServices('items.5.description'),
      iconName: "cog-6-tooth",
      ctaLabel: tServices('items.5.cta')
    }
  ]

  const projectItems = (dbProjects || []).map((project, idx) => {
    let title = project.title
    let description = project.description
    let category = project.category
    let tags = project.tags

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

    return {
      ...project,
      title,
      description,
      category,
      tags,
    }
  })

  return (
    <div className="space-y-24 sm:space-y-32 pb-20">
      {/* Dynamic 3D WebGL Canvas Background */}
      <Suspense fallback={null}>
        <WebGLBackground />
      </Suspense>

      {/* ═══════════════════════════════════════════
          1. HERO SECTION
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center justify-center grid-bg overflow-hidden pt-16">
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white dark:from-slate-950/40 dark:via-slate-950/80 dark:to-slate-950 pointer-events-none" />

        {/* Ambient Glow Orbs with pulse */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-brand-sky/15 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        <div className="container mx-auto px-6 relative z-10 text-start space-y-8 max-w-4xl">
          {/* Badge — Fade in from top */}
          <FadeInSection direction="down" distance={20} delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card dark:glass-card-dark text-xs font-bold text-brand-blue dark:text-brand-cyan shadow-sm border border-brand-sky/20">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping" />
              <span>{tHero('badgeText')}</span>
            </div>
          </FadeInSection>

          {/* Main Headline */}
          <FadeInSection delay={0.2}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              {tHero('titlePrefix')}
              <br />
              <span className="gradient-text">
                {tHero('titleHighlight')}
              </span>
            </h1>
          </FadeInSection>

          {/* Subtitle — Fade up */}
          <FadeInSection delay={0.4}>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
              {tHero('description')}
            </p>
          </FadeInSection>

          {/* CTA Buttons — Staggered */}
          <FadeInSection delay={0.6}>
            <div className="flex flex-wrap items-center justify-start gap-4 pt-4">
              <Link href="/#services">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <Button variant="primary" size="lg" className="glow-hover shadow-brand-blue">
                    {tHero('ctaPrimary')}
                  </Button>
                </motion.div>
              </Link>
              <Link href="/#contact">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  <Button variant="outline" size="lg" className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-brand-blue/30 text-brand-blue dark:text-brand-cyan hover:bg-brand-blue/10">
                    {tHero('ctaSecondary')}
                  </Button>
                </motion.div>
              </Link>
            </div>
          </FadeInSection>

          {/* Metrics — Animated Counters with stagger */}
          <StaggerContainer className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {statsList.map((stat) => (
              <StaggerItem key={stat.id}>
                <motion.div
                  className="glass-card dark:glass-card-dark glow-border-card p-5 rounded-2xl hover:border-brand-sky/40 transition-all shadow-sm"
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <AnimatedCounter
                    target={String(stat.targetNumber)}
                    suffix={stat.suffix}
                    className="text-3xl sm:text-4xl font-black text-brand-blue dark:text-brand-cyan block"
                  />
                  <div className="text-xs text-slate-600 dark:text-slate-300 font-bold mt-1">{stat.label}</div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. SERVICES SECTION — Stagger Cards
          ═══════════════════════════════════════════ */}
      <section id="services" className="container mx-auto px-6 scroll-mt-28">
        <FadeInSection>
          <SectionHeader
            label={tServices('label')}
            title={tServices('title')}
            description={tServices('description')}
          />
        </FadeInSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceItems.map((service, idx) => (
            <StaggerItem key={service.id || idx}>
              <motion.div whileHover={{ y: -8, transition: { duration: 0.25 } }}>
                <Card variant="glass" interactive={true} className="flex flex-col justify-between p-7 h-full">
                  <div>
                    <CardIcon color={idx % 3 === 0 ? 'blue' : idx % 3 === 1 ? 'sky' : 'cyan'}>
                      <span className="text-2xl">{getIconEmoji(service.iconName)}</span>
                    </CardIcon>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.description}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-sky hover:text-brand-blue cursor-pointer transition-colors">
                    <Link href="#contact" className="inline-flex items-center gap-2">
                      <span>{service.ctaLabel}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════════════════════════════════════
          3. PROJECTS SECTION — Scale Reveal Cards
          ═══════════════════════════════════════════ */}
      <section id="projects" className="container mx-auto px-6 scroll-mt-28">
        <FadeInSection>
          <SectionHeader
            label={tProjects('label')}
            title={tProjects('title')}
            description={tProjects('description')}
          />
        </FadeInSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectItems.map((project) => (
            <StaggerItem key={project.id}>
              <motion.div whileHover={{ y: -6, transition: { duration: 0.25 } }}>
                <ProjectCard
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  category={project.category}
                  iconName={project.iconName}
                  logo={project.logo}
                  tags={project.tags}
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════════════════════════════════════
          4. ABOUT US — Slide from left/right
          ═══════════════════════════════════════════ */}
      <section id="about" className="bg-slate-900 text-white py-24 relative overflow-hidden grid-bg scroll-mt-28">
        <motion.div
          className="absolute top-1/3 left-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Main Text Content */}
            <FadeInSection direction="right" className="lg:col-span-7 space-y-6">
              <span className="px-3.5 py-1 rounded-full bg-brand-sky/20 border border-brand-sky/40 text-brand-cyan text-xs font-bold inline-block">
                {tAbout('sectionTag')}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight text-white">
                {tAbout('title')}
              </h2>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <FadeInSection delay={0.1}>
                  <p>{tAbout('p1')}</p>
                </FadeInSection>
                <FadeInSection delay={0.2}>
                  <p>{tAbout('p2')}</p>
                </FadeInSection>
              </div>

              {/* Core Values */}
              <StaggerContainer className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      className="flex items-center gap-3 bg-slate-800/70 p-3 rounded-xl border border-slate-700/80"
                      whileHover={{ borderColor: 'rgba(28, 188, 232, 0.5)', x: -4, transition: { duration: 0.2 } }}
                    >
                      <span className="w-6 h-6 rounded-full bg-brand-cyan/20 text-brand-cyan flex items-center justify-center text-xs font-bold">
                        ✓
                      </span>
                      <span className="text-xs font-semibold text-slate-200">{tAbout(`coreValues.${index}`)}</span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </FadeInSection>

            {/* Vision & Mission Card */}
            <ScaleReveal className="lg:col-span-5" delay={0.3}>
              <motion.div
                className="glass-card-dark p-8 rounded-3xl border border-slate-700/80 space-y-6 shadow-2xl relative"
                whileHover={{
                  borderColor: 'rgba(0, 255, 255, 0.3)',
                  boxShadow: '0 25px 50px -12px rgba(28, 188, 232, 0.15)',
                  transition: { duration: 0.3 },
                }}
              >
                <div className="inline-block px-3 py-1 rounded-lg bg-brand-blue/30 text-brand-sky text-xs font-bold">
                  {tAbout('visionCard.tag')}
                </div>
                <h3 className="text-2xl font-bold text-white leading-snug">
                  {tAbout('visionCard.headline')}
                </h3>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-center">
                  <motion.div className="p-2 bg-slate-800/50 rounded-xl" whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}>
                    <div className="text-xl font-extrabold text-brand-cyan">{tAbout('visionCard.m1Value')}</div>
                    <div className="text-[10px] text-slate-400 font-medium mt-1">{tAbout('visionCard.m1Label')}</div>
                  </motion.div>
                  <motion.div className="p-2 bg-slate-800/50 rounded-xl" whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}>
                    <div className="text-xl font-extrabold text-brand-cyan">{tAbout('visionCard.m2Value')}</div>
                    <div className="text-[10px] text-slate-400 font-medium mt-1">{tAbout('visionCard.m2Label')}</div>
                  </motion.div>
                  <motion.div className="p-2 bg-slate-800/50 rounded-xl" whileHover={{ scale: 1.08, transition: { duration: 0.2 } }}>
                    <div className="text-xl font-extrabold text-brand-cyan">{tAbout('visionCard.m3Value')}</div>
                    <div className="text-[10px] text-slate-400 font-medium mt-1">{tAbout('visionCard.m3Label')}</div>
                  </motion.div>
                </div>
              </motion.div>
            </ScaleReveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. PARTNERS — Stagger Cards
          ═══════════════════════════════════════════ */}
      <section id="partners" className="bg-slate-50 py-20 border-y border-slate-200/80 scroll-mt-28">
        <div className="container mx-auto px-6 space-y-12">
          <FadeInSection>
            <SectionHeader
              label={tPartners('label')}
              title={tPartners('title')}
              description={tPartners('subtitle')}
            />
          </FadeInSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {(partnersContent?.partnersList ?? []).slice(0, 8).map((partner, index) => (
              <StaggerItem key={partner.name + index}>
                <motion.div whileHover={{ y: -6, transition: { duration: 0.25 } }}>
                  <PartnerCard
                    name={partner.name}
                    logo={partner.logo}
                    category={partner.category}
                    description={partner.description}
                    descriptionEn={partner.descriptionEn}
                    compact={false}
                  />
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeInSection delay={0.2}>
            <div className="text-center pt-4">
              <Link href="/partners">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block">
                  <Button variant="secondary" size="md">
                    {tPartners('title')} →
                  </Button>
                </motion.div>
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. NEWS — Stagger Cards
          ═══════════════════════════════════════════ */}
      <section className="container mx-auto px-6">
        <FadeInSection>
          <SectionHeader
            label={tNews('label')}
            title={tNews('title')}
            description={tNews('subtitle')}
          />
        </FadeInSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {publishedNews.map((news) => {
            const isEn = locale === 'en'
            const newsCategory = isEn && news.categoryEn ? news.categoryEn : news.category
            const newsTitle = isEn && news.titleEn ? news.titleEn : news.title
            const newsSummary = isEn && news.summaryEn ? news.summaryEn : news.summary

            return (
              <StaggerItem key={news.id}>
                <motion.div whileHover={{ y: -6, transition: { duration: 0.25 } }}>
                  <Card variant="glass" interactive={true} className="flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-sky font-bold">
                          {newsCategory}
                        </span>
                        <span className="text-slate-400">{news.date}</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                        <Link href={`/news/${news.slug || news.id}`}>{newsTitle}</Link>
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3 leading-relaxed">{newsSummary}</p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                      <Link
                        href={`/news/${news.slug || news.id}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-brand-blue dark:text-brand-cyan hover:text-brand-sky transition-colors"
                      >
                        <span>{tNews('readMore')}</span>
                        <span className="ltr:rotate-180">←</span>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <FadeInSection delay={0.2}>
          <div className="text-center mt-12">
            <Link href="/news">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block">
                <Button variant="secondary" size="md">
                  {locale === 'en' ? 'View All News' : 'عرض جميع الأخبار'}
                </Button>
              </motion.div>
            </Link>
          </div>
        </FadeInSection>
      </section>

      {/* ═══════════════════════════════════════════
          7. CONTACT — Scale Reveal + FadeIn
          ═══════════════════════════════════════════ */}
      <section id="contact" className="container mx-auto px-6 scroll-mt-28">
        <ScaleReveal>
          <div className="glass-card-dark p-8 md:p-12 rounded-3xl relative overflow-hidden shadow-2xl border border-slate-800">
            <motion.div
              className="absolute top-0 left-0 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              {/* Contact Panel Left */}
              <FadeInSection direction="right">
                <div className="space-y-6">
                  <span className="text-brand-cyan font-bold tracking-widest text-xs uppercase px-3 py-1 rounded-full bg-slate-800 border border-slate-700">
                    {tContact('label')}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                    {tContact('title')}
                  </h2>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {tContact('subtitle')}
                  </p>

                  <div className="space-y-4 pt-4 text-slate-300 text-sm">
                    <motion.div
                      className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800"
                      whileHover={{ borderColor: 'rgba(28, 188, 232, 0.4)', x: -3, transition: { duration: 0.2 } }}
                    >
                      <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-brand-cyan shrink-0">📍</span>
                      <div>
                        <div className="font-bold text-white text-xs mb-0.5">{tContact('mainOfficeTitle')}</div>
                        <div className="text-xs text-slate-400 leading-normal">{tContact('mainOfficeAddr')}</div>
                      </div>
                    </motion.div>

                    <motion.div
                      className="flex items-start gap-3 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800"
                      whileHover={{ borderColor: 'rgba(28, 188, 232, 0.4)', x: -3, transition: { duration: 0.2 } }}
                    >
                      <span className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-brand-cyan shrink-0">📍</span>
                      <div>
                        <div className="font-bold text-white text-xs mb-0.5">{tContact('secOfficeTitle')}</div>
                        <div className="text-xs text-slate-400 leading-normal">{tContact('secOfficeAddr')}</div>
                      </div>
                    </motion.div>

                    <div className="flex flex-wrap items-center gap-6 pt-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-brand-blue text-xs">📞</span>
                        <a href="tel:00218912243773" dir="ltr" className="text-xs font-bold text-slate-200 hover:text-brand-sky">
                          00218 91 2243 773
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-brand-sky text-xs">📧</span>
                        <a href="mailto:info@nsr-it.com" className="text-xs font-bold text-slate-200 hover:text-brand-sky">
                          info@nsr-it.com
                        </a>
                      </div>
                    </div>

                    <div className="text-xs text-slate-400 pt-1">
                      <span className="text-slate-300 font-bold">{tContact('workingHoursLabel')}</span>{' '}
                      {tContact('workingHoursValue')}
                    </div>
                  </div>
                </div>
              </FadeInSection>

              {/* Contact Form Right */}
              <FadeInSection direction="left" delay={0.2}>
                <ContactForm />
              </FadeInSection>
            </div>
          </div>
        </ScaleReveal>
      </section>
    </div>
  )
}
