/**
 * Purely decorative role item:
 * - Mobile (<640px): compact text-only inline label without circle ornament.
 * - sm+: label above decorative #484343 circle; when isFirst is true, the
 *   horizontal timeline track originates from the exact center of its circle.
 */
export function RoleNode({ role, delayMs = 0, isFirst = false }) {
  return (
    <div
      className="relative flex flex-col items-start sm:items-center text-left sm:text-center select-none animate-item-reveal"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <span className="sm:mb-3 text-[9.5px] sm:text-[10px] md:text-[11px] lg:text-[14px] xl:text-[20px] font-normal uppercase tracking-[0.04em] sm:tracking-[0.02em] text-ink-black whitespace-nowrap leading-none">
        {role.label}
      </span>

      <span className="relative hidden sm:flex items-center justify-center shrink-0">
        {isFirst && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-y-1/2 w-[81vw] md:w-[77vw] lg:w-[70vw] xl:w-[1060px] max-w-[1060px] h-[3px] bg-ink"
          />
        )}
        <span
          aria-hidden="true"
          className="relative z-10 block sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-12 lg:w-12 xl:h-14 xl:w-14 rounded-full bg-ink"
        />
      </span>
    </div>
  )
}
