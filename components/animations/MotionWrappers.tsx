'use client'

import { type ReactNode, type CSSProperties, useState, useEffect, useRef } from 'react'
import { motion, type Variants, useInView } from 'framer-motion'

/* ────────────────────────────────────────────
   Re-usable Framer-Motion wrapper components
   that apply scroll-driven reveal animations.
   ──────────────────────────────────────────── */

const defaultViewport = { once: true, amount: 0.15 as const }

/* ───── FadeInSection ───── */
interface FadeInSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  distance?: number
  style?: CSSProperties
}

const directionMap: Record<string, { x?: number; y?: number }> = {
  up: { y: 1 },
  down: { y: -1 },
  left: { x: 1 },
  right: { x: -1 },
}

export function FadeInSection({
  children,
  className,
  delay = 0,
  direction = 'up',
  distance = 40,
  style,
}: FadeInSectionProps) {
  const dir = directionMap[direction]

  return (
    <motion.div
      className={className}
      style={style}
      initial={{
        opacity: 0,
        x: (dir.x ?? 0) * distance,
        y: (dir.y ?? 0) * distance,
        filter: 'blur(4px)',
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={defaultViewport}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.div>
  )
}

/* ───── StaggerContainer + StaggerItem ───── */
const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

interface StaggerContainerProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function StaggerContainer({ children, className, style }: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      style={style}
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {children}
    </motion.div>
  )
}

interface StaggerItemProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function StaggerItem({ children, className, style }: StaggerItemProps) {
  return (
    <motion.div className={className} style={style} variants={staggerItemVariants}>
      {children}
    </motion.div>
  )
}

/* ───── ScaleReveal ───── */
interface ScaleRevealProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function ScaleReveal({ children, className, delay = 0 }: ScaleRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.88, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      viewport={defaultViewport}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

/* ───── WordReveal (hero headline) ───── */
interface WordRevealProps {
  text: string
  className?: string
}

const wordContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.15,
    },
  },
}

const wordItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    rotateX: -40,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export function WordReveal({ text, className }: WordRevealProps) {
  const words = text.split(' ')
  return (
    <motion.span
      className={className}
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.3em', perspective: '600px' }}
      variants={wordContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={wordItemVariants}
          style={{ display: 'inline-block', transformOrigin: 'bottom center' }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}

/* ───── AnimatedCounter ───── */
interface AnimatedCounterProps {
  target: string
  suffix?: string
  className?: string
}

export function AnimatedCounter({ target, suffix = '', className }: AnimatedCounterProps) {
  const numericTarget = parseInt(target.replace(/[^\d]/g, ''), 10) || 0
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!isInView) return

    let frame: number
    const duration = 1500
    const start = performance.now()

    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * numericTarget))
      if (progress < 1) frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [isInView, numericTarget])

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {count}{suffix}
    </motion.span>
  )
}

/* ───── Parallax Section ───── */
interface ParallaxSectionProps {
  children: ReactNode
  className?: string
  speed?: number
}

export function ParallaxSection({ children, className, speed = 0.3 }: ParallaxSectionProps) {
  return (
    <motion.div
      className={className}
      initial={{ y: 0 }}
      whileInView={{ y: 0 }}
      viewport={{ once: false, amount: 0 }}
      style={{ willChange: 'transform' }}
      transition={{ duration: 0 }}
    >
      <motion.div
        style={{ y: 0 }}
        whileInView={{ y: `${speed * -20}px` }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
