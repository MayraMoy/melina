import { useRef } from 'react'

/**
 * Detects horizontal swipes (touch finger or mouse drag) without
 * interfering with vertical scrolling or button/link clicks.
 */
export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = 36 }) {
  const startRef = useRef({ x: 0, y: 0, active: false })

  const onPointerDown = (event) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    if (event.target.closest('button, a')) return

    startRef.current = {
      x: event.clientX,
      y: event.clientY,
      active: true,
    }
  }

  const onPointerUp = (event) => {
    if (!startRef.current.active) return
    startRef.current.active = false

    const deltaX = event.clientX - startRef.current.x
    const deltaY = event.clientY - startRef.current.y

    if (Math.abs(deltaX) < threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
      return
    }

    if (deltaX < 0) {
      onSwipeLeft?.()
    } else {
      onSwipeRight?.()
    }
  }

  const onPointerCancel = () => {
    startRef.current.active = false
  }

  return { onPointerDown, onPointerUp, onPointerCancel }
}
