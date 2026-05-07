import type { StaticImageData } from 'next/image'
import profileImg from '@/assets/images/profile.png'
import nmcImg from '@/assets/images/nmc.png'
import vietanhbusImg from '@/assets/images/vietanhbus.png'
import gconnectImg from '@/assets/images/gconnect.png'
import cloudeventImg from '@/assets/images/cloudevent.png'
import cloudworkImg from '@/assets/images/cloudwork.png'

export interface Stat {
  value: number
  suffix?: string
  label: string
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location: string
  bullets: string[]
  techs: string[]
}

export interface Project {
  name: string
  period: string
  company: string
  accent: string
  techs: string[]
  description: string
  bullets: string[]
  image: StaticImageData
}

export const profile = {
  name: 'Nguyen Thanh Hung',
  initials: 'NTH',
  avatar: profileImg,
  role: 'Mobile Developer',
  tagline:
    'Flutter Developer with 2 years building production apps inside a super-app ecosystem at CloudGO.',
  bio:
    'Flutter Developer with 2 years building production apps inside a super-app ecosystem at CloudGO — solely architected 2 end-to-end client-facing apps and engineered 7+ modules serving 300–500 active users. Cross-platform experience extending to React & TypeScript via Zalo Mini App development. Strong foundation in BLoC architecture, mobile state management, and delivering under real deadlines.',
  email: 'thanhhunq2312@gmail.com',
  location: 'Ho Chi Minh City',
  // TODO: confirm with owner — not present in about_me.md
  github: '#',
  linkedin: '#',
} as const

export const stats: Stat[] = [
  { value: 2, label: 'Years Experience' },
  { value: 4, label: 'Production Apps Shipped' },
  { value: 7, suffix: '+', label: 'Flutter Modules Built' },
  { value: 500, label: 'Active Users Served' },
]

export const skillGroups: SkillGroup[] = [
  { name: 'Mobile', items: ['Flutter', 'Dart', 'BLoC'] },
  { name: 'Frontend', items: ['React', 'TypeScript', 'HTML', 'Tailwind'] },
  { name: 'Backend & Integration', items: ['REST API', 'Firebase'] },
  { name: 'Tools', items: ['Git', 'Figma', 'Postman'] },
]

export const experience: ExperienceEntry[] = [
  {
    company: 'CloudGO',
    role: 'Mobile Developer',
    period: '08/2024 – Present',
    location: 'Thu Duc, Ho Chi Minh',
    bullets: [
      'Assigned as sole mobile developer on client-facing projects — solely delivered NMC Dermatology Clinic and Viet Anh School Bus apps in parallel (Flutter + BLoC), from codebase setup to App Store & Google Play submission within a 4-month window.',
      'Pioneered GConnect Zalo Mini App with React & TypeScript, delivering 4 B2B networking modules under strict platform constraints within 2 months.',
      "Engineered 7+ production Flutter modules across CloudWORK v2 and CloudEVENT (Flutter + BLoC + REST API + Firebase), expanding CloudGO's enterprise super-app platform.",
      'Integrated SePay payment gateway end-to-end for CloudEVENT — covering full transaction flow, error handling, and edge cases for live ticket purchasing.',
    ],
    techs: ['Flutter', 'BLoC', 'React', 'TypeScript', 'REST API', 'Firebase', 'SePay'],
  },
]

export const projects: Project[] = [
  {
    name: 'NMC Dermatology Clinic',
    period: '01/2026 – 04/2026',
    company: 'CloudGO',
    accent: '#00b4d8',
    techs: ['Flutter', 'BLoC', 'REST API', 'Push Notification'],
    description:
      'Solely built a production Flutter app for a dermatology clinic — codebase setup, architecture, API integration, and App Store & Google Play submission — shipped in parallel with Viet Anh School Bus, in collaboration with 1 backend developer.',
    bullets: [
      'Multi-screen appointment booking system covering patient scheduling, service selection, and booking management.',
      'Integrated push notifications for real-time appointment reminders.',
    ],
    image: nmcImg,
  },
  {
    name: 'Viet Anh School Bus',
    period: '01/2026 – 04/2026',
    company: 'CloudGO',
    accent: '#f59e0b',
    techs: ['Flutter', 'BLoC', 'REST API', 'Push Notification'],
    description:
      'Solely built a production Flutter logistics app for parents and school administrators — codebase setup, architecture, API integration, and App Store & Google Play submission — shipped in parallel with NMC Clinic, in collaboration with 1 backend developer.',
    bullets: [
      'Student and bus route tracking system supporting both parent and administrator views.',
      'Push notification support for live logistics updates and arrival alerts.',
    ],
    image: vietanhbusImg,
  },
  {
    name: 'GConnect',
    period: '10/2025 – 12/2025',
    company: 'CloudGO',
    accent: '#0068ff',
    techs: ['Zalo Mini App', 'React', 'TypeScript'],
    description:
      'Extended and shipped GConnect — a live B2B networking Zalo Mini App on the Zalo platform — collaborating with 1 frontend developer to deliver 4 new feature modules within a 2-month timeline.',
    bullets: [
      "Developed Products & Services, Membership Fees, Appointments, and Notifications modules on top of existing codebase, adapting to Zalo's sandboxed platform constraints while maintaining consistent UI.",
    ],
    image: gconnectImg,
  },
  {
    name: 'CloudEVENT',
    period: '05/2025 – 07/2025',
    company: 'CloudGO',
    accent: '#7c3aed',
    techs: ['Flutter', 'BLoC', 'REST API', 'SePay', 'Push Notification', 'QR Scanner'],
    description:
      "Solely built CloudEVENT — an event management Flutter sub-app within CloudGO's super-app ecosystem — delivered in collaboration with 1 backend developer within a 2-month timeline.",
    bullets: [
      'Implemented full event registration and ticketing flow — integrating SePay payment gateway with complete transaction handling, error states, and edge cases for live ticket purchasing.',
      'Built QR-based check-in/check-out system supporting both QR code display and real-time camera scanning, integrated with push notifications for event updates and attendee alerts.',
    ],
    image: cloudeventImg,
  },
  {
    name: 'CloudWORK v2',
    period: '09/2024 – 09/2025',
    company: 'CloudGO',
    accent: '#00d4aa',
    techs: ['Flutter', 'BLoC', 'REST API', 'Push Notification'],
    description:
      'Solely engineered 7 new production modules for CloudWORK v2 on top of existing v1 architecture — deployed on App Store & Google Play, collaborating with backend developers and the broader R&D team.',
    bullets: [
      'Standardized BLoC architecture across all 7 modules, enforcing clean UI/logic separation while maintaining full backward compatibility with v1 codebase.',
    ],
    image: cloudworkImg,
  },
]

export const heroBadges = [
  'Flutter',
  'Dart',
  'BLoC',
  'React',
  'TypeScript',
  'Firebase',
  'REST API',
  'Tailwind',
] as const

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
] as const
