'use client'

import { useState } from 'react'

interface NewsGalleryViewerProps {
  coverImage?: string
  images?: string[]
  title: string
}

export function NewsGalleryViewer({ coverImage, images = [], title }: NewsGalleryViewerProps) {
  // Combine cover image with additional gallery images
  const allImages = [
    ...(coverImage ? [coverImage] : []),
    ...images.filter((img) => img !== coverImage),
  ]

  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  if (allImages.length === 0) return null

  const currentImage = allImages[activeIndex] || allImages[0]

  return (
    <div className="space-y-4">
      {/* Featured Main Image Container */}
      <div className="relative w-full h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-950 group">
        <img
          src={currentImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Expand / Lightbox Overlay Trigger */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-950 text-white text-xs font-bold backdrop-blur-md border border-slate-700/80 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>🔍</span>
          <span>تكبير الصورة</span>
        </button>

        {/* Image Counter Badge */}
        {allImages.length > 1 && (
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-slate-950/80 text-brand-sky text-xs font-bold backdrop-blur-md border border-slate-700/80">
            {activeIndex + 1} / {allImages.length}
          </div>
        )}
      </div>

      {/* Gallery Thumbnails Strip (if more than 1 image) */}
      {allImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {allImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'border-brand-sky ring-4 ring-brand-sky/20 scale-105'
                    : 'border-slate-300 dark:border-slate-800 opacity-60 hover:opacity-100'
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
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full flex items-center justify-center">
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute -top-12 right-0 text-white text-xl font-bold bg-slate-800 hover:bg-slate-700 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>
            <img
              src={currentImage}
              alt={title}
              className="max-h-[85vh] max-w-full object-contain rounded-2xl border border-slate-800 shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  )
}
