'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Section } from './Section'
import { experience, type ExperienceEntry } from '@/data/portfolio'
import { useReducedMotion } from './hooks/useReducedMotion'

export function Experience() {
  const reduced = useReducedMotion()
  return (
    <Section id="experience" className="px-6 py-24 max-w-3xl mx-auto">
      <p className="text-accent text-xs uppercase tracking-[0.2em] mb-4 font-semibold">
        Experience
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
        Where I&apos;ve worked
      </h2>
      <ol className="relative pl-8">
        <span className="absolute left-3 top-2 bottom-2 w-px bg-white/10" />
        {experience.map((e, i) => (
          <ExperienceItem key={i} entry={e} reduced={reduced} />
        ))}
      </ol>
    </Section>
  )
}

function ExperienceItem({
  entry,
  reduced,
}: {
  entry: ExperienceEntry
  reduced: boolean
}) {
  const [open, setOpen] = useState(true)
  const panelId = `experience-panel-${entry.company.toLowerCase().replace(/\s+/g, '-')}`
  return (
    <li className="relative">
      <span className="absolute -left-[22px] top-2 w-3 h-3 rounded-full bg-accent ring-4 ring-bg" />
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full text-left flex items-start justify-between gap-4 group"
      >
        <div>
          <h3 className="font-display text-xl font-bold">
            {entry.role} ·{' '}
            <span className="text-accent">{entry.company}</span>
          </h3>
          <p className="text-white/40 text-sm mt-1">
            {entry.period} · {entry.location}
          </p>
        </div>
        <ChevronDown
          size={20}
          className={`text-white/40 mt-1 shrink-0 transition-transform group-hover:text-white ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduced ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduced ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-3">
              {entry.bullets.map((b, i) => (
                <li
                  key={i}
                  className="text-white/70 text-sm leading-relaxed flex gap-3"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {entry.techs.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-2 py-1 rounded-md border border-white/10 text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
