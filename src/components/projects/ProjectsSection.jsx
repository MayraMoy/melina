import { PROJECTS_SECTION } from '../../constants/projectsData'
import { useCarousel } from '../../hooks/useCarousel'
import { useInView } from '../../hooks/useInView'
import { useSwipe } from '../../hooks/useSwipe'
import { SectionBadge } from '../common/SectionBadge'
import { ProjectCard } from './ProjectCard'

function getRelativeOffset(index, activeIndex, total) {
  let offset = (index - activeIndex + total) % total
  if (offset > total / 2) {
    offset -= total
  }
  return offset
}

/**
 * Pure-white Proyectos Académicos section with SectionBadge consistency and a
 * center-focus carousel controlled by clicking adjacent cards or swiping on touch devices.
 */
export function ProjectsSection() {
  const { items, title } = PROJECTS_SECTION
  const { activeIndex, next, prev, goTo } = useCarousel(items.length)
  const { ref, isInView } = useInView(0.12)
  const swipeHandlers = useSwipe({
    onSwipeLeft: next,
    onSwipeRight: prev,
  })

  return (
    <section
      ref={ref}
      id="proyectos"
      className="relative w-full bg-[#ffffff] py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-10 lg:px-[14%]">
        <div
          className={`mb-8 sm:mb-12 text-center transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          <SectionBadge label={title} />
        </div>

        {/* Center-focus carousel stage framed within page margins */}
        <div
          {...swipeHandlers}
          className={`relative grid items-center py-4 sm:py-6 overflow-hidden touch-pan-y transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '140ms' }}
        >
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              offset={getRelativeOffset(index, activeIndex, items.length)}
              onBringToCenter={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
