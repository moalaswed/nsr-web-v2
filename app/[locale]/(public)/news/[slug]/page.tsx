import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NewsItem } from '@/lib/news-data'
import { getNewsBySlugAction, getPublishedNews, incrementNewsViewsAction } from '@/app/actions/news'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { NewsGalleryViewer } from '@/components/ui/NewsGalleryViewer'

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
  const readTime = isEn && article.readTimeEn ? article.readTimeEn : article.readTime
  const author = isEn && article.authorEn ? article.authorEn : article.author

  const youtubeEmbed = article?.videoUrl ? getYouTubeEmbedUrl(article.videoUrl) : null

  // Dynamic Related Articles from DB
  const allPublished = await getPublishedNews()
  const relatedArticles = allPublished
    .filter((a) => a.slug !== article.slug && a.id !== article.id)
    .slice(0, 3)

  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl space-y-12">
      {/* Back button */}
      <div>
        <Link href="/news">
          <Button variant="ghost" size="sm" className="gap-2 text-xs text-slate-600 dark:text-slate-300 hover:text-brand-blue">
            <span className="ltr:rotate-180">→</span>
            <span>{isEn ? 'Back to News Center' : 'العودة لمركز الأخبار'}</span>
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Article Body */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header metadata */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-brand-sky/10 text-brand-sky font-bold text-xs">
                {category}
              </span>
              <span className="text-xs text-slate-400">⏱️ {readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              {title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-500 pt-2 border-b border-slate-200 dark:border-slate-800 pb-4">
              <span>📅 {article.date}</span>
              <span>✍️ {author}</span>
              <span>👁️ {currentViews} {isEn ? 'views' : 'مشاهدة'}</span>
            </div>
          </div>

          {/* Gallery & Featured Image Section */}
          <NewsGalleryViewer coverImage={article.imageUrl} images={article.images} title={title} />

          {/* Video Player Section */}
          {article.videoUrl && (
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-r-4 rtl:border-r-4 ltr:border-l-4 border-brand-sky px-3">
                <span>📹</span>
                <span>{isEn ? 'Press Video Report' : 'فيديو التقرير الإعلامي'}</span>
              </h3>

              <div className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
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
            </div>
          )}

          {/* Summary Box */}
          {summary && (
            <div className="p-6 rounded-2xl bg-brand-blue/5 dark:bg-brand-blue/10 border border-brand-blue/20 text-slate-800 dark:text-slate-200 text-sm font-semibold leading-relaxed">
              <span className="text-brand-blue dark:text-brand-cyan font-bold block mb-1">
                💡 {isEn ? 'Executive Summary:' : 'ملخص الخبر:'}
              </span>
              {summary}
            </div>
          )}

          {/* Full Text Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-700 dark:text-slate-200 leading-relaxed text-base">
            {content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            {/* Blockquote styling matching design system */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border-r-4 rtl:border-r-4 ltr:border-l-4 border-brand-blue space-y-2 my-8">
              <p className="font-bold text-slate-900 dark:text-white text-lg italic">
                {isEn
                  ? '"Our core objective is investing in the digital future and providing a 100% secure, resilient cloud ecosystem."'
                  : '"هدفنا الأساسي هو الاستثمار في المستقبل الرقمي وتوفير بيئة سحابية آمنة وموثوقة بنسبة 100%."'}
              </p>
              <span className="text-xs text-brand-sky font-bold block">
                — {isEn ? 'NSR IT International' : 'شركة نسر العالمية لتقنية المعلومات'}
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Related Articles Widget */}
          {relatedArticles.length > 0 && (
            <Card variant="glass" className="space-y-4">
              <h3 className="font-bold text-slate-900 dark:text-white text-sm border-r-2 rtl:border-r-2 ltr:border-l-2 border-brand-sky px-2">
                {isEn ? 'Related News' : 'أخبار أخرى ذات صلة'}
              </h3>
              <div className="space-y-4 text-xs">
                {relatedArticles.map((rel, idx) => {
                  const relTitle = isEn && rel.titleEn ? rel.titleEn : rel.title
                  return (
                    <div key={rel.id} className={idx > 0 ? 'border-t border-slate-100 dark:border-slate-800 pt-3' : ''}>
                      <Link href={`/news/${rel.slug}`} className="block space-y-1 hover:text-brand-blue transition-colors">
                        <span className="text-slate-400 text-[10px]">{rel.date}</span>
                        <p className="font-bold text-slate-800 dark:text-slate-200 line-clamp-2">{relTitle}</p>
                      </Link>
                    </div>
                  )
                })}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
