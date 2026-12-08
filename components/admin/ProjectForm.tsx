'use client'

import { useState } from 'react'
import { ProjectItem } from '@/content/types'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'
import { getMediaUrl } from '@/lib/utils'

interface ProjectFormProps {
  initialData?: ProjectItem | null
  onSave: (project: Partial<ProjectItem>) => void
  onCancel: () => void
}

const CATEGORIES = [
  'القطاع الحكومي',
  'قطاع النفط والطاقة',
  'التعليم والرقمنة',
  'الأرشفة والرقمنة',
  'التحول الرقمي الحكومي',
  'الحكومي والمالي',
]

export function ProjectForm({ initialData, onSave, onCancel }: ProjectFormProps) {
  const [title, setTitle] = useState(initialData?.title || '')
  const [category, setCategory] = useState(initialData?.category || 'القطاع الحكومي')
  const [iconName, setIconName] = useState(initialData?.iconName || 'rocket')
  const [description, setDescription] = useState(initialData?.description || '')
  const [logo, setLogo] = useState(initialData?.logo || '')
  const [tagsInput, setTagsInput] = useState(
    Array.isArray(initialData?.tags) ? initialData.tags.join(', ') : initialData?.tags || ''
  )
  const [isUploading, setIsUploading] = useState(false)
  const [uploadMessage, setUploadMessage] = useState('')

  // File upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadMessage('جاري رفع الشعار إلى السيرفر...')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (data.success && data.url) {
        setLogo(data.url)
        setUploadMessage('تم رفع الشعار بنجاح!')
      } else {
        setUploadMessage(data.error || 'فشل في رفع الشعار')
      }
    } catch (err) {
      console.error('File upload error:', err)
      setUploadMessage('حدث خطأ أثناء الاتصال بالسيرفر')
    } finally {
      setIsUploading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const tagsArray = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)

    onSave({
      id: initialData?.id || `proj-${Date.now()}`,
      title,
      category,
      iconName,
      description,
      logo,
      tags: tagsArray,
    })
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-2xl glass-card-dark bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
        {/* Form Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              {initialData ? 'تعديل بيانات المشروع' : 'إضافة مشروع وطني جديد'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              أدخل تفاصيل المشروع، الشعار، التصنيف والوسوم المخصصة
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
          {/* Row 1: Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">اسم المشروع / الجهة *</label>
              <InputDark
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: المؤسسة الوطنية للنفط"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">التصنيف *</label>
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
          </div>

          {/* Row 2: Description */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">الوصف التفصيلي للمشروع *</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اكتب شرحاً مختصراً عن الخدمات والحلول المخصصة المنجزة للمشروع..."
              className="px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-brand-sky w-full resize-none"
              required
            />
          </div>

          {/* Row 3: Logo & Icon Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">شعار المشروع (رفع ملف أو رابط)</label>
              <div className="flex gap-2 items-center">
                <label className="px-4 py-3 bg-brand-blue/20 hover:bg-brand-blue/30 text-brand-sky border border-brand-sky/30 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap transition-colors">
                  <span>{isUploading ? 'جاري الرفع...' : '📁 اختر صورة'}</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                <InputDark
                  value={logo}
                  onChange={(e) => setLogo(e.target.value)}
                  placeholder="/images/project-logo/..."
                  dir="ltr"
                />
              </div>
              {uploadMessage && <p className="text-[11px] text-brand-cyan">{uploadMessage}</p>}
              {logo && (
                <div className="mt-2 relative h-16 w-32 rounded-xl overflow-hidden border border-slate-800 bg-white p-2 flex items-center justify-center">
                  <img src={getMediaUrl(logo)} alt="Logo Preview" className="max-h-full max-w-full object-contain" />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300">رمز الأيقونة البديلة (Icon Name)</label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="px-4 py-3 bg-slate-900/60 border border-slate-800 rounded-xl text-sm text-white outline-none focus:border-brand-sky w-full"
              >
                <option value="bank" className="bg-slate-900 text-white">🏦 bank (مصرف)</option>
                <option value="cloud-server" className="bg-slate-900 text-white">☁️ cloud-server (حوسبة سحابية)</option>
                <option value="beaker" className="bg-slate-900 text-white">⚡ beaker (نفط وطاقة)</option>
                <option value="academic-cap" className="bg-slate-900 text-white">🎓 academic-cap (تعليم)</option>
                <option value="computer-desktop" className="bg-slate-900 text-white">💻 computer-desktop (أجهزة وررقمنة)</option>
                <option value="folder-open" className="bg-slate-900 text-white">🗂️ folder-open (أرشفة)</option>
                <option value="briefcase" className="bg-slate-900 text-white">🏛️ briefcase (حكومي)</option>
                <option value="rocket" className="bg-slate-900 text-white">🚀 rocket (افتراضي)</option>
              </select>
            </div>
          </div>

          {/* Row 4: Tags */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">الوسوم / الكلمات المفتاحية (تفصل بينها فاصلة ,)</label>
            <InputDark
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="حوسبة سحابية, سلامة وأمان, بنية تحتية"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="secondary" size="md" onClick={onCancel} className="text-white border-slate-700 hover:bg-slate-800">
              إلغاء
            </Button>
            <Button type="submit" variant="sky" size="md" className="glow-hover rounded-xl">
              {initialData ? 'حفظ التعديلات' : 'إضافة المشروع الآن'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
