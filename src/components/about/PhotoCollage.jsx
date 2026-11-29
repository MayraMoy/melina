import { ABOUT_DATA } from '../../constants/aboutData'

/**
 * Single editorial portrait frame displayed on the left side of Sobre mí,
 * animating in smoothly when the section enters the viewport.
 */
export function PhotoCollage({ isVisible = true }) {
  const { photo } = ABOUT_DATA

  return (
    <figure
      className={`relative mx-auto max-w-sm lg:max-w-md bg-white p-2.5 sm:p-3 shadow-[0_16px_40px_-14px_rgba(72,67,67,0.2)] border border-ink/8 transition-all duration-700 ease-out hover:-translate-y-1 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
      }`}
    >
      <div className="aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#f8f3f1] via-[#f3ede9] to-[#efe9f4] flex items-center justify-center">
        {photo.src ? (
          <img
            src={photo.src}
            alt={photo.alt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-ink/35 select-none">
            <span className="font-display italic text-4xl text-crimson/45">
              {photo.label}
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em]">
              Foto principal
            </span>
          </div>
        )}
      </div>
    </figure>
  )
}
