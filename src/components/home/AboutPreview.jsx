import { OWNER_PROFILE } from '../../constants/portfolioData'
import { SectionBadge } from '../common/SectionBadge'

/**
 * Editorial teaser at the foot of the Hero matching the "SOBRE MI" corner
 * of the reference layout and inviting visitors to scroll down.
 */
export function AboutPreview() {
  return (
    <aside
      id="sobre-mi"
      className="mt-14 pt-8 border-t border-ink/10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 max-w-2xl"
    >
      <div className="shrink-0">
        <SectionBadge label={OWNER_PROFILE.aboutBadge} />
      </div>
      <p className="font-serif text-sm text-ink-muted leading-relaxed">
        {OWNER_PROFILE.aboutTeaser}
      </p>
    </aside>
  )
}
