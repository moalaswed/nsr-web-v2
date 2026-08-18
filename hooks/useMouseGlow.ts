'use client'

import { useCallback, useRef, type MouseEvent, type RefObject } from 'react'

/**
 * Tracks mouse coordinates relative to a card element and exposes
 * CSS custom properties `--mouse-x` and `--mouse-y` (in %) for
 * dynamic spotlight / glow border effects.
 *
 * Usage: spread `handlers` onto the target element.
 */
export function useMouseGlow(): {
  ref: RefObject<HTMLDivElement | null>
  handlers: {
    onMouseMove: (e: MouseEvent<HTMLDivElement>) => void
    onMouseLeave: () => void
  }
} {
  const ref = useRef<HTMLDivElement>(null)

  const onMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mouse-x', `${x}%`)
    el.style.setProperty('--mouse-y', `${y}%`)
    el.style.setProperty('--glow-opacity', '1')
  }, [])

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--glow-opacity', '0')
  }, [])

  return { ref, handlers: { onMouseMove, onMouseLeave } }
}
