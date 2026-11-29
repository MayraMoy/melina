/**
 * Editorial section tag inspired by the portfolio's "SOBRE MI" badge,
 * pairing an italic serif initial with crisp uppercase sans lettering.
 */
export function SectionBadge({ label, className = '' }) {
  const firstLetter = label.charAt(0)
  const restOfLabel = label.slice(1)

  return (
    <span
      className={`inline-flex items-baseline bg-badge px-3 py-1 text-paper tracking-[0.08em] sm:tracking-[0.14em] uppercase text-xs sm:text-base font-medium select-none ${className}`}
    >
      <span className="font-display italic text-lg sm:text-2xl leading-none mr-0.5 normal-case">
        {firstLetter}
      </span>
      <span>{restOfLabel}</span>
    </span>
  )
}
