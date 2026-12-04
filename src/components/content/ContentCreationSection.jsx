import { Fragment, useState } from 'react'
import { CONTENT_CREATION_DATA } from '../../constants/contentCreationData'
import { useCarousel } from '../../hooks/useCarousel'
import { useInView } from '../../hooks/useInView'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useSwipe } from '../../hooks/useSwipe'
import { SectionBadge } from '../common/SectionBadge'
import { AdStripCard } from './AdStripCard'
import { PhoneVideoCard } from './PhoneVideoCard'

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
    return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(-22%)_scale(0.84)_rotateY(8deg)]'
  }
  if (offset === 1) {
    return 'z-10 opacity-65 cursor-pointer [transform:perspective(1000px)_translateX(22%)_scale(0.84)_rotateY(-8deg)]'
  }
  return 'z-0 opacity-0 pointer-events-none [transform:perspective(1000px)_translateX(0%)_scale(0.72)]'
}

/**
 * Creación y edición de contenido y piezas section:
 * - Mobile (<640px): Coverflow center-focus carousel matching Proyectos Académicos.
 * - Tablet/Desktop (sm+): 4-tile Bento Grid interleaving Reels and carousels.
 * Renders only the active viewport layout so video elements are never duplicated.
 */
export function ContentCreationSection() {
  const { title, videos, adStrips } = CONTENT_CREATION_DATA
  const [unmutedId, setUnmutedId] = useState(null)
  const { ref, isInView } = useInView(0.1)
  const isTabletOrDesktop = useMediaQuery('(min-width: 640px)')

  const interleavedItems = [
    { type: 'video', key: videos[0].id, data: videos[0] },
    { type: 'strip', key: adStrips[0].id, data: adStrips[0], intervalMs: 3200 },
    { type: 'video', key: videos[1].id, data: videos[1] },
    { type: 'strip', key: adStrips[1].id, data: adStrips[1], intervalMs: 3800 },
  ]

  const { activeIndex, next, prev, goTo } = useCarousel(interleavedItems.length)
  const swipeHandlers = useSwipe({
    onSwipeLeft: next,
    onSwipeRight: prev,
  })

  const handleToggleSound = (id) => {
    setUnmutedId((current) => (current === id ? null : id))
  }

  return (
    <section
      ref={ref}
      id="contenido"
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

        {!isTabletOrDesktop ? (
          <div
            {...swipeHandlers}
            className={`relative grid items-center py-4 overflow-hidden touch-pan-y transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {interleavedItems.map((item, idx) => {
              const offset = getCoverflowOffset(
                idx,
                activeIndex,
                interleavedItems.length
              )
              const isCenter = offset === 0

              return (
                <div
                  key={item.key}
                  onClick={!isCenter ? () => goTo(idx) : undefined}
                  aria-hidden={!isCenter}
                  className={`col-start-1 row-start-1 w-full max-w-[74%] mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${getMobileSlideClasses(offset)}`}
                >
                  <div className={!isCenter ? 'pointer-events-none' : ''}>
                    {item.type === 'video' ? (
                      <PhoneVideoCard
                        video={item.data}
                        isUnmuted={unmutedId === item.data.id}
                        onToggleSound={() => handleToggleSound(item.data.id)}
                      />
                    ) : (
                      <AdStripCard
                        strip={item.data}
                        intervalMs={item.intervalMs}
                      />
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div
            className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch transition-all duration-700 ease-out ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '120ms' }}
          >
            {videos.map((video, index) => (
              <Fragment key={video.id}>
                <PhoneVideoCard
                  video={video}
                  isUnmuted={unmutedId === video.id}
                  onToggleSound={() => handleToggleSound(video.id)}
                />
                {adStrips[index] && (
                  <AdStripCard
                    strip={adStrips[index]}
                    intervalMs={3200 + index * 600}
                  />
                )}
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
