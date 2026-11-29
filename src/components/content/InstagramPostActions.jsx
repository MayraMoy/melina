import { useState } from 'react'

/**
 * Minimal Instagram-style post action bar (like, comment, share, bookmark).
 */
export function InstagramPostActions() {
  const [liked, setLiked] = useState(false)

  return (
    <div className="flex items-center justify-between px-2.5 py-2 sm:px-3 sm:py-2.5 bg-[#ffffff] border-t border-ink/8">
      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => setLiked((prev) => !prev)}
          aria-label={liked ? 'Quitar me gusta' : 'Me gusta'}
          className="text-ink-black hover:text-crimson transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill={liked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.8"
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 ${
              liked ? 'text-crimson scale-110' : ''
            }`}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 20.5s-7.5-4.6-9.5-9C1 7.8 3.3 4.5 6.8 4.5c2 0 3.7 1.1 5.2 2.9 1.5-1.8 3.2-2.9 5.2-2.9 3.5 0 5.8 3.3 4.3 7-2 4.4-9.5 9-9.5 9z"
            />
          </svg>
        </button>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-ink-black"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.4-4.2-1L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5z"
          />
        </svg>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-ink-black"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"
          />
        </svg>
      </div>

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-ink-black"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"
        />
      </svg>
    </div>
  )
}
