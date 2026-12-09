'use client'

import { useState, useEffect } from 'react'
import { Link } from '@/i18n/routing'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowRight, Clock, Eye, Newspaper, Play, Search } from 'lucide-react'
import { NewsItem } from '@/lib/news-data'
import { getPublishedNews } from '@/app/actions/news'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { PageHeader, FilterChips } from '@/components/ui/PageHeader'
import { getMediaUrl, getReadingTime } from '@/lib/utils'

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
    <div className="space-y-12 pb-24">
      <PageHeader
        label={isEn ? 'Media center' : 'المركز الإعلامي'}
        title={isEn ? 'NSR International news' : 'أخبار نسر العالمية'}
        description={tNews('subtitle')}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <FilterChips
            options={categories.map((c) => ({ key: c, label: c }))}
            active={activeCategory}
            onChange={setActiveCategory}
          />
          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-fg-3 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              strokeWidth={1.5}
              aria-hidden
            />
            <Input
              type="search"
              aria-label={isEn ? 'Search news' : 'بحث في الأخبار'}
              placeholder={isEn ? 'Search news' : 'بحث في الأخبار'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-9"
            />
          </div>
        </div>
      </PageHeader>

      <section className="container mx-auto px-6">
        {filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((article) => {
              const articleCategory = isEn && article.categoryEn ? article.categoryEn : article.category
              const articleTitle = isEn && article.titleEn ? article.titleEn : article.title
              const articleSummary = isEn && article.summaryEn ? article.summaryEn : article.summary
              const articleReadTime = getReadingTime(isEn && article.contentEn ? article.contentEn : article.content, isEn)
              const hasImageFailed = failedImages[article.id]

              return (
                <article
                  key={article.id}
                  className="bg-card border border-line rounded-2xl p-2 flex flex-col transition-[border-color] duration-150 ease-standard hover:border-line-strong"
                >
                  {/* Cover */}
                  <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-raised relative">
                    {article.imageUrl && !hasImageFailed ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={getMediaUrl(article.imageUrl)}
                        alt={articleTitle}
                        onError={() => handleImageError(article.id)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-fg-3">
                        <Newspaper className="w-6 h-6" strokeWidth={1.5} aria-hidden />
                      </div>
                    )}

                    {article.videoUrl && (
                      <span className="absolute top-3 start-3 bg-black/70 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1.5">
                        <Play className="w-3 h-3" strokeWidth={1.5} aria-hidden />
                        {isEn ? 'Video' : 'فيديو'}
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-3 text-[13px] text-fg-3 mb-3">
                      <span className="text-accent">{articleCategory}</span>
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums">{article.date}</span>
                        {article.views !== undefined && (
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Eye className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden />
                            {article.views}
                          </span>
                        )}
                      </div>
                    </div>

                    <h2 className="text-lg font-semibold text-fg leading-snug mb-2">
                      <Link href={`/news/${article.slug}`} className="hover:text-accent transition-colors duration-150 ease-standard">
                        {articleTitle}
                      </Link>
                    </h2>

                    <p className="text-fg-2 text-sm leading-relaxed line-clamp-3 flex-1">{articleSummary}</p>

                    <div className="pt-4 mt-4 border-t border-line flex items-center justify-between text-[13px]">
                      <span className="inline-flex items-center gap-1.5 text-fg-3">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden />
                        {articleReadTime}
                      </span>
                      <Link
                        href={`/news/${article.slug}`}
                        className="tap-target inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80 transition-opacity duration-150 ease-standard"
                      >
                        {tNews('readMore')}
                        <ArrowRight className="w-4 h-4 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="border border-dashed border-line-strong rounded-2xl p-12 text-center max-w-xl mx-auto">
            <p className="text-base text-fg-2">
              {isEn ? 'No news matches your search' : 'لا توجد أخبار تطابق البحث'}
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setActiveCategory(isEn ? 'All' : 'الكل')
                setSearchQuery('')
              }}
              className="mt-4"
            >
              {isEn ? 'Show all news' : 'عرض كل الأخبار'}
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
