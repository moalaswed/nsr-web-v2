'use server'

import { prisma } from '@/lib/prisma'

export interface DashboardStats {
  articles: {
    total: number
    valueFormatted: string
    changeFormatted: string
  }
  views: {
    total: number
    valueFormatted: string
    changeFormatted: string
  }
  inquiries: {
    total: number
    valueFormatted: string
    changeFormatted: string
  }
  systemStatus: {
    statusText: string
    message: string
    isHealthy: boolean
    badgeColor: string
  }
}

export async function getDashboardStatsAction(): Promise<DashboardStats> {
  // 1. Articles Stat
  let totalNews = 0
  let monthNewsCount = 0
  try {
    totalNews = await prisma.news.count()
    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    monthNewsCount = await prisma.news.count({
      where: {
        createdAt: { gte: startOfMonth },
      },
    })
  } catch (e) {
    console.error('Error counting news:', e)
  }

  // 2. Views Stat
  let totalViewsSum = 0
  try {
    const agg = await prisma.news.aggregate({
      _sum: { views: true },
    })
    totalViewsSum = agg._sum.views || 0
  } catch (e) {
    console.error('Error aggregating news views:', e)
  }

  let formattedViews = `${totalViewsSum}`
  if (totalViewsSum >= 1000) {
    formattedViews = `${(totalViewsSum / 1000).toFixed(1)}K`
  } else {
    formattedViews = totalViewsSum.toLocaleString()
  }

  // 3. Inquiries Stat
  let totalInquiries = 0
  let todayInquiries = 0
  try {
    totalInquiries = await prisma.inquiry.count()
    const startOfToday = new Date()
    startOfToday.setHours(0, 0, 0, 0)
    todayInquiries = await prisma.inquiry.count({
      where: {
        createdAt: { gte: startOfToday },
      },
    })
  } catch (e) {
    console.error('Error counting inquiries:', e)
  }

  // 4. System Health Check
  let isHealthy = true
  try {
    await prisma.$queryRaw`SELECT 1`
  } catch (e) {
    console.error('Database health check failed:', e)
    isHealthy = false
  }

  return {
    articles: {
      total: totalNews,
      valueFormatted: `${totalNews} خبر`,
      changeFormatted: monthNewsCount > 0 ? `+${monthNewsCount} خبر جديد هذا الشهر` : 'لا توجد أخبار جديدة هذا الشهر',
    },
    views: {
      total: totalViewsSum,
      valueFormatted: formattedViews,
      changeFormatted: 'مجموع مشاهدات الأخبار والمركز الإعلامي',
    },
    inquiries: {
      total: totalInquiries,
      valueFormatted: `${totalInquiries} طلب`,
      changeFormatted: todayInquiries > 0 ? `${todayInquiries} طلبات جديدة اليوم` : 'لا توجد طلبات جديدة اليوم',
    },
    systemStatus: {
      statusText: isHealthy ? '100% متوفر' : 'تحت الصيانة',
      message: isHealthy ? 'جميع الخدمات وقواعد البيانات تعمل بكفاءة' : 'تعذر الاتصال بقاعدة البيانات',
      isHealthy,
      badgeColor: isHealthy ? 'border-r-4 border-emerald-500' : 'border-r-4 border-rose-500',
    },
  }
}
