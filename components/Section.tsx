'use client'

import { motion, type Variants } from 'framer-motion'
import { useReducedMotion } from './hooks/useReducedMotion'

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

interface SectionProps {
  id?: string
  className?: string
  children: React.ReactNode
  variants?: Variants
  as?: 'section' | 'div'
}

export function Section({
  id,
  className,
  children,
  variants = defaultVariants,
  as = 'section',
}: SectionProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    if (as === 'div') {
      return (
        <div id={id} className={className}>
          {children}
        </div>
      )
    }
    return (
      <section id={id} className={className}>
        {children}
      </section>
    )
  }

  const MotionTag = as === 'div' ? motion.div : motion.section

  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      variants={variants}
    >
      {children}
    </MotionTag>
  )
}
