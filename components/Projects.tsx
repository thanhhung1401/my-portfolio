import { Section } from './Section'
import { ProjectCard } from './ProjectCard'
import { projects } from '@/data/portfolio'

export function Projects() {
  return (
    <Section id="projects" className="px-6 py-24 max-w-6xl mx-auto">
      <p className="text-accent text-xs uppercase tracking-[0.2em] mb-4 font-semibold">
        Projects
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-12">
        Things I&apos;ve built
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.name} project={p} />
        ))}
      </div>
    </Section>
  )
}
