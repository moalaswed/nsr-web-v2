'use client'

import { useTransition, useEffect, useState } from 'react'
import { useRouter, usePathname } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import { useParams } from 'next/navigation'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const params = useParams()
  const [isPending, startTransition] = useTransition()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className={cn('w-12 h-8 rounded-lg border border-line shrink-0', className)} />
  }

  const isAr = locale === 'ar'
  const targetLocale = isAr ? 'en' : 'ar'

  const toggleLanguage = () => {
    if (isPending) return
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript struggles with dynamic params in next-intl
        { pathname, params },
        { locale: targetLocale }
      )
    })
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      disabled={isPending}
      aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
      lang={isAr ? 'en' : 'ar'}
      className={cn('h-8 min-w-12 px-2.5 rounded-lg border border-line text-xs font-medium text-fg-2 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard cursor-pointer shrink-0 disabled:opacity-60', className)}
    >
      {isAr ? 'EN' : 'عربي'}
    </button>
  )
}
