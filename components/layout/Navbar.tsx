'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Link, usePathname } from '@/i18n/routing'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { siteConfig, heroContent } from '@/lib/content'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const t = useTranslations('Navbar')

  const fullNavLinks = [
    { label: t('home'), href: '/' },
    { label: t('news'), href: '/news' },
    { label: t('services'), href: '/#services' },
    { label: t('projects'), href: '/#projects' },
    { label: t('about'), href: '/#about' },
    { label: t('contact'), href: '/#contact' },
    { label: t('partners'), href: '/partners' }
  ]

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300 ${
        scrolled ? 'shadow-md border-b border-brand-sky/20 bg-white/90 dark:bg-slate-950/90 dark:border-slate-800' : ''
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo & Brand Name */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative w-11 h-11 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/logo/nsr-logo-dark.png"
              alt="NSR IT International Logo"
              fill
              sizes="44px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-slate-900 dark:text-white text-lg leading-tight tracking-tight group-hover:text-brand-blue transition-colors">
              {siteConfig?.shortName || siteConfig?.name || 'نسر العالمية'}
            </span>
            <span className="text-[10px] text-brand-sky font-bold tracking-wider uppercase">
              {siteConfig?.nameEn || 'NSR IT INTERNATIONAL'}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-medium text-sm text-slate-700 dark:text-slate-200">
          {fullNavLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href))
            return (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={isActive ? 'nav-link nav-link-active' : 'nav-link hover:text-brand-sky transition-colors'}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        {/* Action Buttons & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher />
          <ThemeToggle />
          
          <Link href="/admin/login" className="hidden md:inline-block">
            <Button variant="outline" size="sm" className="rounded-full text-xs border-slate-300 dark:border-slate-700 dark:text-slate-200">
              {t('adminDashboard')}
            </Button>
          </Link>
          <Link href={heroContent?.ctaSecondary?.href || '/#contact'}>
            <Button variant="primary" size="md" className="hidden sm:inline-flex glow-hover">
              {t('contact')}
            </Button>
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-slate-700 dark:text-slate-200 hover:text-brand-blue transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="lg:hidden w-full bg-white/95 dark:bg-slate-950/95 border-b border-brand-sky/20 dark:border-slate-800 backdrop-blur-lg px-6 py-6 shadow-xl overflow-hidden"
        >
          <div className="flex flex-col gap-4 font-medium text-slate-700 dark:text-slate-200">
            {fullNavLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="hover:text-brand-sky py-2 border-b border-slate-100 dark:border-slate-800 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">الإعدادات / Settings</span>
              <div className="flex items-center gap-3">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              <Link href={heroContent?.ctaSecondary?.href || '/#contact'} onClick={() => setMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full">
                  {t('contact')}
                </Button>
              </Link>
              <Link href="/admin/login" onClick={() => setMenuOpen(false)} className="w-full">
                <Button variant="outline" size="md" className="w-full border-slate-300 dark:border-slate-700 dark:text-slate-200">
                  {t('adminLogin')}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.nav>
  )
}

