'use client'

import { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { NewsItem } from '@/lib/news-data'
import {
  getNewsListAction,
  createNewsAction,
  updateNewsAction,
  deleteNewsAction,
} from '@/app/actions/news'
import { NewsForm } from '@/components/admin/NewsForm'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'

export default function AdminNewsDashboardPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [articles, setArticles] = useState<NewsItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingArticle, setEditingArticle] = useState<NewsItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')

  // Load from DB
  const loadNews = async () => {
    setLoading(true)
    try {
      const data = await getNewsListAction()
      setArticles(data || [])
    } catch (err) {
      console.error('Failed to load news:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadNews()
  }, [])

  // Handlers
  const handleCreateNew = () => {
    setEditingArticle(null)
    setIsFormOpen(true)
  }

  const handleEdit = (article: NewsItem) => {
    setEditingArticle(article)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    setAlertMessage('')
    if (confirm('هل أنت تأكد من رغبتك في حذف هذا الخبر من قاعدة البيانات؟')) {
      const res = await deleteNewsAction(id)
      if (res.success) {
        setArticles((prev) => prev.filter((a) => a.id !== id))
        startTransition(() => {
          router.refresh()
        })
      } else {
        setAlertMessage(res.error || 'فشل في حذف الخبر')
      }
    }
  }

  const handleSaveArticle = async (articleData: Partial<NewsItem>) => {
    setAlertMessage('')
    if (editingArticle) {
      // Update existing
      const res = await updateNewsAction(editingArticle.id, articleData)
      if (res.success) {
        await loadNews()
        startTransition(() => {
          router.refresh()
        })
        setIsFormOpen(false)
        setEditingArticle(null)
      } else {
        setAlertMessage(res.error || 'فشل في تعديل الخبر')
      }
    } else {
      // Create new
      const res = await createNewsAction(articleData)
      if (res.success) {
        await loadNews()
        startTransition(() => {
          router.refresh()
        })
        setIsFormOpen(false)
        setEditingArticle(null)
      } else {
        setAlertMessage(res.error || 'فشل في إنشاء الخبر')
      }
    }
  }

  // Filter articles
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'الكل' || article.category === selectedCategory
    const matchesSearch =
      article.title.includes(searchQuery) ||
      article.summary.includes(searchQuery) ||
      article.author.includes(searchQuery)
    return matchesCategory && matchesSearch
  })

  // Metrics
  const totalCount = articles.length
  const publishedCount = articles.filter((a) => a.isPublished).length
  const draftCount = articles.filter((a) => !a.isPublished).length
  const totalViews = articles.reduce((acc, curr) => acc + (curr.views || 0), 0)

  return (
    <div className="space-y-8 p-2 sm:p-4">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 text-brand-sky text-xs font-bold mb-2">
            <span>📰 المركز الإعلامي الرسمي</span>
          </div>
          <h1 className="text-2xl font-black">إدارة المركز الإعلامي والأخبار</h1>
          <p className="text-xs text-slate-400 mt-1">
            إضافة وتعديل وحذف التحديثات والبيانات الصحفية والمقالات الإخبارية.
          </p>
        </div>

        <Button onClick={handleCreateNew} variant="sky" size="md" className="glow-hover rounded-xl text-xs gap-2">
          <span>+</span>
          <span>إضافة خبر جديد</span>
        </Button>
      </div>

      {/* Alert Notice */}
      {alertMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-between">
          <span>⚠️ {alertMessage}</span>
          <button onClick={() => setAlertMessage('')} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'إجمالي المقالات والأخبار', value: `${totalCount} مقال`, icon: '📄', border: 'border-r-4 border-brand-blue' },
          { label: 'الأخبار المنشورة', value: `${publishedCount} خبر`, icon: '✅', border: 'border-r-4 border-emerald-500' },
          { label: 'المسودات المؤجلة', value: `${draftCount} مسودة`, icon: '⏳', border: 'border-r-4 border-amber-500' },
          { label: 'مجموع المشاهدات', value: `${totalViews.toLocaleString()} مشاهدة`, icon: '👁️', border: 'border-r-4 border-brand-cyan' },
        ].map((metric, i) => (
          <div
            key={i}
            className={`glass-card-dark bg-slate-900/90 border border-slate-800 p-5 rounded-2xl ${metric.border} flex items-center justify-between`}
          >
            <div>
              <span className="text-xs text-slate-400 block font-semibold">{metric.label}</span>
              <span className="text-2xl font-black text-white mt-1 block">{metric.value}</span>
            </div>
            <span className="text-2xl">{metric.icon}</span>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-card-dark bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {['الكل', 'أنظمة سحابية', 'أمن سيبراني', 'شراكات', 'إنجازات'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="w-full md:w-72">
          <InputDark
            placeholder="بحث بالاسم أو الكاتب..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-xs"
          />
        </div>
      </div>

      {/* News Table */}
      <div className="glass-card-dark bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
              <tr>
                <th className="p-4">عنوان الخبر</th>
                <th className="p-4">التصنيف</th>
                <th className="p-4">الكاتب</th>
                <th className="p-4">التاريخ</th>
                <th className="p-4">الحالة</th>
                <th className="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading || isPending ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    جاري تحميل وتحديث الأخبار من قاعدة البيانات...
                  </td>
                </tr>
              ) : filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white max-w-sm truncate">{article.title}</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5" dir="ltr">
                        /news/{article.slug}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md bg-brand-sky/10 text-brand-sky font-bold text-[11px]">
                        {article.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">{article.author}</td>
                    <td className="p-4 text-slate-400">{article.date}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          article.isPublished
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {article.isPublished ? '✓ منشور' : '⏳ مسودة'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/news/${article.slug}`} target="_blank">
                          <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-brand-sky rounded-lg text-[11px] font-bold transition-colors cursor-pointer">
                            معاينة ↗
                          </button>
                        </Link>
                        <button
                          onClick={() => handleEdit(article)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          تعديل ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          حذف 🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    لا توجد أخبار في قاعدة البيانات تنطبق عليها شروط البحث
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Render Modal Form if Open */}
      {isFormOpen && (
        <NewsForm
          initialData={editingArticle}
          onSave={handleSaveArticle}
          onCancel={() => {
            setIsFormOpen(false)
            setEditingArticle(null)
          }}
        />
      )}
    </div>
  )
}
