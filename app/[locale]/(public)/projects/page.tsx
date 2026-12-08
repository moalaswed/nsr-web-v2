'use client'

import { useState, useEffect } from 'react'
import { useLocale } from 'next-intl'
import { Search } from 'lucide-react'
import { getProjectsListAction } from '@/app/actions/projects'
import { ProjectItem } from '@/content/types'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { PageHeader, FilterChips } from '@/components/ui/PageHeader'

export default function PublicProjectsPage() {
  const locale = useLocale()
  const isEn = locale === 'en'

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

  // Fetch dynamic projects from the database on mount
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
    <div className="space-y-12 pb-24">
      <PageHeader
        label={isEn ? 'Projects' : 'المشاريع'}
        title={isEn ? 'Our projects across government and oil sectors' : 'مشاريعنا في القطاع الحكومي وقطاع النفط'}
        description={
          isEn
            ? 'Technology projects delivered for government, oil and education institutions in Libya, from equipment supply to digital archiving'
            : 'سجل المشاريع التقنية التي نفذناها للجهات الحكومية والنفطية والتعليمية في ليبيا، من توريد المعدات إلى الأرشفة الرقمية'
        }
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <FilterChips
            options={categories.map((c) => ({ key: c, label: c }))}
            active={activeCategory}
            onChange={setActiveCategory}
          />
          <div className="relative w-full lg:w-64 shrink-0">
            <Search
              className="w-4 h-4 text-fg-3 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
              strokeWidth={1.5}
              aria-hidden
            />
            <Input
              type="search"
              aria-label={isEn ? 'Search projects' : 'بحث في المشاريع'}
              placeholder={isEn ? 'Search projects' : 'بحث في المشاريع'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-9"
            />
          </div>
        </div>
      </PageHeader>

      <section className="container mx-auto px-6">
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <div className="border border-dashed border-line-strong rounded-2xl p-12 text-center max-w-xl mx-auto">
            <p className="text-base text-fg-2">
              {isEn ? 'No projects match your search' : 'لا توجد مشاريع تطابق البحث'}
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
              {isEn ? 'Show all projects' : 'عرض كل المشاريع'}
            </Button>
          </div>
        )}
      </section>
    </div>
  )
}
