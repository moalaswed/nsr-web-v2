'use server'

import { prisma } from '@/lib/prisma'
import { getAuthSession } from '@/lib/auth'
import { userCreateSchema, userUpdateSchema, sanitizeText, getFirstZodError } from '@/lib/validations'
import bcrypt from 'bcryptjs'
import { revalidatePath } from 'next/cache'

export interface UserItem {
  id: string
  name: string
  email: string
  role: 'SUPER_ADMIN' | 'ADMIN' | 'USER'
  createdAt: string
}

export async function getUsersAction(): Promise<UserItem[]> {
  try {
    const session = await getAuthSession()
    if (!session) {
      return []
    }

    const records = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return records.map((r: any) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      role: (r.role || 'ADMIN') as 'SUPER_ADMIN' | 'ADMIN' | 'USER',
      createdAt: r.createdAt ? new Date(r.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    }))
  } catch (error) {
    console.error('Prisma getUsers DB error:', error)
    return []
  }
}

export async function createUserAction(data: {
  name: string
  email: string
  password: string
  role?: 'SUPER_ADMIN' | 'ADMIN' | 'USER'
}) {
  try {
    // 1. Super Admin Authorization Check
    const session = await getAuthSession()
    const isPrimarySuperAdmin = session?.email?.toLowerCase() === 'm.alaswed@nsr.ly'
    const isSuperAdminRole = session?.role === 'SUPER_ADMIN'

    if (!isPrimarySuperAdmin && !isSuperAdminRole) {
      return { success: false, error: 'عذراً، تقتصر صلاحية إضافة مديرين جدد على رئيس المسؤولين (Super Admin) فقط.' }
    }

    // 2. Validate with Zod & Sanitize
    const payload = {
      name: sanitizeText(data.name),
      email: (data.email || '').trim().toLowerCase(),
      password: (data.password || '').trim(),
      role: data.role || 'ADMIN',
    }

    const validation = userCreateSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات الحساب غير صالحة')
      return { success: false, error: errorMsg }
    }

    const valid = validation.data

    // 3. Hash Password
    const hashedPassword = await bcrypt.hash(valid.password, 10)

    // 4. Role Assignment
    const assignedRole = valid.email === 'm.alaswed@nsr.ly' ? 'SUPER_ADMIN' : valid.role

    const newRecord = await prisma.user.create({
      data: {
        name: valid.name,
        email: valid.email,
        password: hashedPassword,
        role: assignedRole,
      },
    })

    revalidateUsersPages()

    return {
      success: true,
      user: {
        id: newRecord.id,
        name: newRecord.name,
        email: newRecord.email,
        role: newRecord.role as 'SUPER_ADMIN' | 'ADMIN' | 'USER',
        createdAt: newRecord.createdAt ? new Date(newRecord.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      },
    }
  } catch (error: any) {
    console.error('createUserAction error:', error)
    if (error?.code === 'P2002') {
      return { success: false, error: 'البريد الإلكتروني مُسجل مسبقاً في النظام.' }
    }
    return { success: false, error: 'فشل في إنشاء الحساب الجديد.' }
  }
}

export async function updateUserAction(id: string, data: Partial<UserItem> & { password?: string }) {
  try {
    // 1. Super Admin Authorization Check
    const session = await getAuthSession()
    const isPrimarySuperAdmin = session?.email?.toLowerCase() === 'm.alaswed@nsr.ly'
    const isSuperAdminRole = session?.role === 'SUPER_ADMIN'

    if (!isPrimarySuperAdmin && !isSuperAdminRole) {
      return { success: false, error: 'عذراً، تقتصر صلاحية تعديل الحسابات على Super Admin فقط.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف الحساب غير صالح' }

    // 2. Validate with Zod
    const payload = {
      name: data.name ? sanitizeText(data.name) : undefined,
      email: data.email ? data.email.trim().toLowerCase() : undefined,
      password: data.password ? data.password.trim() : undefined,
      role: data.role,
    }

    const validation = userUpdateSchema.safeParse(payload)
    if (!validation.success) {
      const errorMsg = getFirstZodError(validation.error, 'بيانات التعديل غير صالحة')
      return { success: false, error: errorMsg }
    }

    const valid = validation.data
    const updateData: any = {}

    if (valid.name) updateData.name = valid.name
    if (valid.email) updateData.email = valid.email
    if (valid.role) updateData.role = valid.role
    if (valid.password) {
      updateData.password = await bcrypt.hash(valid.password, 10)
    }

    const updated = await prisma.user.update({
      where: { id: cleanId },
      data: updateData,
    })

    revalidateUsersPages()

    return { success: true, user: updated }
  } catch (error: any) {
    console.error('updateUserAction error:', error)
    return { success: false, error: 'فشل في تعديل بيانات الحساب.' }
  }
}

export async function deleteUserAction(id: string) {
  try {
    // 1. Super Admin Authorization Check
    const session = await getAuthSession()
    const isPrimarySuperAdmin = session?.email?.toLowerCase() === 'm.alaswed@nsr.ly'
    const isSuperAdminRole = session?.role === 'SUPER_ADMIN'

    if (!isPrimarySuperAdmin && !isSuperAdminRole) {
      return { success: false, error: 'عذراً، تقتصر صلاحية حذف حسابات مديري النظام على Super Admin فقط.' }
    }

    const cleanId = sanitizeText(id)
    if (!cleanId) return { success: false, error: 'معرف الحساب غير صالح' }

    const targetUser = await prisma.user.findUnique({ where: { id: cleanId } })
    if (!targetUser) {
      return { success: false, error: 'حساب المدير غير موجود أو تم حذفه مسبقاً.' }
    }

    if (targetUser.email.toLowerCase() === 'm.alaswed@nsr.ly') {
      return { success: false, error: 'عذراً، لا يمكن حذف حساب Super Admin الرئيسي بالنظام (M.Alaswed@nsr.ly).' }
    }

    await prisma.user.delete({
      where: { id: cleanId },
    })

    revalidateUsersPages()

    return { success: true }
  } catch (error: any) {
    console.error('deleteUserAction error:', error)
    return { success: false, error: 'فشل في حذف حساب المدير.' }
  }
}

function revalidateUsersPages() {
  try {
    revalidatePath('/admin/users')
    revalidatePath('/dashboard/users')
  } catch (e) {
    console.warn('Users revalidation warning:', e)
  }
}
