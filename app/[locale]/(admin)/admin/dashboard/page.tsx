'use client'

import { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { NewsItem } from '@/lib/news-data'
import { getDashboardStatsAction, DashboardStats } from '@/app/actions/stats'
import {
  getNewsListAction,
  createNewsAction,
  updateNewsAction,
  deleteNewsAction,
} from '@/app/actions/news'
import { NewsForm } from '@/components/admin/NewsForm'

export default function AdminDashboardPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [articles, setArticles] = useState<NewsItem[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingArticle, setEditingArticle] = useState<NewsItem | null>(null)
  const [alertMessage, setAlertMessage] = useState('')

  const loadData = async () => {
    setLoading(true)
    try {
      const [liveStats, liveArticles] = await Promise.all([
        getDashboardStatsAction(),
        getNewsListAction(),
      ])
      setStats(liveStats)
      setArticles(liveArticles || [])
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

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
        await loadData()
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
      const res = await updateNewsAction(editingArticle.id, articleData)
      if (res.success) {
        await loadData()
        startTransition(() => {
          router.refresh()
        })
        setIsFormOpen(false)
        setEditingArticle(null)
      } else {
        setAlertMessage(res.error || 'فشل في تعديل الخبر')
      }
    } else {
      const res = await createNewsAction(articleData)
      if (res.success) {
        await loadData()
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

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase()) ||
      a.author.toLowerCase().includes(search.toLowerCase())
  )

  const statCards = [
    {
      label: 'إجمالي المقالات والأخبار',
      value: stats ? stats.articles.valueFormatted : '0 خبر',
      change: stats ? stats.articles.changeFormatted : 'جاري التحميل...',
      icon: '📰',
      color: 'border-r-4 border-brand-blue',
    },
    {
      label: 'المشاهدات الشهرية / الإجمالية',
      value: stats ? stats.views.valueFormatted : '0',
      change: stats ? stats.views.changeFormatted : 'جاري التحميل...',
      icon: '👁️',
      color: 'border-r-4 border-brand-sky',
    },
    {
      label: 'طلبات الاستشارة والرسائل',
      value: stats ? stats.inquiries.valueFormatted : '0 طلب',
      change: stats ? stats.inquiries.changeFormatted : 'جاري التحميل...',
      icon: '📩',
      color: 'border-r-4 border-brand-cyan',
    },
    {
      label: 'حالة الخوادم والأنظمة',
      value: stats ? stats.systemStatus.statusText : 'فحص...',
      change: stats ? stats.systemStatus.message : 'فحص الاتصال بقاعدة البيانات',
      icon: stats?.systemStatus.isHealthy ? '🟢' : '🔴',
      color: stats ? stats.systemStatus.badgeColor : 'border-r-4 border-slate-500',
    },
  ]

  return (
    <div className="space-y-8 p-2 sm:p-4">
      {/* Top Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-black">أهلاً بك، مدير النظام 👋</h1>
          <p className="text-xs text-slate-400 mt-1">
            إليك ملخص النشاط وإدارة المحتوى والأنظمة لشركة نسر العالمية.
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleCreateNew} variant="sky" size="sm" className="rounded-xl text-xs gap-1.5 glow-hover">
            <span>+</span>
            <span>إضافة خبر جديد</span>
          </Button>
          <Link href="/dashboard/news">
            <Button variant="secondary" size="sm" className="rounded-xl text-xs text-white border-slate-700 hover:bg-slate-800">
              المركز الإعلامي
            </Button>
          </Link>
        </div>
      </div>

      {/* Alert Notice if error */}
      {alertMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-between">
          <span>⚠️ {alertMessage}</span>
          <button onClick={() => setAlertMessage('')} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Metrics Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <Card key={idx} variant="solid" className={`p-6 rounded-2xl space-y-3 ${stat.color} shadow-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{stat.label}</span>
              <span className="text-xl">{stat.icon}</span>
            </div>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{stat.value}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold">{stat.change}</div>
          </Card>
        ))}
      </div>

      {/* Articles Management Table Section */}
      <Card variant="solid" className="p-6 rounded-2xl space-y-6 shadow-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">إدارة الأخبار والمقالات</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">استعرض، عدّل، أو احذف المقالات المنشورة في الموقع مباشرة</p>
          </div>

          <div className="w-full sm:w-64">
            <Input
              placeholder="بحث في المقالات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="text-xs dark:bg-slate-950 dark:border-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-100/80 dark:bg-slate-950 text-slate-600 dark:text-slate-400 font-bold border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">العنوان</th>
                <th className="p-4">التصنيف</th>
                <th className="p-4">تاريخ النشر</th>
                <th className="p-4">المشاهدات</th>
                <th className="p-4">الحالة</th>
                <th className="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {loading || isPending ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    جاري تحميل الأخبار والبيانات الحية من dev.db...
                  </td>
                </tr>
              ) : filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-slate-900 dark:text-white max-w-xs truncate">{article.title}</div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5" dir="ltr">
                        /news/{article.slug}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md bg-brand-sky/10 text-brand-sky font-bold">
                        {article.category}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{article.date}</td>
                    <td className="p-4 font-semibold text-slate-900 dark:text-white">👁️ {article.views || 0}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          article.isPublished
                            ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-500/30'
                        }`}
                      >
                        {article.isPublished ? '✓ منشور' : '⏳ مسودة'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link href={`/news/${article.slug}`} target="_blank">
                          <button className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-brand-sky rounded-lg text-[11px] font-bold transition-colors cursor-pointer">
                            معاينة ↗
                          </button>
                        </Link>
                        <button
                          onClick={() => handleEdit(article)}
                          className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          تعديل ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(article.id)}
                          className="px-3 py-1.5 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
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
      </Card>

      {/* News Form Modal */}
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
