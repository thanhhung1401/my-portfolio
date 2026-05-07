'use client'

import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { useReducedMotion } from './hooks/useReducedMotion'
import type { Project } from '@/data/portfolio'

const cardVariants: Variants = {
  rest: { y: 0 },
  hover: { y: -8 },
}

const imageVariants: Variants = {
  rest: { scale: 1 },
  hover: { scale: 1.03 },
}

export function ProjectCard({ project }: { project: Project }) {
  const reduced = useReducedMotion()

  return (
    <motion.article
      initial="rest"
      whileHover={reduced ? undefined : 'hover'}
      variants={cardVariants}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-bg-surface border border-white/10 hover:border-white/20 rounded-2xl overflow-hidden transition-shadow hover:shadow-2xl hover:shadow-black/40 flex flex-col"
    >
      <div
        className="relative overflow-hidden border-b"
        style={{ borderColor: project.accent }}
      >
        <motion.div
          variants={imageVariants}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={project.image}
            alt={`${project.name} mockup`}
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 100vw"
            className="w-full h-auto block"
          />
        </motion.div>
      </div>
      <div className="p-6 md:p-8 flex flex-col flex-1">
        <h3 className="font-display text-xl md:text-2xl font-bold leading-tight mb-1">
          {project.name}
        </h3>
        <p className="text-white/40 text-xs mb-4">
          {project.period} · {project.company}
        </p>
        <p className="text-white/70 text-sm leading-relaxed mb-4">
          {project.description}
        </p>
        <ul className="space-y-2 mb-5">
          {project.bullets.map((b, i) => (
            <li
              key={i}
              className="text-white/60 text-sm leading-relaxed flex gap-3"
            >
              <span
                className="mt-2 w-1 h-1 rounded-full shrink-0"
                style={{ background: project.accent }}
              />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.techs.map((t) => (
            <span
              key={t}
              className="text-[10px] px-2 py-1 rounded-md border border-white/10 text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
