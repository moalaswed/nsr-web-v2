'use client'

import { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ProjectItem } from '@/content/types'
import {
  getProjectsListAction,
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
} from '@/app/actions/projects'
import { ProjectForm } from '@/components/admin/ProjectForm'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'

export default function AdminProjectsDashboardPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('الكل')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [alertMessage, setAlertMessage] = useState('')

  // Load from DB
  const loadProjects = async () => {
    setLoading(true)
    try {
      const data = await getProjectsListAction()
      setProjects(data || [])
    } catch (err) {
      console.error('Failed to load projects:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProjects()
  }, [])

  // Handlers
  const handleCreateNew = () => {
    setEditingProject(null)
    setIsFormOpen(true)
  }

  const handleEdit = (project: ProjectItem) => {
    setEditingProject(project)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    setAlertMessage('')
    if (confirm('هل أنت تأكد من رغبتك في حذف هذا المشروع من قاعدة البيانات؟')) {
      const res = await deleteProjectAction(id)
      if (res.success) {
        setProjects((prev) => prev.filter((p) => p.id !== id))
        startTransition(() => {
          router.refresh()
        })
      } else {
        setAlertMessage(res.error || 'فشل في حذف المشروع')
      }
    }
  }

  const handleSaveProject = async (projectData: Partial<ProjectItem>) => {
    setAlertMessage('')
    if (editingProject) {
      // Update existing
      const res = await updateProjectAction(editingProject.id, projectData)
      if (res.success) {
        await loadProjects()
        startTransition(() => {
          router.refresh()
        })
        setIsFormOpen(false)
        setEditingProject(null)
      } else {
        setAlertMessage(res.error || 'فشل في تعديل بيانات المشروع')
      }
    } else {
      // Create new
      const res = await createProjectAction(projectData)
      if (res.success) {
        await loadProjects()
        startTransition(() => {
          router.refresh()
        })
        setIsFormOpen(false)
        setEditingProject(null)
      } else {
        setAlertMessage(res.error || 'فشل في إنشاء المشروع')
      }
    }
  }

  // Filter projects
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'الكل' || project.category === selectedCategory
    const matchesSearch =
      project.title.includes(searchQuery) ||
      project.description.includes(searchQuery) ||
      (project.category && project.category.includes(searchQuery))
    return matchesCategory && matchesSearch
  })

  // Metrics
  const totalCount = projects.length
  const oilCount = projects.filter((p) => p.category?.includes('النفط')).length
  const govCount = projects.filter((p) => p.category?.includes('حكومي') || p.category?.includes('الحكومة')).length
  const eduCount = projects.filter((p) => p.category?.includes('التعليم') || p.category?.includes('الأرشفة')).length

  return (
    <div className="space-y-8 p-2 sm:p-4">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 text-brand-sky text-xs font-bold mb-2">
            <span>🚀 المبادرات والمشاريع الوطنية</span>
          </div>
          <h1 className="text-2xl font-black">إدارة مشاريع نسر العالمية</h1>
          <p className="text-xs text-slate-400 mt-1">
            إضافة وتعديل وحذف المشاريع والمبادرات الوطنية لشركة نسر العالمية.
          </p>
        </div>

        <Button onClick={handleCreateNew} variant="sky" size="md" className="glow-hover rounded-xl text-xs gap-2">
          <span>+</span>
          <span>إضافة مشروع جديد</span>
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
          { label: 'إجمالي المشاريع المنفذة', value: `${totalCount} مشروع`, icon: '📂', border: 'border-r-4 border-brand-blue' },
          { label: 'مشاريع قطاع النفط والطاقة', value: `${oilCount} مشروع`, icon: '⚡', border: 'border-r-4 border-amber-500' },
          { label: 'مشاريع القطاع الحكومي', value: `${govCount} مشروع`, icon: '🏛️', border: 'border-r-4 border-emerald-500' },
          { label: 'مشاريع التعليم والأرشفة', value: `${eduCount} مشروع`, icon: '🎓', border: 'border-r-4 border-brand-cyan' },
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
          {['الكل', 'القطاع الحكومي', 'قطاع النفط والطاقة', 'التعليم والرقمنة', 'الأرشفة والرقمنة', 'التحول الرقمي الحكومي'].map((cat) => (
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
            placeholder="بحث باسم المشروع أو التصنيف..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="text-xs"
          />
        </div>
      </div>

      {/* Projects Table */}
      <div className="glass-card-dark bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
              <tr>
                <th className="p-4">الشعار / الأيقونة</th>
                <th className="p-4">اسم المشروع / الجهة</th>
                <th className="p-4">التصنيف</th>
                <th className="p-4">الوسوم</th>
                <th className="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading || isPending ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">
                    جاري تحميل وتحديث المشاريع من قاعدة البيانات...
                  </td>
                </tr>
              ) : filteredProjects.length > 0 ? (
                filteredProjects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="w-10 h-10 rounded-lg bg-white border border-slate-700 p-1 flex items-center justify-center overflow-hidden">
                        {proj.logo ? (
                          <img src={proj.logo} alt={proj.title} className="max-h-full max-w-full object-contain" />
                        ) : (
                          <span className="text-xl">🚀</span>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-white max-w-xs">{proj.title}</div>
                      <div className="text-[11px] text-slate-500 line-clamp-1 truncate mt-0.5 max-w-sm">
                        {proj.description}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-md bg-brand-sky/10 text-brand-sky font-bold text-[11px]">
                        {proj.category}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {(Array.isArray(proj.tags) ? proj.tags : [proj.tags]).slice(0, 2).map((t, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-400 rounded text-[10px]">
                            #{t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <Link href="/projects" target="_blank">
                          <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-brand-sky rounded-lg text-[11px] font-bold transition-colors cursor-pointer">
                            معاينة ↗
                          </button>
                        </Link>
                        <button
                          onClick={() => handleEdit(proj)}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          تعديل ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(proj.id)}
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
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    لا توجد مشاريع في قاعدة البيانات تنطبق عليها شروط البحث
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Render Modal Form if Open */}
      {isFormOpen && (
        <ProjectForm
          initialData={editingProject}
          onSave={handleSaveProject}
          onCancel={() => {
            setIsFormOpen(false)
            setEditingProject(null)
          }}
        />
      )}
    </div>
  )
}
