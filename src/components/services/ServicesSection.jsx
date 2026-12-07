import { useState } from 'react'
import { SERVICES_DATA } from '../../constants/servicesData'
import { useCarousel } from '../../hooks/useCarousel'
import { useInView } from '../../hooks/useInView'
import { useSwipe } from '../../hooks/useSwipe'
import { SectionBadge } from '../common/SectionBadge'
import { ServiceCard } from './ServiceCard'

function getCoverflowOffset(index, activeIndex, total) {
  let offset = (index - activeIndex + total) % total
  if (offset > total / 2) {
    offset -= total
  }
  return offset
}

function getMobileSlideClasses(offset) {
  if (offset === 0) {
    return 'z-20 opacity-100 [transform:perspective(1000px)_translateX(0%)_scale(1)_rotateY(0deg)]'
  }
  if (offset === -1) {
    return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(-24%)_scale(0.84)_rotateY(8deg)]'
  }
  if (offset === 1) {
    return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(24%)_scale(0.84)_rotateY(-8deg)]'
  }
  return 'z-0 opacity-0 pointer-events-none [transform:perspective(1000px)_translateX(0%)_scale(0.72)]'
}

const VISIBLE_DESKTOP_CARDS = 3

/**
 * Pure-white Mis Servicios section:
 * - Mobile (<768px): Coverflow center-focus carousel with touch swipe.
 * - Desktop (md+): 3-visible / 2-hidden horizontal sliding carousel.
 */
export function ServicesSection() {
  const { title, items } = SERVICES_DATA
  const { activeIndex, next, prev, goTo } = useCarousel(items.length)
  const [desktopIndex, setDesktopIndex] = useState(0)
  const { ref, isInView } = useInView(0.12)

  const maxDesktopIndex = Math.max(0, items.length - VISIBLE_DESKTOP_CARDS)

  const nextDesktop = () => {
    setDesktopIndex((current) => Math.min(current + 1, maxDesktopIndex))
  }

  const prevDesktop = () => {
    setDesktopIndex((current) => Math.max(current - 1, 0))
  }

  const mobileSwipeHandlers = useSwipe({
    onSwipeLeft: next,
    onSwipeRight: prev,
  })

  const desktopSwipeHandlers = useSwipe({
    onSwipeLeft: nextDesktop,
    onSwipeRight: prevDesktop,
  })

  return (
    <section
      ref={ref}
      id="servicios"
      className="relative w-full bg-[#ffffff] py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-10 lg:px-[14%]">
        <div
          className={`text-center mb-8 sm:mb-14 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <SectionBadge label={title} />
        </div>

        {/* Mobile (<768px): Coverflow carousel */}
        <div
          {...mobileSwipeHandlers}
          className={`md:hidden relative grid items-center py-4 overflow-hidden touch-pan-y transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {items.map((service, index) => {
            const offset = getCoverflowOffset(index, activeIndex, items.length)
            const isCenter = offset === 0

            return (
              <div
                key={service.id}
                onClick={!isCenter ? () => goTo(index) : undefined}
                aria-hidden={!isCenter}
                className={`col-start-1 row-start-1 w-full max-w-[74%] mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${getMobileSlideClasses(offset)}`}
              >
                <ServiceCard service={service} isVisible={isInView} />
              </div>
            )
          })}
        </div>

        {/* Desktop (md+): 3 visible cards, 2 hidden off-screen sliding smoothly */}
        <div
          {...desktopSwipeHandlers}
          className={`hidden md:block max-w-5xl mx-auto transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="overflow-hidden py-3 px-1">
            <div
              className="flex gap-5 lg:gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(calc(-${desktopIndex} * ((100% + 1.5rem) / 3)))`,
              }}
            >
              {items.map((service, index) => (
                <div
                  key={service.id}
                  className="w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-3rem)/3)] shrink-0"
                >
                  <ServiceCard
                    service={service}
                    index={index}
                    isVisible={isInView}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Desktop slide controls */}
          <div className="mt-6 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-2">
              {Array.from({ length: maxDesktopIndex + 1 }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDesktopIndex(idx)}
                  aria-label={`Mostrar grupo de servicios ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === desktopIndex
                      ? 'w-7 bg-crimson'
                      : 'w-2 bg-ink/25 hover:bg-ink/50'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={prevDesktop}
                disabled={desktopIndex === 0}
                aria-label="Servicios anteriores"
                className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-ink/55 bg-[#ffffff] text-ink shadow-sm transition-all hover:border-crimson hover:bg-crimson hover:text-white disabled:border-ink/25 disabled:text-ink/40 disabled:bg-ink/[0.04] disabled:shadow-none disabled:pointer-events-none cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4.5 w-4.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                type="button"
                onClick={nextDesktop}
                disabled={desktopIndex === maxDesktopIndex}
                aria-label="Siguientes servicios"
                className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-ink/55 bg-[#ffffff] text-ink shadow-sm transition-all hover:border-crimson hover:bg-crimson hover:text-white disabled:border-ink/25 disabled:text-ink/40 disabled:bg-ink/[0.04] disabled:shadow-none disabled:pointer-events-none cursor-pointer"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4.5 w-4.5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
