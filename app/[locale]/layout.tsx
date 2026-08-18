import type { Metadata } from 'next'
import { Cairo, Inter } from 'next/font/google'
import '../globals.css'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'شركة نسر العالمية لتقنية المعلومات | NSR IT International',
  description: 'شريكك التقني الاستراتيجي لبناء البرمجيات المتكاملة، البنية التحتية وحلول الأمن السيبراني.',
  icons: {
    icon: [
      { url: '/images/logo/nsr-logo-dark.png' },
      { url: '/icon.png', type: 'image/png' },
    ],
    shortcut: '/images/logo/nsr-logo-dark.png',
    apple: '/images/logo/nsr-logo-dark.png',
  },
}

export default async function RootLayout({ 
  children,
  params
}: { 
  children: React.ReactNode
  params: Promise<{locale: string}> | {locale: string}
}) {
  // Await the params properly for Next.js 15+ (if using Turbopack Next 15+ convention)
  const resolvedParams = await params;
  const locale = resolvedParams.locale;

  // Validate locale
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
 
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  const isRtl = locale === 'ar';
  const fontVariable = isRtl ? cairo.variable : inter.variable;
  const fontClass = isRtl ? cairo.className : inter.className;

  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} className={`${fontVariable}`} suppressHydrationWarning>
      <body className={`${fontClass} bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased selection:bg-brand-sky selection:text-white min-h-screen flex flex-col transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextIntlClientProvider messages={messages}>
            <SmoothScrollProvider>
              {children}
            </SmoothScrollProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
