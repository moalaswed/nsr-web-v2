'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SmoothScrollProviderProps {
  children: ReactNode
}

// The running Lenis instance, so overlays (side menu, lightbox) can pause it
let activeLenis: Lenis | null = null
let lockCount = 0
let savedOverflow = ''

/**
 * Freeze page scrolling while an overlay is open. Stops Lenis as well as native
 * scrolling, since Lenis keeps scrolling the page through wheel and touch
 * otherwise. Returns the matching unlock function; nested locks are counted.
 */
export function lockPageScroll(): () => void {
  if (lockCount === 0) {
    savedOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    activeLenis?.stop()
  }
  lockCount++

  let released = false
  return () => {
    if (released) return
    released = true
    lockCount = Math.max(0, lockCount - 1)
    if (lockCount === 0) {
      document.documentElement.style.overflow = savedOverflow
      activeLenis?.start()
    }
  }
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis
    activeLenis = lenis
    if (lockCount > 0) lenis.stop()

    // Synchronise Lenis scroll position with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Use GSAP ticker as the single animation loop for Lenis
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    // Prevent GSAP from using its own requestAnimationFrame so Lenis drives it
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(lenis.raf as unknown as gsap.TickerCallback)
      lenis.destroy()
      lenisRef.current = null
      if (activeLenis === lenis) activeLenis = null
    }
  }, [])

  return <>{children}</>
}
