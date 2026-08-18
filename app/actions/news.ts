'use server'

import { prisma } from '@/lib/prisma'
import { NewsItem } from '@/lib/news-data'
import { getAuthSession } from '@/lib/auth'
import { newsSchema, sanitizeText, sanitizeUrl, getFirstZodError } from '@/lib/validations'
import { revalidatePath } from 'next/cache'

export interface NewsFilterOptions {
  category?: string
  search?: string
  onlyPublished?: boolean
}

function parseImages(imgVal: any): string[] {
  if (!imgVal) return []
  if (Array.isArray(imgVal)) return imgVal
  try {
    const parsed = JSON.parse(imgVal)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export async function getNewsListAction(options: NewsFilterOptions = {}): Promise<NewsItem[]> {
  try {
    const { category, search, onlyPublished = false } = options
    const whereClause: any = {}

    if (onlyPublished) {
      whereClause.isPublished = true
    }

    if (category && category !== 'الكل' && category !== 'All') {
      whereClause.category = sanitizeText(category)
    }

    if (search) {
      const cleanSearch = sanitizeText(search)
      if (cleanSearch) {
        whereClause.OR = [
          { title: { contains: cleanSearch } },
          { summary: { contains: cleanSearch } },
          { content: { contains: cleanSearch } },
          { author: { contains: cleanSearch } },
        ]
      }
    }

    const records = await prisma.news.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
    })

    return records.map((r: any) => ({
      id: r.id,
      slug: r.slug,
      title: r.title,
      category: r.category,
      date: r.publishedAt ? r.publishedAt.toISOString().split('T')[0] : r.createdAt.toISOString().split('T')[0],
      readTime: r.readTime,
      author: r.author,
      summary: r.summary,
      content: r.content,
      imageUrl: r.imageUrl || undefined,
      videoUrl: r.videoUrl || undefined,
      images: parseImages(r.images),
      isPublished: r.isPublished,
      views: r.views,
    }))
  } catch (error) {
    console.error('Prisma getNewsListAction DB error:', error)
    return []
  }
}

export async function getNewsBySlugAction(slug: string): Promise<NewsItem | null> {
  try {
    const cleanSlug = sanitizeText(slug)
    if (!cleanSlug) return null

    const record = await prisma.news.findFirst({
      where: {
        OR: [{ slug: cleanSlug }, { id: cleanSlug }],
      },
    })

    if (record) {
      return {
        id: record.id,
        slug: record.slug,
        title: record.title,
        category: record.category,
        date: record.publishedAt ? record.publishedAt.toISOString().split('T')[0] : record.createdAt.toISOString().split('T')[0],
        readTime: record.readTime,
        author: record.author,
        summary: record.summary,
        content: record.content,
        imageUrl: record.imageUrl || undefined,
        videoUrl: record.videoUrl || undefined,
        images: parseImages(record.images),
        isPublished: record.isPublished,
        views: record.views,
      }
    }
    return null
  } catch (error) {
    console.error('Prisma getNewsBySlugAction DB error:', error)
    return null
  }
}

export async function createNewsAction(data: Partial<NewsItem>) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بالقيام بهذا الإجراء. يرجى تسجيل الدخول أولاً.' }
    }

    // 2. Prepare payload & Validate with Zod
    const payload = {
      title: sanitizeText(data.title),
      slug: (data.slug || `article-${Date.now()}`).trim().toLowerCase(),
      category: sanitizeText(data.category || 'أنظمة سحابية'),
      author: sanitizeText(data.author || 'فريق التحرير التقني'),
      readTime: sanitizeText(data.readTime || '4 دقائق'),
      summary: sanitizeText(data.summary),
      content: sanitizeText(data.content),
      imageUrl: sanitizeUrl(data.imageUrl),
      videoUrl: sanitizeUrl(data.videoUrl),
      images: Array.isArray(data.images) ? data.images.map(sanitizeUrl).filter(Boolean) : [],
      isPublished: data.isPublished !== undefined ? data.isPublished : true,
    }

    const validation = newsSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات الخبر المدخلة غير صالحة')
      return { success: false, error: errorMsg }
    }

    const validData = validation.data

    const newRecord = await prisma.news.create({
      data: {
        title: validData.title,
        slug: validData.slug,
        category: validData.category,
        author: validData.author,
        readTime: validData.readTime,
        summary: validData.summary,
        content: validData.content,
        imageUrl: validData.imageUrl,
        videoUrl: validData.videoUrl,
        images: JSON.stringify(validData.images || []),
        isPublished: validData.isPublished,
      },
    })

    revalidateNewsPages(newRecord.slug)

    return { success: true, record: newRecord }
  } catch (error: any) {
    console.error('Prisma createNewsAction error:', error)
    if (error?.code === 'P2002') {
      return { success: false, error: 'الرابط الدائم (Slug) مستخدم مسبقاً، يرجى اختيار رابط آخر.' }
    }
    return { success: false, error: 'فشل في حفظ الخبر في قاعدة البيانات.' }
  }
}

export async function updateNewsAction(id: string, data: Partial<NewsItem>) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بتعديل الأخبار.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف الخبر غير صالح' }

    // 2. Prepare payload & Validate with Zod
    const payload = {
      title: sanitizeText(data.title),
      slug: sanitizeText(data.slug),
      category: sanitizeText(data.category),
      author: sanitizeText(data.author),
      readTime: sanitizeText(data.readTime),
      summary: sanitizeText(data.summary),
      content: sanitizeText(data.content),
      imageUrl: sanitizeUrl(data.imageUrl),
      videoUrl: sanitizeUrl(data.videoUrl),
      images: Array.isArray(data.images) ? data.images.map(sanitizeUrl).filter(Boolean) : [],
      isPublished: data.isPublished !== undefined ? data.isPublished : true,
    }

    const validation = newsSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات الخبر المدخلة غير صالحة')
      return { success: false, error: errorMsg }
    }

    const validData = validation.data

    const updatedRecord = await prisma.news.update({
      where: { id: cleanId },
      data: {
        title: validData.title,
        slug: validData.slug,
        category: validData.category,
        author: validData.author,
        readTime: validData.readTime,
        summary: validData.summary,
        content: validData.content,
        imageUrl: validData.imageUrl,
        videoUrl: validData.videoUrl,
        images: JSON.stringify(validData.images || []),
        isPublished: validData.isPublished,
      },
    })

    revalidateNewsPages(updatedRecord.slug)

    return { success: true, record: updatedRecord }
  } catch (error: any) {
    console.error('Prisma updateNewsAction error:', error)
    if (error?.code === 'P2002') {
      return { success: false, error: 'الرابط الدائم (Slug) مستخدم مسبقاً في خبر آخر.' }
    }
    return { success: false, error: 'فشل في تعديل الخبر في قاعدة البيانات.' }
  }
}

export async function deleteNewsAction(id: string) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return { success: false, error: 'غير مصرح لك بحذف الأخبار.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف الخبر غير صالح' }

    const target = await prisma.news.findUnique({ where: { id: cleanId } })
    if (!target) {
      return { success: false, error: 'الخبر غير موجود أو تم حذفه مسبقاً.' }
    }

    await prisma.news.delete({
      where: { id: cleanId },
    })

    revalidateNewsPages(target.slug)

    return { success: true }
  } catch (error: any) {
    console.error('Prisma deleteNewsAction error:', error)
    return { success: false, error: 'فشل في حذف الخبر.' }
  }
}

export async function getPublishedNews(options: NewsFilterOptions = {}): Promise<NewsItem[]> {
  return getNewsListAction({ ...options, onlyPublished: true })
}

export async function incrementNewsViewsAction(idOrSlug: string): Promise<number | null> {
  try {
    const cleanIdOrSlug = sanitizeText(idOrSlug)
    if (!cleanIdOrSlug) return null

    const record = await prisma.news.findFirst({
      where: {
        OR: [{ id: cleanIdOrSlug }, { slug: cleanIdOrSlug }],
      },
    })

    if (record) {
      const updated = await prisma.news.update({
        where: { id: record.id },
        data: { views: { increment: 1 } },
      })
      return updated.views
    }
  } catch (error) {
    console.warn('Failed to increment news views in DB:', error)
  }
  return null
}

function revalidateNewsPages(slug?: string) {
  try {
    revalidatePath('/news')
    revalidatePath('/admin/news')
    revalidatePath('/dashboard/news')
    revalidatePath('/admin/dashboard')
    revalidatePath('/admin')
    revalidatePath('/dashboard')
    revalidatePath('/')
    if (slug) {
      revalidatePath(`/news/${slug}`)
    }
  } catch (e) {
    console.warn('Revalidation warning:', e)
  }
}
