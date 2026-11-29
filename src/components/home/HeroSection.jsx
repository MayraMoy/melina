import { AmbientBackground } from './AmbientBackground'
import { HangingPhone } from './HangingPhone'
import { HeroIdentity } from './HeroIdentity'
import { RoleTimeline } from './RoleTimeline'

/**
 * Responsive Inicio layout:
 * Vertically centered across mobile, tablet, and desktop with Glassmorphism
 * backdrop and hanging red phone on md+ viewports.
 */
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-svh w-full bg-paper overflow-hidden flex flex-col justify-center"
    >
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-[1680px] w-full px-6 sm:px-10 lg:pl-[14%] lg:pr-12 pt-20 pb-12 sm:py-10">
        <HeroIdentity />
        <RoleTimeline />
      </div>

      <HangingPhone />
    </section>
  )
}
