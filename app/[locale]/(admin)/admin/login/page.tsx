'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { loginAction } from '@/app/actions/auth'
import { validateNsrDomain } from '@/lib/domain-validation'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleEmailChange = (val: string) => {
    setEmail(val)
    if (errorMessage) setErrorMessage('')
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage('')

    // Domain constraint verification
    if (!validateNsrDomain(email)) {
      setErrorMessage('عذراً، يقتصر الدخول وإضافة الحسابات على البريد الإلكتروني الرسمي لشركة نسر (@nsr.ly) فقط.')
      return
    }

    setLoading(true)
    const res = await loginAction(email, password)
    setLoading(false)

    if (res.success) {
      window.location.href = '/admin/dashboard'
    } else {
      setErrorMessage(res.error || 'خطأ في عملية الدخول. يرجى مراجعة البيانات.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center p-6 grid-bg">
      {/* Ambient Orbs */}
      <div className="absolute top-1/3 right-1/3 w-80 h-80 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-brand-cyan/20 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue via-brand-sky to-brand-cyan flex items-center justify-center text-white font-black text-2xl mx-auto shadow-lg shadow-brand-blue/30">
            N
          </div>
          <h1 className="text-2xl font-black text-white">لوحة دخول المسؤولين المعتمدين</h1>
          <p className="text-xs text-brand-sky font-semibold">شركة نسر العالمية لتقنية المعلومات</p>
        </div>

        {/* Login Glass Card */}
        <Card variant="dark" className="p-8 space-y-6 border border-slate-800 shadow-2xl">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold text-center">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-300">البريد الإلكتروني الرسمي *</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => handleEmailChange(e.target.value)}
                placeholder="name@nsr.ly"
                className="bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 text-xs"
                required
                dir="ltr"
              />
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-300">كلمة المرور *</label>
                <span className="text-[11px] text-brand-sky hover:underline cursor-pointer">نسيت كلمة المرور؟</span>
              </div>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-slate-900/80 border-slate-800 text-white placeholder-slate-500 text-xs"
                required
                dir="ltr"
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full glow-hover rounded-xl text-sm"
              >
                {loading ? 'جاري التحقق والدخول...' : 'تسجيل الدخول للنظام'}
              </Button>
            </div>
          </form>

          <div className="text-center pt-2 border-t border-slate-800/80">
            <Link href="/" className="text-xs text-slate-400 hover:text-brand-sky transition-colors">
              ← العودة إلى الموقع الرئيسي
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
