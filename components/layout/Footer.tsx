'use client'

import Image from 'next/image'
import { Link } from '@/i18n/routing'
import { useTranslations } from 'next-intl'
import { Phone, Mail } from 'lucide-react'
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

  const serviceLinks = [0, 1, 2, 3, 4].map((i) => tServices(`items.${i}.title`))

  // Links are stacked about 32px apart, so their tap area grows by 6px each way
  const linkClass = 'tap-target [--tap-y:6px] text-white/60 hover:text-white transition-colors duration-150 ease-standard'

  return (
    <footer className="bg-band text-white/60 pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9 shrink-0">
              <Image
                src="/images/logo/nsr-logo-dark.png"
                alt="NSR IT International"
                fill
                sizes="36px"
                className="object-contain brightness-0 invert"
              />
            </div>
            <span className="font-semibold text-white text-lg" dir="ltr">NSR IT</span>
          </div>
          <p className="text-sm leading-relaxed">{tFooter('tagline')}</p>
          {contactContent?.infoPanel && (
            <ul className="space-y-2 pt-2 text-sm">
              {contactContent.infoPanel.phones?.[0] && (
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-white/40" strokeWidth={1.5} aria-hidden />
                  <a href={`tel:${contactContent.infoPanel.phones[0]}`} dir="ltr" className={linkClass}>
                    {contactContent.infoPanel.phones[0]}
                  </a>
                </li>
              )}
              {contactContent.infoPanel.emails?.[0] && (
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-white/40" strokeWidth={1.5} aria-hidden />
                  <a href={`mailto:${contactContent.infoPanel.emails[0]}`} dir="ltr" className={linkClass}>
                    {contactContent.infoPanel.emails[0]}
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-white font-medium text-[15px] mb-4">{tFooter('quickLinksTitle')}</h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-medium text-[15px] mb-4">{tNav('services')}</h3>
          <ul className="space-y-3 text-sm">
            {serviceLinks.map((label) => (
              <li key={label}>
                <Link href="/#services" className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <h3 className="text-white font-medium text-[15px]">{tFooter('contactInfoTitle')}</h3>
          <p className="text-sm">
            <bdi>info@nsr-it.com</bdi>
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
            <InputDark placeholder="example@email.com" type="email" dir="ltr" className="text-end" />
            <Button variant="sky" size="md" className="w-full">
              {tNav('contact')}
            </Button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container mx-auto px-6 pt-6 border-t border-white/[0.08] text-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <p>{tFooter('rights')}</p>
        <div className="flex gap-6">
          <Link href="/terms" className={`${linkClass} [--tap-y:12px]`}>
            {tFooter('terms')}
          </Link>
          <Link href="/privacy" className={`${linkClass} [--tap-y:12px]`}>
            {tFooter('privacy')}
          </Link>
        </div>
      </div>
    </footer>
  )
}
