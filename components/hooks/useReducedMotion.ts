'use client'

import { useReducedMotion as useFmReducedMotion } from 'framer-motion'

export function useReducedMotion(): boolean {
  const prefers = useFmReducedMotion()
  return prefers ?? false
}
