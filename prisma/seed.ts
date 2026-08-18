import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { INITIAL_NEWS } from '../lib/news-data'
import { projectsContent } from '../content/projects'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // 1. Super Admin user
  const superAdminEmail = 'M.Alaswed@nsr.ly'
  const rawPassword = '2951999Mo'
  const hashedPassword = await bcrypt.hash(rawPassword, 10)

  const user = await prisma.user.upsert({
    where: { email: superAdminEmail },
    update: {
      name: 'Mohamed Alaswed (Super Admin)',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
    },
    create: {
      name: 'Mohamed Alaswed (Super Admin)',
      email: superAdminEmail,
      password: hashedPassword,
      role: 'SUPER_ADMIN',
    },
  })
  console.log(`✅ Super Admin created successfully! Email: ${user.email}, Role: ${user.role}`)

  // 2. Seed News Articles
  console.log('📰 Seeding News articles...')
  for (const item of INITIAL_NEWS) {
    await prisma.news.upsert({
      where: { slug: item.slug },
      update: {
        title: item.title,
        category: item.category,
        author: item.author,
        readTime: item.readTime,
        summary: item.summary,
        content: item.content,
        imageUrl: item.imageUrl || null,
        videoUrl: item.videoUrl || null,
        isPublished: item.isPublished,
        views: item.views || 0,
      },
      create: {
        id: item.id,
        slug: item.slug,
        title: item.title,
        category: item.category,
        author: item.author,
        readTime: item.readTime,
        summary: item.summary,
        content: item.content,
        imageUrl: item.imageUrl || null,
        videoUrl: item.videoUrl || null,
        isPublished: item.isPublished,
        views: item.views || 0,
      },
    })
  }
  console.log(`✅ Seeded ${INITIAL_NEWS.length} News articles successfully!`)

  // 3. Seed Projects
  console.log('🚀 Seeding Projects...')
  for (const project of projectsContent) {
    await prisma.project.upsert({
      where: { id: project.id },
      update: {
        title: project.title,
        description: project.description,
        category: project.category || 'عام',
        iconName: project.iconName || 'rocket',
        logo: project.logo || null,
        tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags || '',
      },
      create: {
        id: project.id,
        title: project.title,
        description: project.description,
        category: project.category || 'عام',
        iconName: project.iconName || 'rocket',
        logo: project.logo || null,
        tags: Array.isArray(project.tags) ? project.tags.join(', ') : project.tags || '',
      },
    })
  }
  console.log(`✅ Seeded ${projectsContent.length} Projects successfully!`)
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
