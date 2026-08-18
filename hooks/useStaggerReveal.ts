'use client'

import { type Variants } from 'framer-motion'

/**
 * Framer Motion variants for staggered reveal animations.
 * Use with `<motion.div variants={containerVariants}>` and
 * `<motion.div variants={itemVariants}>` children.
 *
 * The container uses `whileInView` with `viewport={{ once: true, amount: 0.2 }}`
 * so items reveal as they scroll into view.
 */

/** Container variant — staggers children on entering viewport */
export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

/** Slide-up fade-in variant for individual items */
export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94], // easeOutQuad
    },
  },
}

/** Scale-up fade-in variant (useful for cards / images) */
export const staggerScaleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    },
  },
}

/** Word-by-word reveal variant for hero headlines */
export const wordRevealContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
}

export const wordRevealItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    rotateX: -45,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

/** Viewport configuration preset for whileInView */
export const defaultViewport = {
  once: true,
  amount: 0.2 as const,
}
