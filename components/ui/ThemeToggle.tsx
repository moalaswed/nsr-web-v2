'use client'

import { useTheme } from '@/components/providers/ThemeProvider'
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className={cn('w-8 h-8 rounded-lg border border-line shrink-0', className)} />
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={cn('flex items-center justify-center w-8 h-8 rounded-lg border border-line text-fg-2 hover:text-fg hover:bg-raised transition-colors duration-150 ease-standard cursor-pointer shrink-0', className)}
    >
      {isDark ? (
        <Moon className="w-4 h-4" strokeWidth={1.5} aria-hidden />
      ) : (
        <Sun className="w-4 h-4" strokeWidth={1.5} aria-hidden />
      )}
    </button>
  )
}
