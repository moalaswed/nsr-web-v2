'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { Link, usePathname } from '@/i18n/routing'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { siteConfig, heroContent } from '@/lib/content'
import { lockPageScroll } from '@/components/providers/SmoothScrollProvider'

const EASE = [0.22, 1, 0.36, 1] as const

// Each header group is its own quiet surface floating over the page:
// 56px tall, 16px radius, 6px inner padding, so inner items take 10px (16 − 6)
const GROUP =
  'pointer-events-auto h-14 flex items-center p-1.5 rounded-2xl bg-card border border-line shadow-[0_1px_2px_rgba(17,24,39,0.04),0_6px_20px_rgba(17,24,39,0.05)]'
// Language and theme controls sized to the group, without their own outline.
// On phones they fill the group's 44px inner height so they are easy to tap.
const TOOL = 'h-11 min-w-11 sm:h-10 sm:min-w-10 rounded-[10px] border-0'

// Width at which the full link row replaces the drawer (Tailwind xl)
const DESKTOP_QUERY = '(min-width: 1280px)'

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2.5 shrink-0 min-h-11 rounded-lg">
      <span className="relative w-9 h-9 shrink-0">
        <Image
          src="/images/logo/nsr-logo-dark.png"
          alt="NSR IT International"
          fill
          sizes="36px"
          className="object-contain dark:brightness-0 dark:invert"
          priority
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-semibold text-fg text-[17px]">
          {siteConfig?.shortName || siteConfig?.name || 'نسر العالمية'}
        </span>
        <span className="text-[11px] text-fg-3" dir="ltr">
          NSR IT International
        </span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const locale = useLocale()
  const isEn = locale === 'en'
  const t = useTranslations('Navbar')

  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const fullNavLinks = [
    { label: t('home'), href: '/' },
    { label: t('news'), href: '/news' },
    { label: t('services'), href: '/#services' },
    { label: t('projects'), href: '/#projects' },
    { label: t('about'), href: '/#about' },
    { label: t('contact'), href: '/#contact' },
    { label: t('partners'), href: '/partners' },
  ]

  const contactHref = heroContent?.ctaSecondary?.href || '/#contact'

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && !href.includes('#') && pathname.startsWith(href))

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }, [])

  // While the drawer is open: lock page scroll (Lenis included), close on Escape,
  // move focus inside, and close if the screen grows to the desktop layout
  useEffect(() => {
    if (!menuOpen) return
    const unlockScroll = lockPageScroll()
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onDesktop)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onDesktop)
    }
  }, [menuOpen, closeMenu])

  // Close the drawer whenever the route changes (back button, language switch);
  // done during render, as React recommends for state that follows a prop
  const [menuPath, setMenuPath] = useState(pathname)
  if (pathname !== menuPath) {
    setMenuPath(pathname)
    setMenuOpen(false)
  }

  // Drawer enters from the inline start: the right edge in Arabic, the left in English
  const offscreenX = isEn ? '-100%' : '100%'

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="container mx-auto px-3 sm:px-6 pt-3 flex items-center justify-between gap-3">
        {/* Group 1: identity + navigation */}
        <div className={`${GROUP} min-w-0 gap-1 ps-2 sm:ps-3`}>
          {/* Menu button (below xl) */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            className="xl:hidden w-11 h-11 sm:w-10 sm:h-10 flex items-center justify-center rounded-[10px] text-fg-2 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard shrink-0"
            aria-label={isEn ? 'Open menu' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            aria-controls="site-drawer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden />
          </button>

          <Brand />

          {/* Desktop links (xl and up) */}
          <nav aria-label={isEn ? 'Main' : 'التنقل الرئيسي'} className="hidden xl:flex items-center gap-0.5 ms-5 ps-5 border-s border-line">
            {fullNavLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`h-10 px-3.5 flex items-center rounded-[10px] text-[15px] transition-colors duration-150 ease-standard focus-visible:outline-offset-0 ${
                    active ? 'bg-accent/10 text-accent font-medium' : 'text-fg-2 hover:text-fg hover:bg-raised'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Group 2: tools */}
        <div className={`${GROUP} shrink-0 gap-1`}>
          <Link
            href="/admin/login"
            className="hidden xl:inline-flex h-10 items-center px-3 rounded-[10px] text-sm text-fg-3 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard"
          >
            {t('adminDashboard')}
          </Link>
          <LanguageSwitcher className={TOOL} />
          <span className="hidden sm:inline-flex">
            <ThemeToggle className={`${TOOL} w-10`} />
          </span>
          <Link href={contactHref} className="hidden sm:inline-flex ms-1 rounded-[10px]">
            <Button variant="primary" size="md" className="rounded-[10px]" tabIndex={-1}>
              {t('contact')}
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile and tablet drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="scrim"
              className="xl:hidden fixed inset-0 z-50 bg-black/40 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              onClick={closeMenu}
              aria-hidden
            />
            <motion.div
              key="drawer"
              id="site-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={isEn ? 'Menu' : 'القائمة'}
              data-lenis-prevent
              className="xl:hidden fixed inset-y-0 start-0 z-50 w-[min(320px,86vw)] bg-card border-e border-line flex flex-col overflow-y-auto overscroll-contain pointer-events-auto"
              initial={{ x: offscreenX }}
              animate={{ x: 0 }}
              exit={{ x: offscreenX }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {/* Drawer header: the site name first */}
              <div className="h-16 shrink-0 flex items-center justify-between gap-3 px-4 border-b border-line">
                <Brand onClick={() => setMenuOpen(false)} />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closeMenu}
                  className="w-11 h-11 -me-2 flex items-center justify-center rounded-lg text-fg-2 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard"
                  aria-label={isEn ? 'Close menu' : 'إغلاق القائمة'}
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden />
                </button>
              </div>

              {/* Links */}
              <nav aria-label={isEn ? 'Main' : 'التنقل الرئيسي'} className="p-2">
                <ul className="space-y-0.5">
                  {fullNavLinks.map((link) => {
                    const active = isActive(link.href)
                    return (
                      <li key={link.href + link.label}>
                        <Link
                          href={link.href}
                          aria-current={active ? 'page' : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={`h-12 px-3 flex items-center rounded-lg text-base transition-colors duration-150 ease-standard ${
                            active
                              ? 'bg-accent/10 text-accent font-medium'
                              : 'text-fg hover:bg-raised'
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              {/* Settings */}
              <div className="mx-4 py-3 border-y border-line flex items-center justify-between">
                <span className="text-sm text-fg-2">{isEn ? 'Settings' : 'الإعدادات'}</span>
                <div className="flex items-center gap-2">
                  <LanguageSwitcher className="h-11 min-w-12" />
                  <ThemeToggle className="w-11 h-11" />
                </div>
              </div>

              {/* Actions */}
              <div className="mt-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-2">
                <Link href={contactHref} onClick={() => setMenuOpen(false)} className="block rounded-lg">
                  <Button variant="primary" size="lg" className="w-full" tabIndex={-1}>
                    {t('contact')}
                  </Button>
                </Link>
                <Link
                  href="/admin/login"
                  onClick={() => setMenuOpen(false)}
                  className="h-11 flex items-center justify-center rounded-lg text-sm text-fg-3 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard"
                >
                  {t('adminLogin')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
