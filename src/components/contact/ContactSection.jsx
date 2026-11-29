import { CONTACT_DATA } from '../../constants/contactData'
import { useInView } from '../../hooks/useInView'
import { SectionBadge } from '../common/SectionBadge'

function ChannelIcon({ id }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  )
}

/**
 * Atmospheric Contacto banner featuring full-width landscape photography
 * with a centered frosted Glassmorphism card and direct social channels.
 */
export function ContactSection() {
  const { badge, headline, description, image, imageAlt, channels } =
    CONTACT_DATA
  const { ref, isInView } = useInView(0.12)

  return (
    <section
      ref={ref}
      id="contacto"
      className="relative w-full bg-[#ffffff] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1680px] px-5 sm:px-10 lg:px-[14%]">
        <div
          className={`relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center overflow-hidden rounded-3xl border border-ink/20 shadow-[0_26px_65px_-18px_rgba(72,67,67,0.28)] p-5 sm:p-10 transition-all duration-700 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {/* Full-bleed background photography */}
          <img
            src={image}
            alt={imageAlt}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Soft atmospheric scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/15"
          />

          {/* Centered frosted glassmorphism card */}
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/75 bg-white/85 backdrop-blur-xl px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_18px_45px_-14px_rgba(0,0,0,0.25)]">
            <SectionBadge label={badge} />

            <h2 className="mt-5 font-display text-2xl sm:text-4xl text-ink leading-[1.1]">
              {headline}
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              {channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    channel.variant === 'primary'
                      ? 'inline-flex items-center gap-2.5 rounded-full bg-crimson px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-paper shadow-sm transition-all duration-200 hover:bg-crimson-dark hover:-translate-y-0.5'
                      : 'inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink/35 bg-[#ffffff] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-ink-black transition-all duration-200 hover:border-ink hover:bg-ink hover:text-paper hover:-translate-y-0.5'
                  }
                >
                  <ChannelIcon id={channel.id} />
                  <span>{channel.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
