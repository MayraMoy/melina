/**
 * 12-point editorial starburst used as a visual separator on the role timeline.
 */
export function StarburstIcon({ className = 'w-9 h-9 text-ink' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <polygon points="50,2 57,28 74,8 67,34 91,26 73,45 98,50 73,55 91,74 67,66 74,92 57,72 50,98 43,72 26,92 33,66 9,74 27,55 2,50 27,45 9,26 33,34 26,8 43,28" />
    </svg>
  )
}
