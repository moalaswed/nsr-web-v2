'use client'

import { useState } from 'react'
import { NewsItem } from '@/lib/news-data'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'
import { getMediaUrl } from '@/lib/utils'

interface NewsFormProps {
  initialData?: NewsItem | null
  onSave: (article: Partial<NewsItem>) => void
  onCancel: () => void
}

const CATEGORIES = ['أنظمة سحابية', 'أمن سيبراني', 'شراكات', 'إنجازات', 'أخبار عامة']

export function NewsForm({ initialData, onSave, onCancel }: NewsFormProps) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [slug, setSlug] = useState(initialData?.slug || '')
  const [category, setCategory] = useState(initialData?.category || 'أنظمة سحابية')
  const [author, setAuthor] = useState(initialData?.author || 'فريق التحرير التقني')
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0])
  const [readTime, setReadTime] = useState(initialData?.readTime || '4 دقائق')
  const [summary, setSummary] = useState(initialData?.summary || '')
  const [content, setContent] = useState(initialData?.content || '')
  const [imageUrl, setImageUrl] = useState(initialData?.imageUrl || '')
  const [videoUrl, setVideoUrl] = useState(initialData?.videoUrl || '')
  const [galleryImages, setGalleryImages] = useState<string[]>(initialData?.images || [])
  const [newGalleryUrl, setNewGalleryUrl] = useState('')
  const [isPublished, setIsPublished] = useState(initialData ? initialData.isPublished : true)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadMessage, setUploadMessage] = useState('')

  // Auto generate slug from title if slug is empty
  const handleTitleChange = (val: string) => {
    setTitle(val)
    if (!initialData && !slug) {
      const generated = val
        .trim()
        .toLowerCase()
        .replace(/[\s\W]+/g, '-')
        .replace(/^-+|-+$/g, '')
      setSlug(generated || 'article-' + Date.now())
    }
  }

  // Cover File upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadMessage('جاري رفع صورة الغلاف إلى السيرفر...')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (data.success && data.url) {
        setImageUrl(data.url)
        setUploadMessage('تم رفع صورة الغلاف بنجاح!')
      } else {
        setUploadMessage(data.error || 'فشل في رفع الصورة')
      }
    } catch (err) {
      console.error('File upload error:', err)
      setUploadMessage('حدث خطأ أثناء الاتصال بالسيرفر')
    } finally {
      setIsUploading(false)
    }
  }

  // Gallery File upload handler
  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    setUploadMessage('جاري رفع صور المعرض...')

    try {
      const newUrls: string[] = []
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData()
        formData.append('file', files[i])
        const res = await fetch('/api/upload', { method: 'POST', body: formData })
        const data = await res.json()
        if (data.success && data.url) {
          newUrls.push(data.url)
        }
      }
      if (newUrls.length > 0) {
        setGalleryImages((prev) => [...prev, ...newUrls])
        setUploadMessage('تم إضافة الصور المعرض بنجاح!')
      }
    } catch (err) {
      console.error('Gallery upload error:', err)
      setUploadMessage('خطأ في رفع بعض الصور')
    } finally {
      setIsUploading(false)
    }
  }

  const handleAddGalleryUrl = () => {
    const trimmed = newGalleryUrl.trim()
    if (trimmed && !galleryImages.includes(trimmed)) {
      setGalleryImages([...galleryImages, trimmed])
      setNewGalleryUrl('')
    }
  }

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages(galleryImages.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      id: initialData?.id || String(Date.now()),
      title,
      slug: slug || 'article-' + Date.now(),
      category,
      author,
      date,
      readTime,
      summary,
      content,
      imageUrl,
      videoUrl,
      images: galleryImages,
      isPublished,
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-3xl glass-card-dark bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Form Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              {initialData ? 'تعديل بيانات الخبر' : 'إضافة خبر جديد'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              أدخل التفاصيل وصور الغلاف ومعرض الصور ومقاطع الفيديو
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Row 1: Title & Slug */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">عنوان الخبر الرئيسي *</label>
              <InputDark
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="أدخل عنوان الخبر..."
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">الرابط الدائم (Slug) *</label>
              <InputDark
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="article-url-slug"
                required
                dir="ltr"
              />
            </div>
          </div>

          {/* Row 2: Category, Author, Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">التصنيف</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-white outline-none focus:border-brand-sky w-full"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">اسم الكاتب / المصدر</label>
              <InputDark
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="فريق التحرير التقني"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">تاريخ النشر</label>
              <InputDark
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          {/* Row 3: Summary */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">الموجز / الملخص *</label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="ملخص قصير يظهر في بطاقات الأخبار وقوائم العرض..."
              className="px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-brand-sky w-full resize-none"
              required
            />
          </div>

          {/* Row 4: Full Content */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">المحتوى التفصيلي الكامل *</label>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="اكتب المحتوى الكامل للخبر..."
              className="px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-brand-sky w-full resize-none"
              required
            />
          </div>

          {/* Row 5: Cover Image & Video URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">صورة الغلاف (Cover Image)</label>
              <div className="flex gap-2 items-center">
                <label className="px-4 py-3 bg-brand-blue/20 hover:bg-brand-blue/30 text-brand-sky border border-brand-sky/30 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap transition-colors">
                  <span>{isUploading ? 'رفع...' : '📁 اختر صورة'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                <InputDark
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... أو /uploads/..."
                  dir="ltr"
                />
              </div>
              {uploadMessage && (
                <p className="text-[11px] text-brand-cyan">{uploadMessage}</p>
              )}
              {imageUrl && (
                <div className="mt-2 relative h-28 rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                  <img src={getMediaUrl(imageUrl)} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">رابط الفيديو المضمن (YouTube / MP4)</label>
              <InputDark
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                dir="ltr"
              />
              <p className="text-[10px] text-slate-500">
                يدعم روابط YouTube الرئيسية أو روابط الفيديوهات المباشرة بصيغة MP4
              </p>
            </div>
          </div>

          {/* Row 6: Multi-Image Gallery Support */}
          <div className="space-y-3 p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-xs font-bold text-white">🖼️ معرض الصور الإضافية (Multi-Image Gallery)</label>
                <p className="text-[11px] text-slate-400">إضافة صور متعددة للخبر تظهر كمعرض تفاعلي داخل صفحة الخبر.</p>
              </div>
              <label className="px-3 py-1.5 bg-brand-blue/20 hover:bg-brand-blue/30 text-brand-cyan border border-brand-cyan/30 rounded-xl text-xs font-bold cursor-pointer transition-colors">
                <span>+ رفع عدة صور</span>
                <input type="file" accept="image/*" multiple onChange={handleGalleryUpload} className="hidden" />
              </label>
            </div>

            {/* URL input for gallery image */}
            <div className="flex gap-2 items-center">
              <InputDark
                value={newGalleryUrl}
                onChange={(e) => setNewGalleryUrl(e.target.value)}
                placeholder="أدخل رابط صورة إضافية (https://...)"
                dir="ltr"
                className="text-xs"
              />
              <button
                type="button"
                onClick={handleAddGalleryUrl}
                className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold whitespace-nowrap"
              >
                إضافة ➕
              </button>
            </div>

            {/* Gallery Thumbnails List */}
            {galleryImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-2">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="relative group h-20 rounded-xl overflow-hidden border border-slate-800 bg-slate-900">
                    <img src={getMediaUrl(img)} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => handleRemoveGalleryImage(idx)}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600/90 text-white flex items-center justify-center text-[10px] font-black hover:bg-rose-700 transition-colors shadow-md"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Row 7: Status Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <span className="block text-xs font-bold text-white">حالة النشر على الموقع</span>
              <span className="text-[11px] text-slate-400">
                {isPublished ? 'سيظهر الخبر مباشرة في المركز الإعلامي لجميع الزوار' : 'سيحفظ الخبر كمسودة غير مرئية للزوار'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsPublished(!isPublished)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isPublished
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              }`}
            >
              {isPublished ? '✓ منشور' : '⏳ مسودة'}
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="secondary" size="md" onClick={onCancel} className="text-white border-slate-700 hover:bg-slate-800">
              إلغاء
            </Button>
            <Button type="submit" variant="sky" size="md" className="glow-hover rounded-xl">
              {initialData ? 'حفظ التعديلات' : 'إضافة الخبر الآن'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
