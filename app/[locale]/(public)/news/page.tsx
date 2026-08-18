'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { INITIAL_NEWS, NewsItem } from '@/lib/news-data'
import { getPublishedNews } from '@/app/actions/news'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function PublicNewsPage() {
  const locale = useLocale()
  const isEn = locale === 'en'
  const tNews = useTranslations('News')

  const categories = isEn
    ? ['All', 'Cloud Systems', 'Cybersecurity', 'Partnerships', 'Achievements']
    : ['الكل', 'أنظمة سحابية', 'أمن سيبراني', 'شراكات', 'إنجازات']

  const [articles, setArticles] = useState<NewsItem[]>([])
  const [activeCategory, setActiveCategory] = useState(isEn ? 'All' : 'الكل')
  const [searchQuery, setSearchQuery] = useState('')
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  // Fetch dynamic published news from DB on mount
  useEffect(() => {
    async function loadPublishedNews() {
      try {
        const liveArticles = await getPublishedNews()
        setArticles(liveArticles || [])
      } catch (error) {
        console.warn('Failed to load published news from DB:', error)
      }
    }
    loadPublishedNews()
  }, [])

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }))
  }

  const filteredNews = articles.filter((article) => {
    const category = isEn && article.categoryEn ? article.categoryEn : article.category
    const title = isEn && article.titleEn ? article.titleEn : article.title
    const summary = isEn && article.summaryEn ? article.summaryEn : article.summary

    const matchesCategory =
      activeCategory === 'الكل' || activeCategory === 'All' || category === activeCategory
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-16 pb-20">
      {/* HERO SECTION WITH TITLE AND AMBIENT GLOW */}
      <section className="relative py-20 bg-slate-900 text-white grid-bg overflow-hidden border-b border-slate-800">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-brand-sky/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-sky/30 text-xs font-bold text-brand-cyan shadow-sm">
            <span>📰 {isEn ? 'Official Press & Media Center' : 'المركز الإعلامي الرسمي'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
            {isEn ? (
              <>
                News & Press <span className="gradient-text">NSR International</span>
              </>
            ) : (
              <>
                أخبار ومستجدات <span className="gradient-text">نسر العالمية</span>
              </>
            )}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {tNews('subtitle')}
          </p>

          {/* SEARCH & FILTER BAR INSIDE HERO */}
          <div className="pt-6 max-w-3xl mx-auto">
            <div className="glass-card-dark p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeCategory === cat
                        ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                        : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="w-full md:w-72">
                <Input
                  placeholder={isEn ? 'Search news...' : 'ابحث في الأخبار...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-950/70 text-white placeholder-slate-500 border-slate-800 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS CARDS GRID */}
      <section className="container mx-auto px-6">
        {filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article) => {
              const articleCategory = isEn && article.categoryEn ? article.categoryEn : article.category
              const articleTitle = isEn && article.titleEn ? article.titleEn : article.title
              const articleSummary = isEn && article.summaryEn ? article.summaryEn : article.summary
              const articleReadTime = isEn && article.readTimeEn ? article.readTimeEn : article.readTime
              const hasImageFailed = failedImages[article.id]

              return (
                <Card key={article.id} variant="glass" interactive={true} className="flex flex-col justify-between group">
                  <div className="space-y-4">
                    {/* Article Media Preview Header */}
                    <div className="w-full h-48 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 relative">
                      {article.imageUrl && !hasImageFailed ? (
                        <img
                          src={article.imageUrl}
                          alt={articleTitle}
                          onError={() => handleImageError(article.id)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-tr from-slate-900 via-brand-blue/20 to-slate-900 text-brand-sky p-4">
                          <span className="text-4xl mb-1">📰</span>
                          <span className="text-[11px] font-bold text-slate-400">نسر العالمية - المركز الإعلامي</span>
                        </div>
                      )}

                      {article.videoUrl && (
                        <div className="absolute top-3 right-3 bg-slate-950/80 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md flex items-center gap-1">
                          <span>▶️</span>
                          <span>{isEn ? 'Video' : 'فيديو'}</span>
                        </div>
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                      <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-sky font-bold">
                        {articleCategory}
                      </span>
                      <div className="flex items-center gap-3">
                        <span>{article.date}</span>
                        {article.views !== undefined && (
                          <span className="flex items-center gap-1 text-slate-400">
                            👁️ {article.views}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-brand-blue dark:hover:text-brand-cyan transition-colors">
                      <Link href={`/news/${article.slug}`}>{articleTitle}</Link>
                    </h2>

                    {/* Excerpt */}
                    <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed line-clamp-3">{articleSummary}</p>
                  </div>

                  {/* Footer link */}
                  <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">⏱️ {articleReadTime}</span>
                    <Link
                      href={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue dark:text-brand-cyan group-hover:text-brand-sky transition-colors"
                    >
                      <span>{tNews('readMore')}</span>
                      <span className="ltr:rotate-180">←</span>
                    </Link>
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <div className="glass-card p-12 text-center text-slate-500 rounded-2xl max-w-xl mx-auto">
            <p className="text-base font-bold">
              {isEn ? 'No news matching your search filter.' : 'لم نجد أي أخبار مطابقة لخيارات التصفية الحالية.'}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setActiveCategory(isEn ? 'All' : 'الكل')
                setSearchQuery('')
              }}
              className="mt-4 text-brand-blue dark:text-brand-cyan"
            >
              {isEn ? 'View All News' : 'عرض كافة الأخبار'}
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
