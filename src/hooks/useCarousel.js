import { useCallback, useState } from 'react'

/**
 * Manages carousel slide navigation with wrap-around next/prev and direct jump.
 */
export function useCarousel(totalItems) {
  const [activeIndex, setActiveIndex] = useState(0)

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalItems)
  }, [totalItems])

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalItems) % totalItems)
  }, [totalItems])

  const goTo = useCallback(
    (index) => {
      if (index >= 0 && index < totalItems) {
        setActiveIndex(index)
      }
    },
    [totalItems]
  )

  return {
    activeIndex,
    next,
    prev,
    goTo,
  }
}
