'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { getCurrentUserAction, logoutAction, UserProfileData } from '@/app/actions/auth'

export function AdminHeader() {
  const router = useRouter()
  const [user, setUser] = useState<UserProfileData | null>(null)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function loadUserData() {
      try {
        const userData = await getCurrentUserAction()
        setUser(userData)
      } catch (err) {
        console.error('Failed to load topbar user data:', err)
      }
    }
    loadUserData()
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    setIsDropdownOpen(false)
    const res = await logoutAction()
    if (res.success) {
      router.push('/admin/login')
      router.refresh()
    } else {
      alert(res.error || 'فشل في تسجيل الخروج')
    }
  }

  const initialLetter = user?.name ? user.name.trim()[0] : 'م'
  const roleLabel =
    user?.role === 'SUPER_ADMIN'
      ? 'رئيس المسؤولين (Super Admin)'
      : user?.role === 'ADMIN'
      ? 'مدير نظام (Admin)'
      : 'مستخدم'

  return (
    <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between shadow-xs relative z-40">
      {/* Title & Version */}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">لوحة التحكم والإدارة</h1>
        <span className="bg-brand-sky/10 text-brand-sky text-xs font-bold px-3 py-1 rounded-full border border-brand-sky/20">
          نسخة 2.1
        </span>
      </div>

      {/* Right Side Actions & Dynamic User Profile */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/news">
          <Button variant="sky" size="sm" className="rounded-xl text-xs gap-1.5 glow-hover">
            <span>+</span>
            <span>إضافة خبر جديد</span>
          </Button>
        </Link>

        {/* Dynamic User Profile Widget with Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 pr-4 border-r border-slate-200 dark:border-slate-800 hover:opacity-90 transition-opacity cursor-pointer text-right"
          >
            {/* Avatar Circle */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-blue via-brand-sky to-brand-cyan text-white flex items-center justify-center font-black text-sm shadow-md ring-2 ring-brand-sky/30">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                <span>{initialLetter}</span>
              )}
            </div>

            {/* Name & Role */}
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1">
                <span>{user?.name || 'محمد الأسود'}</span>
                <span className="text-[10px] text-slate-400">▾</span>
              </p>
              <p className="text-[10px] text-brand-sky font-semibold" dir="ltr">
                {user?.email || 'M.Alaswed@nsr.ly'}
              </p>
            </div>
          </button>

          {/* Interactive Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute left-0 mt-3 w-72 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              {/* User Overview */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 space-y-1">
                <p className="text-xs font-black text-slate-900 dark:text-white">{user?.name || 'محمد الأسود'}</p>
                <p className="text-[11px] text-brand-sky font-semibold" dir="ltr">
                  {user?.email || 'M.Alaswed@nsr.ly'}
                </p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-brand-blue/10 text-brand-cyan text-[10px] font-bold border border-brand-cyan/30">
                  👑 {roleLabel}
                </span>
              </div>

              {/* Quick Links */}
              <div className="space-y-1 text-xs">
                <Link
                  href="/dashboard/users"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="font-bold">🛡️ وحدة المستخدمين (@nsr.ly)</span>
                  <span>←</span>
                </Link>
                <Link
                  href="/admin/settings"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <span className="font-bold">🔧 إعدادات الحساب والنظام</span>
                  <span>←</span>
                </Link>
              </div>

              {/* Logout Button */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>🚪</span>
                  <span>تسجيل الخروج المباشر</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
