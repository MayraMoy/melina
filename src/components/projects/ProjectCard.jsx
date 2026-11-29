/**
 * Individual editorial project slide using a responsive 3D Coverflow center-focus pattern:
 * - Mobile (<640px): compact card height and tighter side peek so nothing clips awkwardly.
 * - Tablet/Desktop (sm+): full 3D perspective Coverflow with 66% center focus.
 */
export function ProjectCard({ project, offset, onBringToCenter }) {
  const isCenter = offset === 0

  const positionClasses =
    offset === 0
      ? 'z-20 opacity-100 [transform:perspective(1200px)_translateX(0%)_scale(1)_rotateY(0deg)]'
      : offset < 0
        ? 'z-10 opacity-70 hover:opacity-95 cursor-pointer [transform:perspective(1200px)_translateX(-12%)_scale(0.88)_rotateY(5deg)] sm:[transform:perspective(1200px)_translateX(-34%)_scale(0.82)_rotateY(10deg)] lg:[transform:perspective(1200px)_translateX(-38%)_scale(0.82)_rotateY(10deg)]'
        : 'z-10 opacity-70 hover:opacity-95 cursor-pointer [transform:perspective(1200px)_translateX(12%)_scale(0.88)_rotateY(-5deg)] sm:[transform:perspective(1200px)_translateX(34%)_scale(0.82)_rotateY(-10deg)] lg:[transform:perspective(1200px)_translateX(38%)_scale(0.82)_rotateY(-10deg)]'

  return (
    <article
      onClick={!isCenter ? onBringToCenter : undefined}
      aria-hidden={!isCenter}
      className={`col-start-1 row-start-1 w-full max-w-[88%] sm:max-w-[70%] lg:max-w-[66%] mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${positionClasses}`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden rounded-2xl sm:rounded-3xl transition-all duration-300 ${
          isCenter
            ? 'border-[1.5px] border-ink/40 bg-[#ffffff] shadow-[0_24px_60px_-16px_rgba(72,67,67,0.32)]'
            : 'border border-ink/30 bg-[#f3f0ed] shadow-[0_14px_34px_-16px_rgba(72,67,67,0.2)]'
        }`}
      >
        {/* Full-bleed visual showcase */}
        <div
          className={`group lg:col-span-7 relative h-[190px] sm:h-[280px] lg:h-auto lg:min-h-[370px] overflow-hidden flex items-center justify-center ${
            project.stageBg ?? 'bg-[#f6f4f2]'
          }`}
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div
              className={`h-full w-full bg-gradient-to-br ${project.previewTheme.bg} p-6 sm:p-8 flex flex-col justify-between select-none`}
            >
              <span
                className={`text-[11px] font-medium uppercase tracking-[0.2em] opacity-75 ${project.previewTheme.accentText}`}
              >
                {project.category}
              </span>
              <div>
                <p
                  className={`font-title font-bold text-2xl sm:text-4xl tracking-tight ${project.previewTheme.accentText}`}
                >
                  {project.title}
                </p>
                <p
                  className={`mt-1 text-xs sm:text-sm opacity-80 ${project.previewTheme.accentText}`}
                >
                  {project.previewTheme.tagline}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Project details & CTAs */}
        <div className="lg:col-span-5 flex flex-col justify-center p-5 sm:p-7 lg:p-8">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
            {project.category}
          </p>

          <h3 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.08] text-ink">
            {project.title}
          </h3>

          <div className="mt-2.5 sm:mt-3 h-[2px] w-10 sm:w-12 bg-crimson/70" aria-hidden="true" />

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm leading-relaxed text-ink-muted">
            {project.description}
          </p>

          <div
            className={`mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 ${
              !isCenter ? 'pointer-events-none' : ''
            }`}
          >
            {project.actions.map((action) => (
              <a
                key={action.id}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isCenter ? 0 : -1}
                className={
                  action.variant === 'dark'
                    ? 'inline-flex items-center justify-center rounded-full bg-ink px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-paper transition-all duration-200 hover:bg-crimson hover:-translate-y-0.5'
                    : 'inline-flex items-center justify-center rounded-full border border-ink/40 bg-[#f6f4f2] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold text-ink-black transition-all duration-200 hover:border-crimson hover:text-crimson hover:-translate-y-0.5'
                }
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
