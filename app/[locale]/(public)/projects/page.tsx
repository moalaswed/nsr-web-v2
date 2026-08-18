'use client'

import { useState, useEffect } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { getProjectsListAction } from '@/app/actions/projects'
import { ProjectItem } from '@/content/types'
import { projectsContent } from '@/content/projects'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function PublicProjectsPage() {
  const locale = useLocale()
  const isEn = locale === 'en'
  const tProjects = useTranslations('Projects')

  const categories = isEn
    ? [
        'All',
        'Government Sector',
        'Oil & Energy',
        'Education & Digitization',
        'Archiving & Digitization',
        'Digital Transformation',
      ]
    : [
        'الكل',
        'القطاع الحكومي',
        'قطاع النفط والطاقة',
        'التعليم والرقمنة',
        'الأرشفة والرقمنة',
        'التحول الرقمي الحكومي',
        'الحكومي والمالي',
      ]

  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [activeCategory, setActiveCategory] = useState(isEn ? 'All' : 'الكل')
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch dynamic projects from SQLite on mount
  useEffect(() => {
    async function loadProjects() {
      try {
        const liveProjects = await getProjectsListAction()
        setProjects(liveProjects || [])
      } catch (err) {
        console.warn('Failed to load projects from database:', err)
      }
    }
    loadProjects()
  }, [])

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === 'الكل' || activeCategory === 'All' || project.category === activeCategory
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.category && project.category.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-16 pb-20">
      {/* HERO SECTION WITH AMBIENT GLOW */}
      <section className="relative py-20 bg-slate-900 text-white grid-bg overflow-hidden border-b border-slate-800">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-brand-sky/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-brand-sky/30 text-xs font-bold text-brand-cyan shadow-sm">
            <span>🚀 {isEn ? 'National Projects Portfolio' : 'أعمالنا وقصص نجاحنا الوطنية'}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
            {isEn ? (
              <>
                Strategic Tech Solutions for <span className="gradient-text">Libyan Enterprise</span>
              </>
            ) : (
              <>
                مشاريع تقنية غيرت مسار عملائنا في <span className="gradient-text">القطاعات السيادية والنفطية</span>
              </>
            )}
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? 'Explore our completed national technology initiatives delivering digital transformation across government, oil, and educational sectors.'
              : 'استعرض سجل إنجازاتنا في تنفيذ الحلول التقنية المتقدمة، توريد المعدات، وتجهيز الأنظمة الذكية للجهات الكبرى في ليبيا.'}
          </p>

          {/* SEARCH & FILTER BAR INSIDE HERO */}
          <div className="pt-6 max-w-4xl mx-auto">
            <div className="glass-card-dark p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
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
              <div className="w-full md:w-64">
                <Input
                  placeholder={isEn ? 'Search projects...' : 'ابحث في المشاريع...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-950/70 text-white placeholder-slate-500 border-slate-800 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS CARDS GRID */}
      <section className="container mx-auto px-6">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                description={project.description}
                category={project.category}
                iconName={project.iconName}
                logo={project.logo}
                tags={project.tags}
              />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center text-slate-500 rounded-2xl max-w-xl mx-auto">
            <p className="text-base font-bold">
              {isEn ? 'No projects matching your search query.' : 'لم نجد أي مشاريع تنطبق عليها شروط البحث الحالية.'}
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
              {isEn ? 'View All Projects' : 'عرض كافة المشاريع'}
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
