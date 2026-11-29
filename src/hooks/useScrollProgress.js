import { useEffect, useState } from 'react'

/**
 * Tracks vertical scroll position (in pixels) for subtle parallax or motion effects.
 */
export function useScrollProgress(maxOffset = 300) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let frameId = null

    const handleScroll = () => {
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, maxOffset))
        frameId = null
      })
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [maxOffset])

  return {
    scrollY,
    progress: maxOffset > 0 ? scrollY / maxOffset : 0,
  }
}
