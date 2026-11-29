import { ABOUT_DATA } from '../../constants/aboutData'
import { SectionBadge } from '../common/SectionBadge'

/**
 * Editorial bio block displaying the exact SOBRE MI badge and paragraph
 * with a staggered entrance when scrolled into view.
 */
export function AboutBio({ isVisible = true }) {
  return (
    <div
      className={`transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      }`}
      style={{ transitionDelay: '120ms' }}
    >
      <SectionBadge label={ABOUT_DATA.badge} />

      <p className="mt-6 text-sm sm:text-base leading-relaxed text-ink-black max-w-lg">
        {ABOUT_DATA.bioParts.map((part, idx) =>
          part.bold ? (
            <strong key={idx} className="font-bold text-ink-black">
              {part.text}
            </strong>
          ) : (
            <span key={idx}>{part.text}</span>
          )
        )}
      </p>
    </div>
  )
}
