import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { prisma } from '@/lib/prisma'
import { inquirySchema, sanitizeText, getFirstZodError } from '@/lib/validations'
import { revalidatePath } from 'next/cache'

export async function POST(request: Request) {
  try {
    const rawBody = await request.json()

    // 1. Zod Validation
    const validationResult = inquirySchema.safeParse(rawBody)
    if (!validationResult.success) {
      const firstError = getFirstZodError(validationResult.error, 'بيانات التواصل غير صالحة')
      return NextResponse.json({ success: false, error: firstError }, { status: 400 })
    }

    const { name, email, phone, subject, message } = validationResult.data

    // 2. Sanitize Text Inputs
    const cleanName = sanitizeText(name)
    const cleanEmail = email.trim().toLowerCase()
    const cleanPhone = sanitizeText(phone)
    const cleanSubject = sanitizeText(subject || 'استفسار عام')
    const cleanMessage = sanitizeText(message)

    // 3. Persist to Database (dev.db - Inquiry Model)
    try {
      await prisma.inquiry.create({
        data: {
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone || null,
          subject: cleanSubject,
          message: cleanMessage,
          status: 'NEW',
        },
      })
      revalidatePath('/admin/dashboard')
      revalidatePath('/dashboard')
    } catch (dbErr) {
      console.warn('Prisma inquiry saving warning:', dbErr)
    }

    // 4. Dispatch Email Notification if SMTP configured
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECEIVER_EMAIL } = process.env

    if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: Number(SMTP_PORT) || 465,
          secure: Number(SMTP_PORT) === 465,
          auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
          },
        })

        const mailOptions = {
          from: `"${cleanName}" <${SMTP_USER}>`,
          replyTo: cleanEmail,
          to: CONTACT_RECEIVER_EMAIL || 'info@nsr.ly',
          subject: `طلب تواصل جديد: ${cleanSubject}`,
          html: `
            <div dir="rtl" style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <h2 style="color: #0284c7;">طلب تواصل واستشارة جديد</h2>
              <p><strong>الاسم:</strong> ${cleanName}</p>
              <p><strong>البريد الإلكتروني:</strong> ${cleanEmail}</p>
              <p><strong>الهاتف:</strong> ${cleanPhone || 'غير محدد'}</p>
              <p><strong>الموضوع:</strong> ${cleanSubject}</p>
              <br />
              <h3>نص الرسالة:</h3>
              <div style="background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #cbd5e1;">
                <p style="white-space: pre-wrap;">${cleanMessage}</p>
              </div>
              <br />
              <p style="font-size: 11px; color: #64748b;">تم إرسال هذا الإشعار تلقائياً من بوابة شركة نسر العالمية لتقنية المعلومات.</p>
            </div>
          `,
        }

        await transporter.sendMail(mailOptions)
      } catch (mailErr) {
        console.warn('SMTP Dispatch notice:', mailErr)
      }
    }

    return NextResponse.json({ success: true, message: 'تم إرسال رسالتك وتوثيقها بنجاح' })
  } catch (error) {
    console.error('Contact route error:', error)
    return NextResponse.json(
      { success: false, error: 'حدث خطأ أثناء معالجة الرسالة، يرجى المحاولة لاحقاً.' },
      { status: 500 }
    )
  }
}
