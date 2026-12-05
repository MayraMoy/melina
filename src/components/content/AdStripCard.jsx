import { useEffect, useState } from 'react'
import { CONTENT_CREATION_DATA } from '../../constants/contentCreationData'
import { useCarousel } from '../../hooks/useCarousel'
import { InstagramPostActions } from './InstagramPostActions'
import { InstagramPostHeader } from './InstagramPostHeader'

/**
 * Instagram-style Carousel post card (1-4 or 5-8):
 * Auto-advances through its 4 slides, pauses on hover, and supports arrow/dot navigation.
 */
export function AdStripCard({ strip, intervalMs = 3200 }) {
  const { activeIndex, next, prev, goTo } = useCarousel(strip.images.length)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return undefined

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return undefined

    const timer = window.setInterval(next, intervalMs)
    return () => window.clearInterval(timer)
  }, [isPaused, next, intervalMs])

  return (
    <article
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="group flex flex-col w-full overflow-hidden rounded-2xl border-[1.5px] border-ink/25 bg-[#ffffff] shadow-[0_20px_50px_-18px_rgba(72,67,67,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-crimson/50"
    >
      <InstagramPostHeader label={CONTENT_CREATION_DATA.instagramHandle} />

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1e152a]">
        {/* Sliding track */}
        <div
          className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {strip.images.map((img) => (
            <div key={img.alt} className="h-full w-full shrink-0">
              <img
                src={img.src}
                alt={img.alt}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Instagram-style slide counter pill */}
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
          {activeIndex + 1}/{strip.images.length}
        </span>

        {/* Prev / Next buttons (desktop hover only; mobile uses touch swipe) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Imagen anterior"
          className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-crimson cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Siguiente imagen"
          className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-crimson cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide indicator dots */}
        <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1">
          {strip.images.map((img, idx) => (
            <button
              key={img.alt}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Ir a lámina ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      <InstagramPostActions />
    </article>
  )
}
