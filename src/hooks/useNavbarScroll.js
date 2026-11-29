import { useEffect, useState } from 'react'

/**
 * Reports whether the user has scrolled past a threshold so the navbar
 * can transition from transparent to an elevated surface.
 */
export function useNavbarScroll(threshold = 24) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > threshold)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return isScrolled
}
