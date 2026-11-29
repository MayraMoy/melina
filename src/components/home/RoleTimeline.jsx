import { Fragment } from 'react'
import { PORTFOLIO_ROLES } from '../../constants/portfolioData'
import { StarburstIcon } from '../common/StarburstIcon'
import { RoleNode } from './RoleNode'

/**
 * Responsive role list:
 * - Mobile (<640px): compact side-by-side description row beneath the title, without circles or starbursts.
 * - sm+ (landscape, tablet, desktop): horizontal timeline with circles, starbursts, and connecting line.
 */
export function RoleTimeline() {
  return (
    <div className="relative z-10 mt-3.5 sm:mt-6 md:mt-8 sm:pl-[4.5%] w-full sm:max-w-[480px] md:max-w-[500px] lg:max-w-[720px] xl:max-w-[820px]">
      <div className="relative flex flex-row flex-wrap sm:flex-nowrap items-center sm:items-end justify-start sm:justify-between gap-x-2 gap-y-1.5 sm:gap-3 md:gap-4">
        {PORTFOLIO_ROLES.map((role, index) => (
          <Fragment key={role.id}>
            <RoleNode
              role={role}
              delayMs={280 + index * 160}
              isFirst={index === 0}
            />
            {index < PORTFOLIO_ROLES.length - 1 && (
              <>
                <span
                  aria-hidden="true"
                  className="sm:hidden text-[9.5px] text-ink-muted select-none animate-item-reveal"
                  style={{ animationDelay: `${360 + index * 160}ms` }}
                >
                  /
                </span>
                <div
                  aria-hidden="true"
                  className="hidden sm:block relative z-10 sm:-mb-1.5 md:-mb-1.5 lg:-mb-2 shrink-0 animate-item-reveal"
                  style={{ animationDelay: `${360 + index * 160}ms` }}
                >
                  <StarburstIcon className="sm:h-10 sm:w-10 md:h-12 md:w-12 lg:h-16 lg:w-16 xl:h-[74px] xl:w-[74px] text-ink" />
                </div>
              </>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
