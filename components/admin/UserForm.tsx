'use client'

import { useState } from 'react'
import { validateNsrDomain } from '@/lib/domain-validation'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'

interface UserFormProps {
  onSave: (user: { name: string; email: string; password: string; role: 'SUPER_ADMIN' | 'ADMIN' }) => void
  onCancel: () => void
}

export function UserForm({ onSave, onCancel }: UserFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'ADMIN' | 'SUPER_ADMIN'>('ADMIN')
  const [domainError, setDomainError] = useState('')

  const handleEmailChange = (val: string) => {
    setEmail(val)
    if (val && !validateNsrDomain(val)) {
      setDomainError('عذراً، يقتصر الدخول وإضافة الحسابات على البريد الإلكتروني الرسمي لشركة نسر (@nsr.ly) فقط.')
    } else {
      setDomainError('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateNsrDomain(email)) {
      setDomainError('عذراً، يقتصر الدخول وإضافة الحسابات على البريد الإلكتروني الرسمي لشركة نسر (@nsr.ly) فقط.')
      return
    }

    onSave({ name, email, password, role })
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-lg glass-card-dark bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-white">دعوة / إضافة مدير جديد</h2>
            <p className="text-xs text-slate-400 mt-1">
              إضافة مسؤول جديد مع التقيّد بالنطاق الرسمي @nsr.ly
            </p>
          </div>
          <button
            onClick={onCancel}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center text-sm transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">الاسم الكامل *</label>
            <InputDark
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: د. طارق المقريف"
              required
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-300">البريد الإلكتروني الرسمي (@nsr.ly) *</label>
              <span className="text-[10px] text-brand-sky font-bold">النطاق المطلوب: @nsr.ly</span>
            </div>
            <InputDark
              type="email"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              placeholder="name@nsr.ly"
              required
              dir="ltr"
            />
            {domainError && (
              <p className="text-xs text-rose-400 font-semibold pt-1 animate-pulse">
                ⚠️ {domainError}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">كلمة المرور *</label>
            <InputDark
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-300">صلاحية الحساب (Role)</label>
            <div className="px-4 py-3 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div className="flex items-center gap-2 font-bold text-white">
                <span className="w-2 h-2 rounded-full bg-brand-sky" />
                <span>مدير نظام (Admin)</span>
              </div>
              <span className="text-[10px] text-slate-400 font-semibold">
                صلاحية Super Admin مقتصرة حصرياً على M.Alaswed@nsr.ly
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button type="button" variant="secondary" size="md" onClick={onCancel} className="text-white border-slate-700 hover:bg-slate-800">
              إلغاء
            </Button>
            <Button type="submit" variant="sky" size="md" className="glow-hover rounded-xl">
              إضافة المدير الآن
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
