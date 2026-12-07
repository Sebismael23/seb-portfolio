'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { ProjectImage } from '@/lib/data'

interface ProjectGalleryProps {
  images?: ProjectImage[]
  accentColor: string
  projectTitle: string
}

export default function ProjectGallery({
  images,
  accentColor,
  projectTitle,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const count = images?.length ?? 0

  const goPrev = useCallback(() => {
    if (count < 2) return
    setActiveIndex((i) => (i - 1 + count) % count)
  }, [count])

  const goNext = useCallback(() => {
    if (count < 2) return
    setActiveIndex((i) => (i + 1) % count)
  }, [count])

  useEffect(() => {
    if (!lightboxOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxOpen, goPrev, goNext])

  // Flexible: 0 images renders nothing at all
  if (!images || count === 0) return null

  const current = images[Math.min(activeIndex, count - 1)]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 }}
      className="mb-12"
      aria-label={`${projectTitle} screenshots`}
    >
      {/* Main stage */}
      <div className="relative group rounded-2xl overflow-hidden border border-border bg-card-bg">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="block w-full aspect-[16/10] bg-surface/40 overflow-hidden cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
          aria-label={`Expand screenshot: ${current.alt}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </button>

        {/* Counter & expand hint */}
        <div className="absolute top-4 right-4 flex items-center gap-2 pointer-events-none">
          {count > 1 && (
            <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-black/70 text-white backdrop-blur-sm">
              {activeIndex + 1} / {count}
            </span>
          )}
          <span className="px-2.5 py-1 text-xs font-mono rounded-full bg-black/70 text-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
            Click to expand
          </span>
        </div>

        {/* Prev / Next arrows (only when 2+ images) */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center backdrop-blur-sm transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100"
            >
              →
            </button>
          </>
        )}
      </div>

      {/* Caption */}
      {current.caption && (
        <p className="mt-3 text-sm text-text-muted text-center">{current.caption}</p>
      )}

      {/* Thumbnail strip (only when 2+ images; scales cleanly from 2 to 10+) */}
      {count > 1 && (
        <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => {
            const isActive = i === activeIndex
            return (
              <button
                key={`${img.src}-${i}`}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View screenshot ${i + 1}: ${img.alt}`}
                className="relative flex-shrink-0 w-28 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all bg-surface/40"
                style={{
                  borderColor: isActive ? accentColor : 'transparent',
                  opacity: isActive ? 1 : 0.6,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            )
          })}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[120] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg transition-colors"
            >
              ✕
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full flex flex-col items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
              {(current.caption || count > 1) && (
                <div className="mt-4 flex items-center gap-4 text-sm text-white/80">
                  {count > 1 && (
                    <button
                      type="button"
                      onClick={goPrev}
                      className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                      ← Prev
                    </button>
                  )}
                  <span className="text-center">
                    {current.caption ?? current.alt}
                    {count > 1 ? ` (${activeIndex + 1}/${count})` : ''}
                  </span>
                  {count > 1 && (
                    <button
                      type="button"
                      onClick={goNext}
                      className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    >
                      Next →
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
