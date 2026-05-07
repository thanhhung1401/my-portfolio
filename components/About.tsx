'use client'

import { Section } from './Section'
import { profile, skillGroups, stats, type Stat } from '@/data/portfolio'
import { useCountUp } from './hooks/useCountUp'

function StatCard({ stat }: { stat: Stat }) {
  const [ref, value] = useCountUp(stat.value)
  return (
    <div
      ref={ref}
      className="bg-bg-surface border border-white/10 rounded-xl p-6 text-center"
    >
      <div className="font-display text-4xl md:text-5xl font-bold text-accent leading-none">
        {value}
        {stat.suffix ?? ''}
      </div>
      <div className="text-white/60 text-xs md:text-sm mt-2">{stat.label}</div>
    </div>
  )
}

export function About() {
  return (
    <Section id="about" className="px-6 py-24 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 mb-16 items-start">
        <div>
          <p className="text-accent text-xs uppercase tracking-[0.2em] mb-4 font-semibold">
            About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            A bit about me
          </h2>
          <p className="text-white/70 leading-relaxed">{profile.bio}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <StatCard key={s.label} stat={s} />
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-accent text-xs uppercase tracking-[0.2em] mb-6 font-semibold">
          Skills
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((g) => (
            <div key={g.name}>
              <div className="text-white/50 text-xs uppercase tracking-wider mb-3">
                {g.name}
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
