import { z } from 'zod'
import { validateNsrDomain } from './domain-validation'

/**
 * Basic XSS sanitizer that strips script tags, javascript: protocols,
 * and dangerous HTML tags from string inputs.
 */
export function sanitizeText(input: string | undefined | null): string {
  if (!input) return ''
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/onload\s*=/gi, '')
    .replace(/onerror\s*=/gi, '')
    .replace(/onclick\s*=/gi, '')
    .trim()
}

/**
 * URL validator / sanitizer: ensures URL starts with http://, https://, or /
 */
export function sanitizeUrl(url: string | undefined | null): string | null {
  if (!url) return null
  const cleaned = url.trim()
  if (
    cleaned.startsWith('https://') ||
    cleaned.startsWith('http://') ||
    cleaned.startsWith('/')
  ) {
    return cleaned
  }
  return null
}

/**
 * Extracts first user-friendly error message from ZodError
 */
export function getFirstZodError(error: z.ZodError, fallback = 'البيانات المدخلة غير صالحة'): string {
  return error.issues?.[0]?.message || fallback
}

/* =========================================================================
   SCHEMAS
   ========================================================================= */

// 1. News Schema
export const newsSchema = z.object({
  title: z
    .string()
    .min(3, 'عنوان الخبر يجب أن يحتوي على 3 أحرف على الأقل')
    .max(300, 'عنوان الخبر طويل جداً'),
  slug: z
    .string()
    .min(3, 'الرابط الدائم يجب أن يحتوي على 3 أحرف على الأقل')
    .max(150, 'الرابط الدائم طويل جداً')
    .regex(/^[a-z0-9\-_]+$/i, 'الرابط الدائم يجب أن يحتوي على أحرف وأرقام وشرطات فقط'),
  category: z.string().min(1, 'يرجى اختيار تصنيف للخبر'),
  author: z.string().min(2, 'اسم الكاتب غير صالح').default('فريق التحرير التقني'),
  readTime: z.string().default('4 دقائق'),
  summary: z
    .string()
    .min(5, 'الموجز يجب أن يحتوي على 5 أحرف على الأقل')
    .max(1000, 'الموجز طويل جداً'),
  content: z.string().min(10, 'المحتوى التفصيلي يجب أن يحتوي على 10 أحرف على الأقل'),
  imageUrl: z.string().optional().nullable(),
  videoUrl: z.string().optional().nullable(),
  images: z.array(z.string()).optional().default([]),
  isPublished: z.boolean().default(true),
})

// 2. Project Schema
export const projectSchema = z.object({
  id: z.string().optional(),
  title: z
    .string()
    .min(3, 'اسم المشروع يجب أن يحتوي على 3 أحرف على الأقل')
    .max(200, 'اسم المشروع طويل جداً'),
  description: z
    .string()
    .min(5, 'وصف المشروع يجب أن يحتوي على 5 أحرف على الأقل')
    .max(2000, 'وصف المشروع طويل جداً'),
  category: z.string().min(2, 'يرجى اختيار تصنيف المشروع'),
  iconName: z.string().default('rocket'),
  logo: z.string().optional().nullable(),
  tags: z.union([z.string(), z.array(z.string())]).default([]),
})

// 3. User Create Schema
export const userCreateSchema = z.object({
  name: z
    .string()
    .min(3, 'اسم المستخدم يجب أن يحتوي على 3 أحرف على الأقل')
    .max(100, 'اسم المستخدم طويل جداً'),
  email: z
    .string()
    .email('البريد الإلكتروني غير صالح')
    .refine((val) => validateNsrDomain(val), {
      message: 'عذراً، يجب أن يكون البريد ينتهي بالنطاق الرسمي (@nsr.ly)',
    }),
  password: z
    .string()
    .min(6, 'كلمة المرور يجب أن تحتوي على 6 خانات على الأقل')
    .max(100, 'كلمة المرور طويلة جداً'),
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'USER']).default('ADMIN'),
})

// 4. User Update Schema
export const userUpdateSchema = z.object({
  name: z.string().min(3).max(100).optional(),
  email: z
    .string()
    .email()
    .refine((val) => validateNsrDomain(val), {
      message: 'عذراً، يجب أن يكون البريد ينتهي بالنطاق الرسمي (@nsr.ly)',
    })
    .optional(),
  password: z.string().min(6).max(100).optional(),
  role: z.enum(['SUPER_ADMIN', 'ADMIN', 'USER']).optional(),
})

// 5. Login Schema
export const loginSchema = z.object({
  email: z
    .string()
    .email('البريد الإلكتروني غير صالح')
    .refine((val) => validateNsrDomain(val), {
      message: 'عذراً، يقتصر الدخول على البريد الرسمي لشركة نسر (@nsr.ly)',
    }),
  password: z.string().min(1, 'يرجى إدخال كلمة المرور'),
})

// 6. Inquiry / Contact Schema
export const inquirySchema = z.object({
  name: z
    .string()
    .min(2, 'الاسم يجب أن يحتوي على حرفين على الأقل')
    .max(100, 'الاسم طويل جداً'),
  email: z.string().email('البريد الإلكتروني غير صالح'),
  phone: z.string().optional().nullable(),
  subject: z.string().max(200).optional().nullable(),
  message: z
    .string()
    .min(5, 'نص الرسالة يجب أن يحتوي على 5 أحرف على الأقل')
    .max(3000, 'نص الرسالة طويل جداً'),
})
