'use server'

import { prisma } from '@/lib/prisma'
import { ProjectItem } from '@/content/types'
import { getAuthSession } from '@/lib/auth'
import { projectSchema, sanitizeText, sanitizeUrl, getFirstZodError } from '@/lib/validations'
import { revalidatePath } from 'next/cache'

export interface ProjectFilterOptions {
  category?: string
  search?: string
}

export async function getProjectsListAction(
  options: ProjectFilterOptions = {}
): Promise<ProjectItem[]> {
  try {
    const { category, search } = options
    const whereClause: any = {}

    if (category && category !== 'الكل' && category !== 'All') {
      whereClause.category = sanitizeText(category)
    }

    if (search) {
      const cleanSearch = sanitizeText(search)
      if (cleanSearch) {
        whereClause.OR = [
          { title: { contains: cleanSearch } },
          { description: { contains: cleanSearch } },
          { category: { contains: cleanSearch } },
          { tags: { contains: cleanSearch } },
        ]
      }
    }

    const records = await prisma.project.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    })

    return records.map((r: any) => ({
      id: r.id,
      title: r.title,
      description: r.description,
      category: r.category,
      iconName: r.iconName || 'rocket',
      logo: r.logo || undefined,
      tags: typeof r.tags === 'string' ? r.tags.split(',').map((t: string) => t.trim()) : r.tags || [],
    }))
  } catch (error) {
    console.error('Prisma getProjectsListAction DB error:', error)
    return []
  }
}

export async function createProjectAction(data: Partial<ProjectItem>) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بالقيام بهذا الإجراء. يرجى تسجيل الدخول أولاً.' }
    }

    // 2. Validate with Zod & Sanitize
    const payload = {
      id: sanitizeText(data.id) || `proj-${Date.now()}`,
      title: sanitizeText(data.title),
      description: sanitizeText(data.description),
      category: sanitizeText(data.category || 'القطاع الحكومي'),
      iconName: sanitizeText(data.iconName || 'rocket'),
      logo: sanitizeUrl(data.logo),
      tags: Array.isArray(data.tags)
        ? data.tags.map(sanitizeText).filter(Boolean)
        : sanitizeText(data.tags as any),
    }

    const validation = projectSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات المشروع غير صالحة')
      return { success: false, error: errorMsg }
    }

    const valid = validation.data
    const tagsString = Array.isArray(valid.tags) ? valid.tags.join(', ') : valid.tags

    const newRecord = await prisma.project.create({
      data: {
        id: valid.id || `proj-${Date.now()}`,
        title: valid.title,
        description: valid.description,
        category: valid.category,
        iconName: valid.iconName,
        logo: valid.logo,
        tags: tagsString,
      },
    })

    revalidateProjectsPages()

    return { success: true, record: newRecord }
  } catch (error: any) {
    console.error('Prisma createProjectAction error:', error)
    return { success: false, error: 'فشل في حفظ المشروع في قاعدة البيانات.' }
  }
}

export async function updateProjectAction(id: string, data: Partial<ProjectItem>) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بتعديل المشاريع.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف المشروع غير صالح' }

    // 2. Validate with Zod & Sanitize
    const payload = {
      title: sanitizeText(data.title),
      description: sanitizeText(data.description),
      category: sanitizeText(data.category),
      iconName: sanitizeText(data.iconName),
      logo: sanitizeUrl(data.logo),
      tags: Array.isArray(data.tags)
        ? data.tags.map(sanitizeText).filter(Boolean)
        : sanitizeText(data.tags as any),
    }

    const validation = projectSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات المشروع غير صالحة')
      return { success: false, error: errorMsg }
    }

    const valid = validation.data
    const tagsString = Array.isArray(valid.tags) ? valid.tags.join(', ') : valid.tags

    const updatedRecord = await prisma.project.update({
      where: { id: cleanId },
      data: {
        title: valid.title,
        description: valid.description,
        category: valid.category,
        iconName: valid.iconName,
        logo: valid.logo,
        tags: tagsString,
      },
    })

    revalidateProjectsPages()

    return { success: true, record: updatedRecord }
  } catch (error: any) {
    console.error('Prisma updateProjectAction error:', error)
    return { success: false, error: 'فشل في تعديل بيانات المشروع.' }
  }
}

export async function deleteProjectAction(id: string) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بحذف المشاريع.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف المشروع غير صالح' }

    const target = await prisma.project.findUnique({ where: { id: cleanId } })
    if (!target) {
      return { success: false, error: 'المشروع غير موجود أو تم حذفه مسبقاً.' }
    }

    await prisma.project.delete({
      where: { id: cleanId },
    })

    revalidateProjectsPages()

    return { success: true }
  } catch (error: any) {
    console.error('Prisma deleteProjectAction error:', error)
    return { success: false, error: 'فشل في حذف المشروع.' }
  }
}

function revalidateProjectsPages() {
  try {
    revalidatePath('/projects')
    revalidatePath('/admin/projects')
    revalidatePath('/dashboard/projects')
    revalidatePath('/admin/dashboard')
    revalidatePath('/dashboard')
    revalidatePath('/')
  } catch (e) {
    console.warn('Projects revalidation warning:', e)
  }
}
