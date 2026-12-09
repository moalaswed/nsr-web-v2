import { Metadata } from 'next'
import { Link } from '@/i18n/routing'
import { ArrowLeft, CalendarDays, Clock, Eye, PenLine } from 'lucide-react'
import { notFound } from 'next/navigation'
import { NewsItem } from '@/lib/news-data'
import { getNewsBySlugAction, getPublishedNews, incrementNewsViewsAction } from '@/app/actions/news'
import { NewsGalleryViewer } from '@/components/ui/NewsGalleryViewer'
import { getReadingTime } from '@/lib/utils'

interface NewsDetailProps {
  params: Promise<{ locale: string; slug: string }>
}

// Dynamic SEO Metadata Generator for OpenGraph and Twitter cards
export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { locale, slug } = await params
  const isEn = locale === 'en'
  const article = await getNewsBySlugAction(slug)

  if (!article) {
    return {
      title: isEn ? 'Article Not Found | NSR IT' : 'الخبر غير موجود | نسر العالمية',
    }
  }

  const title = isEn && article.titleEn ? article.titleEn : article.title
  const summary = isEn && article.summaryEn ? article.summaryEn : article.summary
  const imageUrl = article.imageUrl || '/og-image.png'

  return {
    title: `${title} | ${isEn ? 'NSR International' : 'نسر العالمية'}`,
    description: summary,
    openGraph: {
      title,
      description: summary,
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: summary,
      images: [imageUrl],
    },
  }
}

// Helper to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null
  if (url.includes('youtube.com/embed/')) return url
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? `https://www.youtube.com/embed/${match[2]}` : null
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { locale, slug } = await params
  const isEn = locale === 'en'

  // Fetch article from Prisma / Server Action
  const article: NewsItem | null = await getNewsBySlugAction(slug)

  if (!article) {
    notFound()
  }

  // Increment views in DB
  const updatedViews = await incrementNewsViewsAction(article.slug || article.id)
  const currentViews = updatedViews !== null ? updatedViews : (article.views || 0) + 1

  const title = isEn && article.titleEn ? article.titleEn : article.title
  const category = isEn && article.categoryEn ? article.categoryEn : article.category
  const summary = isEn && article.summaryEn ? article.summaryEn : article.summary
  const content = isEn && article.contentEn ? article.contentEn : article.content
  const readTime = getReadingTime(content, isEn)
  const author = isEn && article.authorEn ? article.authorEn : article.author

  const youtubeEmbed = article?.videoUrl ? getYouTubeEmbedUrl(article.videoUrl) : null

  // Dynamic Related Articles from DB
  const allPublished = await getPublishedNews()
  const relatedArticles = allPublished
    .filter((a) => a.slug !== article.slug && a.id !== article.id)
    .slice(0, 3)

  return (
    <div className="container mx-auto px-6 pt-12 pb-24 space-y-10">
      {/* Back link */}
      <Link
        href="/news"
        className="tap-target inline-flex items-center gap-2 text-sm text-fg-2 hover:text-fg transition-colors duration-150 ease-standard"
      >
        <ArrowLeft className="w-4 h-4 rtl:-scale-x-100" strokeWidth={1.5} aria-hidden />
        {isEn ? 'Back to news' : 'العودة إلى الأخبار'}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Article */}
        <article className="lg:col-span-8 space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
              <span className="text-accent">{category}</span>
              <span className="inline-flex items-center gap-1.5 text-fg-3">
                <Clock className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden />
                {readTime}
              </span>
            </div>

            <h1 className="text-[2rem] sm:text-[2.5rem] font-semibold text-fg leading-[1.35] text-balance">{title}</h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-fg-3 pb-6 border-b border-line">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" strokeWidth={1.5} aria-hidden />
                <span className="tabular-nums">{article.date}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PenLine className="w-4 h-4" strokeWidth={1.5} aria-hidden />
                {author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Eye className="w-4 h-4" strokeWidth={1.5} aria-hidden />
                <span className="tabular-nums">{currentViews}</span> {isEn ? 'views' : 'مشاهدة'}
              </span>
            </div>
          </header>

          {/* Gallery & featured image */}
          <NewsGalleryViewer coverImage={article.imageUrl} images={article.images} title={title} />

          {/* Video */}
          {article.videoUrl && (
            <section className="space-y-4">
              <h2 className="text-lg font-semibold text-fg">{isEn ? 'Video report' : 'التقرير المصوّر'}</h2>
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-line bg-black">
                {youtubeEmbed ? (
                  <iframe
                    src={youtubeEmbed}
                    title={title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video controls className="w-full h-full object-cover">
                    <source src={article.videoUrl} type="video/mp4" />
                    {isEn ? 'Your browser does not support video playback.' : 'متصفحك لا يدعم تشغيل هذا الفيديو.'}
                  </video>
                )}
              </div>
            </section>
          )}
          {/* Summary */}
          {summary && (
            <div className="ps-5 border-s-2 border-accent space-y-1">
              <span className="block text-sm text-fg-3">{isEn ? 'Summary' : 'ملخص الخبر'}</span>
              <p className="text-fg text-lg leading-relaxed">{summary}</p>
            </div>
          )}

          {/* Full text */}
          <div className="max-w-none space-y-6 text-fg-2 text-[17px] leading-[1.9]">
            {content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          {relatedArticles.length > 0 && (
            <div className="lg:sticky lg:top-28 bg-card border border-line rounded-2xl p-6">
              <h2 className="nsr-mark mb-4">{isEn ? 'More news' : 'أخبار أخرى'}</h2>
              <ul className="divide-y divide-line">
                {relatedArticles.map((rel) => {
                  const relTitle = isEn && rel.titleEn ? rel.titleEn : rel.title
                  return (
                    <li key={rel.id}>
                      <Link href={`/news/${rel.slug}`} className="block py-4 space-y-1 group">
                        <span className="block text-xs text-fg-3 tabular-nums">{rel.date}</span>
                        <span className="block text-[15px] font-medium text-fg leading-snug line-clamp-2 group-hover:text-accent transition-colors duration-150 ease-standard">
                          {relTitle}
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
