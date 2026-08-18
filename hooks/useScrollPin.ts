'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface UseScrollPinOptions {
  /** The direction child content scrolls while pinned. Defaults to 'horizontal'. */
  direction?: 'horizontal' | 'vertical'
  /** How far past the viewport the pinned section should last (multiplier of section height). Defaults to 2. */
  scrollLength?: number
  /** Scale transform from → to while scrolling. Defaults to [0.85, 1]. */
  scaleRange?: [number, number]
  /** Opacity from → to. Defaults to [0.6, 1]. */
  opacityRange?: [number, number]
  /** Additional horizontal translate distance in pixels (only for direction='horizontal'). */
  translateX?: number
}

/**
 * Pins a container ref while animating an inner content ref
 * based on scroll progress (scale, opacity, horizontal translate).
 */
export function useScrollPin(options: UseScrollPinOptions = {}) {
  const {
    direction = 'horizontal',
    scrollLength = 2,
    scaleRange = [0.85, 1],
    opacityRange = [0.6, 1],
    translateX = 0,
  } = options

  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${container.offsetHeight * scrollLength}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      })

      tl.fromTo(
        content,
        {
          scale: scaleRange[0],
          opacity: opacityRange[0],
          ...(direction === 'horizontal' && translateX ? { x: translateX } : {}),
        },
        {
          scale: scaleRange[1],
          opacity: opacityRange[1],
          ...(direction === 'horizontal' && translateX ? { x: 0 } : {}),
          ease: 'power2.out',
        }
      )
    }, container)

    return () => ctx.revert()
  }, [direction, scrollLength, scaleRange, opacityRange, translateX])

  return { containerRef, contentRef }
}
