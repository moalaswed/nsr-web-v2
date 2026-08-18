'use client'

import { useTransition, useEffect, useState } from 'react'
import { useRouter, usePathname } from '@/i18n/routing'
import { useLocale } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams } from 'next/navigation'
import { Globe } from 'lucide-react'

export function LanguageSwitcher() {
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
    return (
      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shrink-0" />
    )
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
    <motion.button
      type="button"
      onClick={toggleLanguage}
      disabled={isPending}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      aria-label={isAr ? 'Switch to English language' : 'التحويل إلى اللغة العربية'}
      title={isAr ? 'English' : 'العربية'}
      className="relative flex items-center justify-center w-8 h-8 rounded-full glass-card bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-brand-blue dark:hover:text-brand-cyan hover:border-brand-sky/50 transition-all shadow-sm cursor-pointer shrink-0"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isAr ? (
          <motion.div
            key="to-en"
            initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex items-center justify-center relative"
          >
            <Globe className="w-4 h-4 text-brand-blue dark:text-brand-cyan" />
            <span className="absolute -top-1.5 -right-1.5 text-[7.5px] font-black leading-none bg-brand-blue text-white dark:bg-brand-sky dark:text-slate-950 px-1 py-0.5 rounded-full shadow-xs">
              EN
            </span>
          </motion.div>
        ) : (
          <motion.div
            key="to-ar"
            initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex items-center justify-center relative"
          >
            <Globe className="w-4 h-4 text-brand-blue dark:text-brand-cyan" />
            <span className="absolute -top-1.5 -right-1.5 text-[7.5px] font-black leading-none bg-brand-blue text-white dark:bg-brand-sky dark:text-slate-950 px-1 py-0.5 rounded-full font-cairo shadow-xs">
              AR
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
