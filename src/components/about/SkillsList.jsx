import { ABOUT_DATA } from '../../constants/aboutData'
import { StarburstIcon } from '../common/StarburstIcon'
import { SkillIcon } from './SkillIcon'

/**
 * HABILIDADES list presented as clean editorial pill-chips pairing
 * each real application logo with its visible name, revealed sequentially.
 */
export function SkillsList({ isVisible = true }) {
  return (
    <div>
      <div
        className={`flex items-center gap-3 transition-all duration-600 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '420ms' }}
      >
        <StarburstIcon className="h-9 w-9 sm:h-10 sm:w-10 text-ink shrink-0" />
        <h2 className="font-title font-bold text-xl sm:text-2xl tracking-[0.02em] uppercase text-ink">
          {ABOUT_DATA.skillsTitle}
        </h2>
      </div>

      <ul className="mt-3.5 pl-12 flex flex-wrap items-center gap-2.5">
        {ABOUT_DATA.skills.map((skill, index) => (
          <li
            key={skill.id}
            className={`inline-flex items-center gap-2.5 rounded-full border border-ink/35 bg-[#faf8f6] px-3 py-1.5 pr-4 shadow-[0_2px_10px_-3px_rgba(72,67,67,0.14)] transition-all duration-500 ease-out hover:border-crimson hover:-translate-y-0.5 ${
              isVisible
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-3 scale-95'
            }`}
            style={{ transitionDelay: `${480 + index * 60}ms` }}
          >
            <SkillIcon logo={skill.logo} name={skill.name} />
            <span className="text-xs sm:text-[13px] font-medium text-ink-black whitespace-nowrap">
              {skill.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
