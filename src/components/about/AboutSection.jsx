import { useInView } from '../../hooks/useInView'
import { AboutBio } from './AboutBio'
import { PhotoCollage } from './PhotoCollage'
import { SkillsList } from './SkillsList'
import { TrainingList } from './TrainingList'

/**
 * Pure-white Sobre mí section:
 * Single portrait photo on the left, bio, training, and skills on the right,
 * animated smoothly when scrolled into view.
 */
export function AboutSection() {
  const { ref, isInView } = useInView(0.15)

  return (
    <section
      ref={ref}
      id="sobre-mi"
      className="relative w-full bg-[#ffffff] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-[14%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <PhotoCollage isVisible={isInView} />
          </div>

          <div className="lg:col-span-7 space-y-10">
            <AboutBio isVisible={isInView} />
            <div className="space-y-6">
              <TrainingList isVisible={isInView} />
              <SkillsList isVisible={isInView} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
