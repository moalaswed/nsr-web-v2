'use client'

import { useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { X, ZoomIn } from 'lucide-react'
import { getMediaUrl } from '@/lib/utils'
import { lockPageScroll } from '@/components/providers/SmoothScrollProvider'

interface NewsGalleryViewerProps {
  coverImage?: string
  images?: string[]
  title: string
}

export function NewsGalleryViewer({ coverImage, images = [], title }: NewsGalleryViewerProps) {
  // Combine cover image with additional gallery images, normalizing legacy paths
  const allImages = [
    ...(coverImage ? [getMediaUrl(coverImage)] : []),
    ...images.filter((img) => img !== coverImage).map((img) => getMediaUrl(img)),
  ]

  const isEn = useLocale() === 'en'
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const openRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // While the lightbox is open: freeze the page, close on Escape, keep focus inside,
  // and hand focus back to the enlarge button afterwards
  useEffect(() => {
    if (!isLightboxOpen) return
    const unlockScroll = lockPageScroll()
    const opener = openRef.current
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
      opener?.focus()
    }
  }, [isLightboxOpen])

  if (allImages.length === 0) return null

  const currentImage = allImages[activeIndex] || allImages[0]

  return (
    <div className="space-y-4">
      {/* Featured Main Image Container */}
      <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-line bg-raised">
        <img
          src={currentImage}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Expand / Lightbox Overlay Trigger */}
        <button
          ref={openRef}
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute bottom-4 end-4 h-10 sm:h-8 px-3 rounded-lg bg-black/70 hover:bg-black/85 text-white text-xs flex items-center gap-1.5 transition-colors duration-150 ease-standard cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" strokeWidth={1.5} aria-hidden />
          <span>{isEn ? 'Enlarge' : 'تكبير الصورة'}</span>
        </button>

        {/* Image Counter Badge */}
        {allImages.length > 1 && (
          <div className="absolute top-4 start-4 px-2 py-1 rounded-md bg-black/70 text-white text-xs tabular-nums">
            <bdi dir="ltr">{activeIndex + 1} / {allImages.length}</bdi>
          </div>
        )}
      </div>

      {/* Gallery Thumbnails Strip (if more than 1 image) */}
      {allImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {allImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`${idx + 1}`}
                aria-current={activeIndex === idx ? 'true' : undefined}
                className={`relative flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-[border-color,opacity] duration-150 ease-standard cursor-pointer ${
                  activeIndex === idx
                    ? 'border-accent'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          data-lenis-prevent
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 pt-16"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close button pinned to the viewport corner, so it stays on screen
              whatever the image size or phone orientation */}
          <button
            ref={closeRef}
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label={isEn ? 'Close' : 'إغلاق'}
            className="fixed top-[max(1rem,env(safe-area-inset-top))] end-4 z-10 text-white bg-white/10 hover:bg-white/20 w-11 h-11 rounded-lg flex items-center justify-center transition-colors duration-150 ease-standard"
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden />
          </button>
          <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
            <img
              src={currentImage}
              alt={title}
              className="max-h-full max-w-full object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  )
}
