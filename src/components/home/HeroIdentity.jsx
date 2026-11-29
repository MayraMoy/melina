import { OWNER_PROFILE } from '../../constants/portfolioData'

/**
 * PORTFOLIO title using Agrandir Bold (#484343),
 * choreographed to reveal smoothly right before the role timeline.
 */
export function HeroIdentity() {
  return (
    <div className="relative z-10">
      <p
        className="text-[11px] sm:text-xs font-normal uppercase tracking-[0.22em] text-ink-muted mb-1.5 animate-item-reveal"
        style={{ animationDelay: '0ms' }}
      >
        {OWNER_PROFILE.fullName}
      </p>

      <h1
        className="font-title font-bold not-italic tracking-[0em] text-ink text-[clamp(2.6rem,11.8vw,3.5rem)] sm:text-[clamp(3rem,7.8vw,140px)] leading-[0.98] select-none animate-title-reveal"
        style={{
          animationDelay: '120ms',
          fontKerning: 'normal',
          fontFeatureSettings: '"liga" off, "clig" off, "calt" off',
          textRendering: 'geometricprecision',
        }}
      >
        {OWNER_PROFILE.heroTitle}
      </h1>
    </div>
  )
}
