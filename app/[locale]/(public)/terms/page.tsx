'use client'

import Link from 'next/link'
import { termsContent } from '@/lib/content'

export default function TermsAndConditionsPage() {
  return (
    <div className="space-y-16 pb-20 pt-12">
      {/* HERO HEADER */}
      <section className="relative py-16 bg-slate-900 text-white grid-bg overflow-hidden border-b border-slate-800">
        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs text-slate-400 font-semibold">
            <Link href="/" className="hover:text-white transition-colors">
              {termsContent?.hero?.breadcrumbHome || 'الرئيسية'}
            </Link>
            <span>/</span>
            <span className="text-brand-cyan">{termsContent?.hero?.breadcrumbCurrent || 'الشروط والأحكام'}</span>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-sky/30 text-xs font-bold text-brand-cyan shadow-sm">
            <span>📜 {termsContent?.hero?.badgeText || 'الاتفاقية والالتزامات الشروطية'}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tight">
            {termsContent?.hero?.titlePrefix || 'الشروط والأحكام لاستخدام منصة'}{' '}
            <span className="gradient-text">{termsContent?.hero?.titleHighlight || 'نسر العالمية'}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {termsContent?.hero?.description}
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-slate-400 font-medium">
            <span>📅 {termsContent?.hero?.lastUpdated || 'آخر تحديث: 2026'}</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">✓ {termsContent?.hero?.statusText || 'تتطلب الموافقة'}</span>
          </div>
        </div>
      </section>

      {/* CONTENT CONTAINER */}
      <section className="container mx-auto px-6 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Table of Contents Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="glass-card p-6 rounded-2xl sticky top-28 space-y-4">
              <h3 className="font-bold text-slate-900 text-base border-r-2 border-brand-sky pr-3">
                {termsContent?.tocTitle || 'فهرس الشروط'}
              </h3>
              <nav className="space-y-2 text-xs">
                {(termsContent?.sections ?? []).map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block p-2 rounded-lg text-slate-600 hover:text-brand-blue hover:bg-slate-100 transition-colors font-medium"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Sections Main Body */}
          <main className="lg:col-span-8 space-y-12">
            {(termsContent?.sections ?? []).map((section, idx) => (
              <article key={section.id || idx} id={section.id} className="scroll-mt-28 space-y-4 bg-white p-8 rounded-2xl shadow-sm border border-slate-200/80">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-3 border-b border-slate-100 pb-3">
                  <span className="w-7 h-7 rounded-lg bg-brand-sky/10 text-brand-sky flex items-center justify-center text-xs font-bold">
                    {idx + 1}
                  </span>
                  <span>{section.heading}</span>
                </h2>

                {section.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx} className="text-slate-600 text-sm leading-relaxed">
                    {p}
                  </p>
                ))}

                {section.listItems && section.listItems.length > 0 && (
                  <ul className="space-y-2 pt-2">
                    {section.listItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-3 text-slate-600 text-sm">
                        <span className="text-brand-blue font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.subsections?.map((sub, subIdx) => (
                  <div key={subIdx} className="pt-4 space-y-2">
                    <h3 className="font-bold text-slate-800 text-sm">{sub.heading}</h3>
                    {sub.content?.map((c, cIdx) => (
                      <p key={cIdx} className="text-slate-600 text-xs leading-relaxed">
                        {c}
                      </p>
                    ))}
                  </div>
                ))}
              </article>
            ))}
          </main>
        </div>
      </section>
    </div>
  )
}
