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
  if (offset < 0) {
    return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(-24%)_scale(0.84)_rotateY(8deg)]'
  }
  return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(24%)_scale(0.84)_rotateY(-8deg)]'
}

/**
 * Pure-white Mis Servicios section:
 * - Mobile (<768px): Coverflow center-focus carousel with touch swipe.
 * - Desktop (md+): 3-column grid of tall service cards.
 */
export function ServicesSection() {
  const { title, items } = SERVICES_DATA
  const { activeIndex, next, prev, goTo } = useCarousel(items.length)
  const { ref, isInView } = useInView(0.12)
  const swipeHandlers = useSwipe({
    onSwipeLeft: next,
    onSwipeRight: prev,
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

        {/* Mobile (<768px): Coverflow carousel matching Proyectos and Contenido */}
        <div
          {...swipeHandlers}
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

        {/* Desktop (md+): 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {items.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              isVisible={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
