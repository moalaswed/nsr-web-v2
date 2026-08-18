'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'

interface ComingSoonPlaceholderProps {
  title: string
  description: string
  badge?: string
  icon?: string
  backHref?: string
}

export function ComingSoonPlaceholder({
  title,
  description,
  badge = '🚀 قريباً في التحديث القادم | Version 2.1',
  icon = '✨',
  backHref = '/admin/dashboard',
}: ComingSoonPlaceholderProps) {
  return (
    <div className="relative min-h-[70vh] flex items-center justify-center p-4 sm:p-8 overflow-hidden">
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-brand-sky/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="relative z-10 w-full max-w-2xl glass-card-dark bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl text-center space-y-6">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-sky/30 text-xs font-bold text-brand-cyan shadow-sm">
          <span>{badge}</span>
        </div>

        {/* Icon Container with Pulse */}
        <div className="mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-700/80 flex items-center justify-center text-4xl shadow-xl relative group">
          <div className="absolute inset-0 rounded-3xl bg-brand-sky/20 blur-xl group-hover:bg-brand-blue/30 transition-all pointer-events-none" />
          <span className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">
            {icon}
          </span>
        </div>

        {/* Title & Description */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            {title}
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            {description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href={backHref}>
            <Button variant="sky" size="md" className="rounded-xl text-xs gap-2 glow-hover w-full sm:w-auto">
              <span>←</span>
              <span>العودة للوحة التحكم الرئيسية</span>
            </Button>
          </Link>
          <Link href="/dashboard/news">
            <Button variant="secondary" size="md" className="rounded-xl text-xs text-white border-slate-700 hover:bg-slate-800 w-full sm:w-auto">
              <span>📰</span>
              <span>المركز الإعلامي والأخبار</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
