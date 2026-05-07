'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, type Variants } from 'framer-motion'
import { useReducedMotion } from './hooks/useReducedMotion'
import { profile, heroBadges } from '@/data/portfolio'

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function RevealText({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="inline"
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          className="inline-block whitespace-pre"
        >
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </motion.span>
  )
}

export function Hero() {
  const reduced = useReducedMotion()
  const [animTimings, setAnimTimings] = useState<{ duration: number; delay: number }[]>(
    () => heroBadges.map(() => ({ duration: 4, delay: 0 }))
  )

  useEffect(() => {
    setAnimTimings(
      heroBadges.map(() => ({
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 2,
      }))
    )
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Mesh gradient blobs */}
      <div className="absolute inset-0 -z-10 opacity-40 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/30 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-accent-purple/30 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-accent/20 blur-[120px]" />
      </div>
      {/* Dot grid */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.06] pointer-events-none"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="max-w-6xl mx-auto w-full py-20 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="text-center md:text-left">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-[1.05]">
            {reduced ? profile.name : <RevealText text={profile.name} />}
          </h1>
          <p className="text-accent font-semibold text-lg md:text-xl mb-6">
            {reduced ? profile.role : <RevealText text={profile.role} />}
          </p>
          <p className="text-white/60 text-base md:text-lg max-w-xl mx-auto md:mx-0 mb-10 leading-relaxed">
            {reduced ? profile.tagline : <RevealText text={profile.tagline} />}
          </p>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-10">
            {heroBadges.map((b, i) => (
              <motion.span
                key={b}
                animate={reduced ? undefined : { y: [0, -6, 0] }}
                transition={
                  reduced
                    ? undefined
                    : {
                        duration: animTimings[i].duration,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: animTimings[i].delay,
                      }
                }
                className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 hover:border-accent/50 hover:text-accent transition-colors"
              >
                {b}
              </motion.span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-accent text-bg font-semibold hover:bg-accent/90 transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-white/15 hover:border-accent hover:text-accent text-white/80 font-medium transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.9 }}
          animate={reduced ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-sm md:max-w-md mx-auto md:ml-auto"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-full bg-gradient-to-br from-accent to-accent-purple opacity-30 blur-3xl"
          />
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 mx-auto rounded-full p-[4px] bg-gradient-to-br from-accent to-accent-purple shadow-2xl shadow-accent/20">
            <div className="w-full h-full rounded-full overflow-hidden bg-bg-surface">
              <Image
                src={profile.avatar}
                alt={`${profile.name} portrait`}
                placeholder="blur"
                priority
                sizes="(min-width: 1024px) 384px, (min-width: 768px) 320px, (min-width: 640px) 288px, 256px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
