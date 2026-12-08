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

