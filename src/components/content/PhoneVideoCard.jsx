import { useEffect, useRef } from 'react'
import { CONTENT_CREATION_DATA } from '../../constants/contentCreationData'
import { InstagramPostActions } from './InstagramPostActions'
import { InstagramPostHeader } from './InstagramPostHeader'

/**
 * Instagram-style Reel post card:
 * Autoplays muted in loop immediately and lets visitors toggle sound on click.
 * Avoids backdrop-blur overlays over the video to prevent GPU compositor blackouts.
 */
export function PhoneVideoCard({ video, isUnmuted, onToggleSound }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    el.muted = !isUnmuted
    el.play().catch(() => {
      // Ignore autoplay restriction if browser requires user gesture
    })
  }, [isUnmuted])

  return (
    <article className="flex flex-col w-full overflow-hidden rounded-2xl border-[1.5px] border-ink/25 bg-[#ffffff] shadow-[0_20px_50px_-18px_rgba(72,67,67,0.24)] transition-all duration-300 hover:-translate-y-1 hover:border-crimson/50">
      <InstagramPostHeader label={CONTENT_CREATION_DATA.instagramHandle} />

      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141211]">
        <video
          ref={videoRef}
          src={video.videoSrc}
          autoPlay
          muted={!isUnmuted}
          loop
          playsInline
          preload="auto"
          onClick={onToggleSound}
          className="h-full w-full object-cover cursor-pointer"
        />

        {/* Subtle Reel icon top-right */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-md bg-black/55 text-white"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>

        {/* Sound toggle button bottom-right */}
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={isUnmuted ? `Silenciar ${video.title}` : `Activar sonido en ${video.title}`}
          className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white border border-white/25 transition-colors hover:bg-crimson cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
            {isUnmuted ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5L6 9H2v6h4l5 4V5zm4.5 3.5a5 5 0 010 7m3-9.5a8.5 8.5 0 010 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5L6 9H2v6h4l5 4V5zm10 4l-6 6m0-6l6 6"
              />
            )}
          </svg>
        </button>
      </div>

      <InstagramPostActions />
    </article>
  )
}
