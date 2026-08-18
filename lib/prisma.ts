// Prisma Client Singleton with robust fallback for cPanel / local deployment
let PrismaClientConstructor: any

try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const prismaModule = require('@prisma/client')
  PrismaClientConstructor = prismaModule.PrismaClient
} catch (e) {
  console.warn('PrismaClient not generated yet:', e)
}

const globalForPrisma = globalThis as unknown as {
  prisma: any
}

export const prisma: any =
  globalForPrisma.prisma ??
  (PrismaClientConstructor
    ? new PrismaClientConstructor({
        log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
      })
    : {
        news: {
          findMany: async () => [],
          findFirst: async () => null,
          create: async () => ({}),
          update: async () => ({}),
          delete: async () => ({}),
        },
      })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
