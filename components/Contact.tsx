import { Mail, Github, Linkedin, MapPin } from 'lucide-react'
import { Section } from './Section'
import { profile } from '@/data/portfolio'

export function Contact() {
  return (
    <Section id="contact" className="px-6 py-24 max-w-3xl mx-auto">
      <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-accent via-accent-purple to-accent">
        <div className="bg-bg-surface rounded-2xl p-10 md:p-14 text-center">
          <p className="text-accent text-xs uppercase tracking-[0.2em] mb-4 font-semibold">
            Contact
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Let&apos;s build something together
          </h2>
          <p className="text-white/60 max-w-md mx-auto mb-10 leading-relaxed">
            I&apos;m open to new opportunities — full-time roles, freelance
            projects, or just a chat about mobile.
          </p>
          <div className="flex flex-col items-center gap-2 mb-10 text-sm">
            <div className="flex items-center gap-2 text-white/70">
              <Mail size={16} className="text-accent" />
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-white transition-colors"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <MapPin size={16} className="text-accent" />
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="flex justify-center gap-3">
            <SocialIcon href={`mailto:${profile.email}`} label="Email">
              <Mail size={20} />
            </SocialIcon>
            {/* <SocialIcon href={profile.github} label="GitHub">
              <Github size={20} />
            </SocialIcon>
            <SocialIcon href={profile.linkedin} label="LinkedIn">
              <Linkedin size={20} />
            </SocialIcon> */}
          </div>
        </div>
      </div>
    </Section>
  )
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  const external = !href.startsWith('mailto:') && href !== '#'
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      aria-label={label}
      className="w-12 h-12 rounded-full border border-white/15 hover:border-accent text-white/70 hover:text-accent flex items-center justify-center transition-all hover:shadow-[0_0_24px_rgba(0,212,170,0.4)]"
    >
      {children}
    </a>
  )
}
