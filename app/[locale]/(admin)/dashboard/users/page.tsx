'use client'

import { useState, useEffect, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { UserItem, getUsersAction, createUserAction, deleteUserAction } from '@/app/actions/users'
import { UserForm } from '@/components/admin/UserForm'
import { Button } from '@/components/ui/Button'
import { InputDark } from '@/components/ui/Input'

export default function UserManagementPage() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [users, setUsers] = useState<UserItem[]>([])
  const [search, setSearch] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [alertError, setAlertError] = useState('')

  const loadUsers = async () => {
    setLoading(true)
    try {
      const data = await getUsersAction()
      setUsers(data || [])
    } catch (err) {
      console.error('Failed to load users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleAddUser = async (userData: { name: string; email: string; password: string; role: 'SUPER_ADMIN' | 'ADMIN' }) => {
    setAlertError('')
    const res = await createUserAction(userData)
    if (res.success && res.user) {
      await loadUsers()
      startTransition(() => {
        router.refresh()
      })
      setIsFormOpen(false)
    } else {
      setAlertError(res.error || 'فشل في إنشاء حساب المدير الجديد.')
    }
  }

  const handleDeleteUser = async (id: string) => {
    setAlertError('')
    if (confirm('هل أنت تأكد من رغبتك في حذف حساب هذا المدير؟')) {
      const res = await deleteUserAction(id)
      if (res.success) {
        setUsers((prev) => prev.filter((u) => u.id !== id))
        startTransition(() => {
          router.refresh()
        })
      } else {
        setAlertError(res.error || 'فشل في حذف حساب المدير')
      }
    }
  }

  const filteredUsers = users.filter(
    (u) => u.name.includes(search) || u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 p-2 sm:p-4">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl shadow-xl border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/20 text-brand-sky text-xs font-bold mb-2">
            <span>🛡️ إدارة حسابات المسؤولين</span>
          </div>
          <h1 className="text-2xl font-black">إدارة المستخدمين وصلاحيات المسؤولين</h1>
          <p className="text-xs text-slate-400 mt-1">
            إضافة وإدارة مديري النظام مع حماية الصلاحيات الإدارية المعتمدة.
          </p>
        </div>

        <Button onClick={() => setIsFormOpen(true)} variant="sky" size="md" className="glow-hover rounded-xl text-xs gap-2">
          <span>+</span>
          <span>إضافة مدير جديد</span>
        </Button>
      </div>

      {/* Alert Banner if any */}
      {alertError && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-between">
          <span>⚠️ {alertError}</span>
          <button onClick={() => setAlertError('')} className="text-rose-400 hover:text-white">✕</button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="glass-card-dark bg-slate-900/90 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-400 font-semibold">
          عدد الحسابات المسجلة: <span className="text-brand-sky font-bold">{users.length} مدير</span>
        </div>

        <div className="w-full md:w-72">
          <InputDark
            placeholder="بحث بالاسم أو البريد الإلكتروني..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-xs"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-card-dark bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold border-b border-slate-800">
              <tr>
                <th className="p-4">الاسم الكامل</th>
                <th className="p-4">البريد الإلكتروني Official</th>
                <th className="p-4">الصلاحية (Role)</th>
                <th className="p-4">تاريخ الإضافة</th>
                <th className="p-4 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading || isPending ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">
                    جاري تحميل قائمة المستخدمين...
                  </td>
                </tr>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-white flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full bg-brand-blue/30 text-brand-sky flex items-center justify-center text-xs font-black">
                          {user.name[0]}
                        </span>
                        <span>{user.name}</span>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-brand-sky" dir="ltr">
                      {user.email}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                          user.role === 'SUPER_ADMIN'
                            ? 'bg-brand-blue/20 text-brand-cyan border border-brand-cyan/30'
                            : 'bg-slate-800 text-slate-300 border border-slate-700'
                        }`}
                      >
                        {user.role === 'SUPER_ADMIN' ? '👑 رئيس المسؤولين (Super Admin)' : '👤 مدير نظام (Admin)'}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400">{user.createdAt}</td>
                    <td className="p-4 text-center">
                      {user.role !== 'SUPER_ADMIN' ? (
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          حذف 🗑️
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 italic">محمي</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    لا توجد حسابات مسجلة في قاعدة البيانات
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Render User Form Modal */}
      {isFormOpen && (
        <UserForm
          onSave={handleAddUser}
          onCancel={() => {
            setIsFormOpen(false)
            setAlertError('')
          }}
        />
      )}
    </div>
  )
}
