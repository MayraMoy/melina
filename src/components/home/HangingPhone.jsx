import hangingPhoneImg from '../../assets/hanging-phone.png'
import { OWNER_PROFILE } from '../../constants/portfolioData'

/**
 * Purely decorative hanging red telephone asset with a gentle cord bounce animation,
 * hidden on mobile (<768px) and visible from tablet/desktop (md+) upward.
 */
export function HangingPhone() {
  return (
    <div className="pointer-events-none hidden md:block absolute top-16 md:-right-4 lg:right-[13%] xl:right-[15%] z-30 select-none">
      <img
        src={hangingPhoneImg}
        alt={OWNER_PROFILE.phoneAlt}
        draggable={false}
        className="animate-phone-bounce md:h-[76svh] lg:h-[86svh] w-auto object-contain"
      />
    </div>
  )
}
