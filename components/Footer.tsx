import { profile } from '@/data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/5 py-8 text-center text-white/40 text-sm">
      © {year} {profile.name} · Built with Next.js & Tailwind
    </footer>
  )
}
