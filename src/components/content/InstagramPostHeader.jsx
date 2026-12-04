import melinaPhoto from '../../assets/logos/logoInstagram.webp'

/**
 * Minimal Instagram-style post header with avatar, handle, and menu dots.
 */
export function InstagramPostHeader({ label }) {
  return (
    <div className="flex items-center justify-between px-2.5 py-2 sm:px-3 sm:py-2.5 bg-[#ffffff] border-b border-ink/8">
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <img
          src={melinaPhoto}
          alt={label}
          draggable={false}
          className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover border border-ink/15 shrink-0"
        />
        <span className="truncate text-[10px] sm:text-[11px] font-semibold text-ink-black tracking-tight">
          {label}
        </span>
      </div>

      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-ink-muted shrink-0"
        aria-hidden="true"
      >
        <circle cx="5" cy="12" r="1.6" />
        <circle cx="12" cy="12" r="1.6" />
        <circle cx="19" cy="12" r="1.6" />
      </svg>
    </div>
  )
}
