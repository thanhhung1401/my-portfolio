# Portfolio Website — Claude Code Prompt

---

## Prompt

Build a modern, creative single-page portfolio website for a Mobile Developer using the information provided in `about_me.md`. The site should feel premium, smooth, and developer-focused — not generic.

---

### Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS + Framer Motion for animations
- **Icons**: Lucide React
- **No UI component libraries** — build everything from scratch for full creative control

---

### Design Direction

- **Color palette**: Dark theme base (`#0a0a0a`, `#111111`) with a cyan/teal accent (`#00d4aa`) and subtle purple secondary (`#7c3aed`). White text hierarchy.
- **Typography**: Use `Inter` for body, `Cal Sans` or `Sora` for headings via Google Fonts
- **Feel**: Clean, minimal, but with personality — inspired by Linear, Vercel, and Raycast landing pages
- **No stock photo backgrounds** — use geometric SVG patterns, mesh gradients via CSS, or code-inspired visual elements
- **Mobile-first** and fully responsive

---

### Sections (in order)

#### 1. Hero
- Full-screen section
- Animated text reveal on load: name, role ("Mobile Developer"), and a one-liner from the About section
- Floating tech badge pills (Flutter, React, BLoC, TypeScript...) with subtle hover effects
- A soft animated background — CSS mesh gradient or particle-like SVG dots that drift slowly
- CTA buttons: "View Projects" (scroll) and "Contact Me" (scroll)
- Include a circular avatar placeholder (styled initials "NTH" if no real image)

#### 2. About
- Two-column layout: left side = short bio paragraph, right side = stats cards
- Stats to highlight (animate count-up on scroll into view):
  - `2` Years Experience
  - `4` Production Apps Shipped
  - `9+` Flutter Modules Built
  - `500` Active Users Served
- Skill groups displayed as grouped badge chips (Mobile / Frontend / Backend & Integration / Tools)
- Smooth fade-in + slide-up animation on scroll

#### 3. Experience
- Timeline layout (vertical line with dots)
- Single entry: CloudGO, Mobile Developer, 08/2024 – Present
- Expand/collapse bullet points on click with smooth animation
- Tech tags displayed as small pills per entry

#### 4. Projects
- Grid layout: 2 columns on desktop, 1 on mobile
- Each project card includes:
  - **App mockup**: a styled phone frame (CSS-drawn iPhone-style frame) with a gradient placeholder screen inside — use the project's accent color as the screen gradient. Add a subtle screen shimmer animation.
  - Project name + date range
  - Tech stack tags
  - 2–3 key bullet points
  - A subtle hover effect: card lifts with box-shadow and the phone frame tilts slightly (CSS transform)
- Projects to include (in this order):
  1. NMC Clinic & Viet Anh School Bus — accent: `#00b4d8`
  2. GConnect — accent: `#0068ff` (Zalo blue)
  3. CloudEVENT — accent: `#7c3aed`
  4. CloudWORK v2 — accent: `#00d4aa`

#### 5. Contact
- Centered layout, minimal
- Heading: "Let's build something together"
- Sub-text: open to new opportunities
- Display: email (thanhhunq2312@gmail.com), location (Ho Chi Minh City)
- Icon buttons for: Email, GitHub, LinkedIn — with hover glow effect using the accent color
- A simple animated gradient border card wrapping the contact block

#### 6. Footer
- Minimal: name + "Built with Next.js & Tailwind" + current year

---

### Animation Requirements (Framer Motion)

- **Hero text**: staggered word-by-word or character-by-character reveal using `motion.span` with `staggerChildren`
- **Scroll animations**: all sections fade-in + slide-up using `whileInView` with `once: true`
- **Counter animation**: count-up numbers in the About stats using `useEffect` + `requestAnimationFrame` triggered by Intersection Observer
- **Project cards**: `whileHover` scale + shadow lift, phone frame `rotateY` tilt on hover
- **Nav**: hide on scroll down, show on scroll up — smooth transition
- **Tech badges in Hero**: random gentle float animation using `animate` with `y` keyframes and randomized `duration`

---

### Navigation

- Fixed top navbar, transparent → blurred glass on scroll (`backdrop-filter: blur`)
- Links: About · Experience · Projects · Contact
- Active section highlighting using Intersection Observer
- Smooth scroll behavior

---

### File Structure Expected

```
/app
  layout.tsx
  page.tsx
/components
  Hero.tsx
  About.tsx
  Experience.tsx
  Projects.tsx
  Contact.tsx
  Footer.tsx
  Navbar.tsx
  PhoneMockup.tsx    ← reusable CSS phone frame component
/data
  portfolio.ts       ← all content extracted from about_me.md as typed constants
```

---

### Content Source

Read all copy, project descriptions, bullet points, skills, and stats directly from `about_me.md` in the project root. Store them in `/data/portfolio.ts` as typed TypeScript constants — do not hardcode strings inside components.

---

### Additional Notes

- All animations must respect `prefers-reduced-motion` — wrap Framer Motion variants with a check and disable motion if the user has reduced motion enabled
- Use `next/font` for font loading (no external `<link>` tags)
- Ensure Lighthouse performance score > 90 — lazy load below-the-fold sections
- No placeholder lorem ipsum — use the real content from `about_me.md` throughout
