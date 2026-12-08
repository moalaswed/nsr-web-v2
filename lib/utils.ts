import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Normalizes media URLs ensuring legacy /uploads/ paths are routed to /api/uploads/
 */
export function getMediaUrl(url: string | undefined | null): string {
  if (!url) return ''
  if (url.startsWith('/uploads/')) {
    return `/api${url}`
  }
  return url
}

const WORDS_PER_MINUTE = 200

/**
 * Estimated reading time of an article, worked out from its text
 * (about 200 words a minute, never less than one minute)
 */
export function getReadingTime(text: string | undefined | null, isEn: boolean): string {
  const words = (text || '').trim().split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))

  if (isEn) return minutes === 1 ? '1 min read' : `${minutes} mins read`

  // Arabic number agreement: 1 دقيقة, 2 دقيقتان, 3–10 دقائق, 11+ دقيقة
  if (minutes === 1) return 'دقيقة واحدة'
  if (minutes === 2) return 'دقيقتان'
  if (minutes <= 10) return `${minutes} دقائق`
  return `${minutes} دقيقة`
}

