'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'

export function ContactForm() {
  const t = useTranslations('Contact')
  const locale = useLocale()
  const isEn = locale === 'en'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  })
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const serviceOptions = isEn
    ? [
        { value: 'software', label: 'Custom Software & System Development' },
        { value: 'infrastructure', label: 'Infrastructure & Enterprise Servers' },
        { value: 'cybersecurity', label: 'Cybersecurity & Data Protection' },
        { value: 'networks', label: 'Advanced Telecom & Networking' },
        { value: 'consulting', label: 'IT Consulting & Managed Services' },
      ]
    : [
        { value: 'software', label: 'تطوير البرمجيات والأنظمة' },
        { value: 'infrastructure', label: 'البنية التحتية والخوادم' },
        { value: 'cybersecurity', label: 'الأمن السيبراني وحماية البيانات' },
        { value: 'networks', label: 'شبكات الاتصالات المتقدمة' },
        { value: 'consulting', label: 'استشارات تقنية وإدارة مشاريع' },
      ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || (isEn ? 'An error occurred, please try again' : 'حدث خطأ ما، يرجى المحاولة مرة أخرى'))
      }

      setStatus('success')
      setFormData({ name: '', email: '', service: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus('idle')
      }, 5000)

    } catch (error: any) {
      console.error('Submission error:', error)
      setStatus('error')
      setErrorMessage(error.message || (isEn ? 'Failed to send message' : 'فشل إرسال الرسالة'))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl space-y-4 text-slate-800 dark:text-slate-100 shadow-xl relative overflow-hidden border border-slate-100 dark:border-slate-800">
      
      {/* Loading Overlay */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-white/70 dark:bg-slate-900/80 backdrop-blur-sm flex items-center justify-center rounded-2xl"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-4 border-brand-sky border-t-brand-blue rounded-full animate-spin"></div>
              <span className="text-sm font-bold text-brand-blue dark:text-brand-cyan">{t('submitting')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">
        {t('formTitle')}
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            {t('nameLabel')}
          </label>
          <Input 
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder={t('namePlaceholder')} 
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
            {t('emailLabel')}
          </label>
          <Input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder={t('emailPlaceholder')} 
          />
        </div>
      </div>
      
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
          {t('serviceLabel')}
        </label>
        <select 
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
          className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs focus:ring-2 focus:ring-brand-blue focus:outline-none"
        >
          <option value="">{t('servicePlaceholder')}</option>
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.label}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
      
      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
          {t('messageLabel')}
        </label>
        <Textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={4} 
          placeholder={t('messagePlaceholder')} 
        />
      </div>

      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 rounded-lg bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 text-xs font-bold text-center"
          >
            {t('successMessage')}
          </motion.div>
        )}
        
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold text-center"
          >
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button 
          type="submit" 
          variant="primary" 
          size="md" 
          className="w-full disabled:opacity-70"
          disabled={status === 'loading'}
        >
          {t('submitBtn')}
        </Button>
      </motion.div>
    </form>
  )
}
