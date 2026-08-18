'use client'

import Image from 'next/image'
import { Link } from '@/i18n/routing'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'
import { contactContent } from '@/lib/content'

export function Footer() {
  const tNav = useTranslations('Navbar')
  const tFooter = useTranslations('Footer')
  const tServices = useTranslations('Services')

  const quickLinks = [
    { label: tNav('services'), href: '/#services' },
    { label: tNav('projects'), href: '/#projects' },
    { label: tNav('about'), href: '/#about' },
    { label: tNav('partners'), href: '/partners' },
    { label: tNav('contact'), href: '/#contact' },
  ]

  const legalLinks = [
    { label: 'سياسة الخصوصية', href: '/privacy' },
    { label: 'الشروط والأحكام', href: '/terms' },
  ]

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 shrink-0">
              <Image
                src="/images/logo/nsr-logo-dark.png"
                alt="NSR IT International Logo"
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <span className="font-extrabold text-white text-xl">NSR IT</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            {tFooter('tagline')}
          </p>
          {contactContent?.infoPanel && (
            <div className="space-y-1.5 pt-2 text-xs text-slate-400">
              {contactContent.infoPanel.phones?.[0] && (
                <div className="flex items-center gap-2">
                  <span className="text-brand-cyan">📞</span>
                  <a href={`tel:${contactContent.infoPanel.phones[0]}`} dir="ltr" className="hover:text-white transition-colors">
                    {contactContent.infoPanel.phones[0]}
                  </a>
                </div>
              )}
              {contactContent.infoPanel.emails?.[0] && (
                <div className="flex items-center gap-2">
                  <span className="text-brand-sky">📧</span>
                  <a href={`mailto:${contactContent.infoPanel.emails[0]}`} className="hover:text-white transition-colors">
                    {contactContent.infoPanel.emails[0]}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 border-r-2 rtl:border-r-2 ltr:border-l-2 border-brand-sky px-3">{tFooter('quickLinksTitle')}</h3>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className="hover:text-brand-sky transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services List */}
        <div>
          <h3 className="text-white font-bold text-base mb-4 border-r-2 rtl:border-r-2 ltr:border-l-2 border-brand-blue px-3">{tNav('services')}</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="hover:text-brand-sky transition-colors cursor-pointer">
              <Link href="/#services">{tServices('items.0.title')}</Link>
            </li>
            <li className="hover:text-brand-sky transition-colors cursor-pointer">
              <Link href="/#services">{tServices('items.1.title')}</Link>
            </li>
            <li className="hover:text-brand-sky transition-colors cursor-pointer">
              <Link href="/#services">{tServices('items.2.title')}</Link>
            </li>
            <li className="hover:text-brand-sky transition-colors cursor-pointer">
              <Link href="/#services">{tServices('items.3.title')}</Link>
            </li>
            <li className="hover:text-brand-sky transition-colors cursor-pointer">
              <Link href="/#services">{tServices('items.4.title')}</Link>
            </li>
          </ul>
        </div>

        {/* Feedback / Newsletter Form */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-base border-r-2 rtl:border-r-2 ltr:border-l-2 border-brand-cyan px-3">
            {tFooter('contactInfoTitle')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            info@nsr-it.com
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
            <InputDark placeholder="example@email.com" type="email" />
            <Button variant="sky" size="sm" className="w-full rounded-xl">
              {tNav('contact')}
            </Button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-6 pt-6 border-t border-slate-900 text-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <p>{tFooter('rights')}</p>
        <div className="flex gap-6">
          <Link href="/terms" className="hover:text-slate-300 transition-colors">
            {tFooter('terms')}
          </Link>
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">
            {tFooter('privacy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}

