import { NextResponse } from 'next/server'
import path from 'path'
import fs from 'fs/promises'
import crypto from 'crypto'
import { getAuthSession } from '@/lib/auth'

// Allowed MIME types and corresponding safe extensions
const ALLOWED_MIME_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
}

const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5 MB

export async function POST(request: Request) {
  try {
    // 1. Authentication Check
    const session = await getAuthSession()
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'غير مصرح لك بالوصول. يرجى تسجيل الدخول كمسؤول أولاً.' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = (formData.get('file') || formData.get('image')) as File | null

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'لم يتم اختيار أي ملف للرفع.' },
        { status: 400 }
      )
    }

    // 2. File Size Validation (Max 5MB)
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: 'حجم الملف يتجاوز الحد الأقصى المسموح به (5 ميجابايت).' },
        { status: 400 }
      )
    }

    // 3. MIME Type Validation
    const mimeType = file.type.toLowerCase()
    if (!ALLOWED_MIME_TYPES[mimeType]) {
      return NextResponse.json(
        {
          success: false,
          error: 'نوع الملف غير مدعوم. الأنواع المسموحة فقط: JPG, PNG, WebP, GIF, SVG.',
        },
        { status: 400 }
      )
    }

    // 4. Safe Cryptographic Filename Generation (Path Traversal Protection)
    const safeExt = ALLOWED_MIME_TYPES[mimeType]
    const uniqueFilename = `${Date.now()}-${crypto.randomUUID()}${safeExt}`

    // Target upload directory
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads')

    // Ensure uploads directory exists
    try {
      await fs.access(uploadsDir)
    } catch {
      await fs.mkdir(uploadsDir, { recursive: true })
    }

    const filePath = path.join(uploadsDir, uniqueFilename)

    // Verify resolved path stays within uploads directory
    if (!path.resolve(filePath).startsWith(path.resolve(uploadsDir))) {
      return NextResponse.json(
        { success: false, error: 'مسار الملف غير آمن.' },
        { status: 400 }
      )
    }

    // Read bytes and write buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await fs.writeFile(filePath, buffer)

    const publicUrl = `/api/uploads/${uniqueFilename}`

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: uniqueFilename,
      size: file.size,
      type: mimeType,
    })
  } catch (error) {
    console.error('Upload Error:', error)
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء معالجة رفع الملف.' },
      { status: 500 }
    )
  }
}
