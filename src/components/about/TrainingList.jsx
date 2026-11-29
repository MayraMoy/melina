import { ABOUT_DATA } from '../../constants/aboutData'
import { StarburstIcon } from '../common/StarburstIcon'

/**
 * Unboxed CAPACITACIÓN list directly on the white canvas,
 * revealing item by item when scrolled into view.
 */
export function TrainingList({ isVisible = true }) {
  return (
    <div>
      <div
        className={`flex items-center gap-3 transition-all duration-600 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '220ms' }}
      >
        <StarburstIcon className="h-9 w-9 sm:h-10 sm:w-10 text-ink shrink-0" />
        <h2 className="font-title font-bold text-xl sm:text-2xl tracking-[0.02em] uppercase text-ink">
          {ABOUT_DATA.trainingTitle}
        </h2>
      </div>

      <ul className="mt-2.5 pl-12 space-y-1 text-sm sm:text-[15px] text-ink-black leading-snug">
        {ABOUT_DATA.trainings.map((item, index) => (
          <li
            key={item}
            className={`transition-all duration-500 ease-out ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-3'
            }`}
            style={{ transitionDelay: `${280 + index * 70}ms` }}
          >
            -{item}
          </li>
        ))}
      </ul>
    </div>
  )
}
