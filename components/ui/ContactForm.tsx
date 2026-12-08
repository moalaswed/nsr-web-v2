'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslations, useLocale } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { Input, Textarea, Select } from '@/components/ui/Input'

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
    <form onSubmit={handleSubmit} className="bg-bg p-6 sm:p-8 rounded-2xl space-y-5 text-fg relative overflow-hidden border border-line">
      
      {/* Loading Overlay */}
      <AnimatePresence>
        {status === 'loading' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 bg-bg/80 flex items-center justify-center rounded-2xl"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-6 h-6 border-2 border-line-strong border-t-accent rounded-full animate-spin" aria-hidden></div>
              <span className="text-sm text-fg-2" role="status">{t('submitting')}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <h3 className="font-semibold text-lg text-fg">
        {t('formTitle')}
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-fg-2 mb-1.5">
            {t('nameLabel')}
          </label>
          <Input 
            id="contact-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder={t('namePlaceholder')} 
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-fg-2 mb-1.5">
            {t('emailLabel')}
          </label>
          <Input 
            type="email"
            id="contact-email"
            dir="ltr"
            className="text-end"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder={t('emailPlaceholder')} 
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="contact-service" className="block text-sm font-medium text-fg-2 mb-1.5">
            {t('serviceLabel')}
          </label>
        <Select
          id="contact-service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">{t('servicePlaceholder')}</option>
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.label}>
              {opt.label}
            </option>
          ))}
        </Select>
      </div>
      
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-fg-2 mb-1.5">
            {t('messageLabel')}
          </label>
        <Textarea 
          id="contact-message"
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
            role="status"
            className="p-3 rounded-lg bg-green-600/[0.08] text-green-700 dark:text-[#4cc38a] text-sm"
          >
            {t('successMessage')}
          </motion.div>
        )}
        
        {status === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            role="alert"
            className="p-3 rounded-lg bg-red-600/[0.08] text-red-700 dark:text-[#e5484d] text-sm"
          >
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full disabled:opacity-70"
        disabled={status === 'loading'}
      >
        {t('submitBtn')}
      </Button>
    </form>
  )
}
