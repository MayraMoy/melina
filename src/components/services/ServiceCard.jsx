/**
 * Visual-only service card displaying the taller service image cleanly,
 * with an optional editorial text overlay matching the reference hierarchy.
 */
export function ServiceCard({ service, index = 0, isVisible = true, className = '' }) {
  const { overlay } = service

  return (
    <article
      className={`group overflow-hidden rounded-2xl border-[1.5px] border-ink/25 bg-[#ffffff] shadow-[0_18px_45px_-16px_rgba(72,67,67,0.24)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-crimson/45 hover:shadow-[0_24px_55px_-16px_rgba(72,67,67,0.28)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${120 + index * 100}ms` }}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {overlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-5 sm:p-6 text-left text-white select-none">
            <div className="h-[195px] sm:h-[212px] flex flex-col justify-start">
              <div className="h-[58px] sm:h-[64px] flex items-end justify-between gap-2">
                <h3 className="font-title font-extrabold italic text-[1.55rem] sm:text-[1.75rem] lg:text-[1.82rem] leading-[1.02] tracking-tight text-white drop-shadow-sm">
                  {overlay.heading.replace(/^-/, '\u2011')}
                </h3>
                <svg
                  viewBox="0 0 100 100"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-7 w-7 sm:h-8 sm:w-8 text-white shrink-0 mb-0.5"
                >
                  <polygon points="50,4 57,36 82,18 64,43 96,50 64,57 82,82 57,64 50,96 43,64 18,82 36,57 4,50 36,43 18,18 43,36" />
                </svg>
              </div>

              <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] leading-snug text-white/95">
                <strong className="font-bold text-white">{overlay.lead}</strong>{' '}
                <span>{overlay.body}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
