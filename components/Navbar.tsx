'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '@/data/portfolio'
import { useScrollDirection } from './hooks/useScrollDirection'
import { useActiveSection } from './hooks/useActiveSection'
import { useReducedMotion } from './hooks/useReducedMotion'

const SECTION_IDS = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const hidden = useScrollDirection()
  const active = useActiveSection(SECTION_IDS)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  return (
    <motion.nav
      animate={reduced ? undefined : { y: hidden ? -80 : 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-bg/70 border-b border-white/5"
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-display font-bold text-lg">
          {profile.initials}
          <span className="text-accent">.</span>
        </a>
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`transition-colors ${
                    isActive ? 'text-accent' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            )
          })}
        </ul>
        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-white/80 hover:text-accent transition-colors"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-white/5"
          >
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-6 py-3 text-white/70 hover:text-accent border-b border-white/5"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
