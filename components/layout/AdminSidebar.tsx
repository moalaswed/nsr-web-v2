'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const adminNav = [
  { href: '/admin/dashboard', label: 'لوحة التحكم الرئيسية', icon: '📊' },
  { href: '/dashboard/news', label: 'إدارة الأخبار والمقالات', icon: '📰' },
  { href: '/dashboard/projects', label: 'إدارة المشاريع', icon: '🚀' },
  { href: '/dashboard/users', label: 'إدارة المستخدمين', icon: '🛡️' },
  { href: '/admin/media', label: 'مكتبة الوسائط', icon: '🖼️' },
  { href: '/admin/services', label: 'إدارة الخدمات', icon: '⚙️' },
  { href: '/admin/settings', label: 'إعدادات الموقع', icon: '🔧' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen p-6 border-l border-slate-800 flex flex-col justify-between hidden md:flex">
      <div className="space-y-8">
        {/* Brand Header */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue via-brand-sky to-brand-cyan flex items-center justify-center text-white font-extrabold text-xl shadow-lg">
            N
          </div>
          <div>
            <span className="font-bold text-white text-base block">نسر الإدارية</span>
            <span className="text-[10px] text-brand-sky uppercase font-semibold">NSR Admin Panel</span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {adminNav.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/admin/dashboard' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/30'
                    : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Back to Public Site */}
      <div className="pt-6 border-t border-slate-800 space-y-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-slate-400 hover:text-brand-sky transition-colors px-2"
        >
          <span>🌐</span>
          <span>العودة للموقع العام</span>
        </Link>
        <Link
          href="/admin/login"
          className="flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 transition-colors px-2"
        >
          <span>🚪</span>
          <span>تسجيل الخروج</span>
        </Link>
      </div>
    </aside>
  )
}
