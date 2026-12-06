// ============================================
// PERSONAL INFORMATION
// Edit this section with your details
// ============================================

export const personalInfo = {
  name: "Seb",
  fullName: "Sebastien Ismael", // Optional: your full name
  tagline: "I build things that work.",
  title: "Full Stack Developer, Data scientist",
  location: "Utah",
  email: "sebastienismael25@gmail.com", // Replace with your email
  university: "Utah Valley University",
  graduationYear: "2026",
  status: "Available for opportunities",
  bio: [
    "CS student at Utah Valley University, graduating 2026. I like building things, lifting heavy things, and figuring out how stuff works.",
    "Currently deep into database theory, networking protocols, and statistical analysis. I believe in writing code that's clean, efficient, and actually solves problems."
  ],
  social: {
    // github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/sebastien-ismael-365a40376",
  }
}

// ============================================
// PROJECTS
// ============================================

export interface ProjectHighlight {
  title: string
  description: string
}

export interface Project {
  id: string // Also the URL slug: /projects/<id>
  title: string
  description: string // Short summary shown on the card
  longDescription?: string // Overview paragraph on the project page
  tech: string[] // Concise tags shown on the card
  fullStack?: string[] // Complete stack shown on the project page (falls back to `tech`)
  highlights?: ProjectHighlight[] // "Key highlights" section on the project page
  demoNote?: string // How to use the demo, shown on the project page
  icon: string
  color: string
  github?: string
  live?: string
  demo?: string // No-signup demo link. Shows a "Demo" badge; gets its own "Try Demo" button if it differs from `live`.
  featured: boolean
}

export const projects: Project[] = [
  {
    id: "dentavoice",
    title: "DentaVoice",
    description: "24/7 AI voice receptionist for dental practices that triages emergencies and books appointments, with a Clinic Dashboard and an Admin Console.",
    longDescription: "DentaVoice is a multi-tenant B2B SaaS platform that gives dental practices a 24/7 AI voice receptionist. It answers patient calls, triages dental emergencies, captures new-patient leads, and books appointments. Front-desk teams work from a Clinic Dashboard with call recordings, transcripts, and AI summaries, while a Platform Admin Console handles multi-tenant onboarding, global analytics, and unit economics.",
    tech: ["Next.js", "TypeScript", "Supabase", "Vapi.ai", "Twilio", "Stripe", "Cal.com"],
    fullStack: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Supabase (PostgreSQL, Auth, RLS, Realtime)", "Vapi.ai", "Twilio", "Stripe", "Cal.com", "Upstash Redis", "Resend", "Sentry", "Zod", "Recharts", "jsPDF", "Vitest", "Vercel"],
    highlights: [
      { title: "Real-world problem", description: "Solves missed patient calls and after-hours emergency triage for dental practices, turning lost calls into booked appointments." },
      { title: "Multi-tenant RBAC & security", description: "Separate Clinic and Platform Admin portals backed by Supabase Row-Level Security, role-based API guards, audit logging, and HIPAA-conscious call immutability triggers." },
      { title: "AI voice & calendar pipeline", description: "End-to-end Vapi.ai + Twilio webhook pipeline with structured call analysis, emergency alerting, per-call cost and margin tracking, and a pluggable calendar provider abstraction (Cal.com + Smart Manual)." },
      { title: "Production readiness", description: "Stripe subscription lifecycle, Upstash Redis distributed rate limiting, Sentry monitoring, scheduled Vercel cron jobs (daily metrics, recording backups, cost backfill), PDF reports, and 135 passing Vitest tests." },
    ],
    demoNote: "Click \"Try Interactive Demo\" on the homepage to open read-only demo accounts for the Clinic Dashboard (BrightSmile Family Dental) and the Platform Admin Console. A top banner switches between both portals in one click.",
    icon: "🦷",
    color: "#2563eb",
    live: "https://www.dentavoice.co",
    demo: "https://www.dentavoice.co", // Demo modal (Clinic + Admin) launches from the homepage
    // github: "https://github.com/Sebismael23/dentavoice", // Private (commercial). Uncomment if made public.
    featured: true
  },
  {
    id: "petguardian",
    title: "PetGuardian",
    description: "Ad-free pet wellness app with daily mood check-ins, health records, gamified training, and an AI health advisor.",
    longDescription: "PetGuardian is an ad-free mood, health, and training companion for pet parents. A 10-second daily check-in tracks mood and energy, the Health Hub manages vaccines, vitals, and vet records (with read-only vet sharing), gamified training paths use levels, XP, and streaks, and a pet-aware AI advisor answers questions using each pet's history.",
    tech: ["React", "TypeScript", "Material UI", "Node.js", "Express", "MongoDB", "OpenAI", "Firebase Auth"],
    fullStack: ["React 19", "TypeScript", "Vite", "Material UI 7", "TanStack Query", "Zustand", "Recharts", "Node.js", "Express", "MongoDB Atlas", "Mongoose", "OpenAI API", "Firebase Auth", "Vitest", "GitHub Actions", "Vercel"],
    highlights: [
      { title: "One-click self-provisioning demo", description: "A custom POST /api/auth/demo endpoint seeds a full demo account on first click: two pets, a 7-day check-in streak, vitals, health metrics, 37 training exercises, and 17 achievements." },
      { title: "Full-stack monorepo on one domain", description: "React 19 + Vite SPA and a TypeScript Express + MongoDB Atlas API deployed together on Vercel, with same-origin /api routing, lazy-loaded routes, and vendor code-splitting." },
      { title: "Transparent Care Score & AI advisor", description: "Wellness is calculated only from verifiable care signals (vaccines, checkups, vitals, streaks), paired with a pet-aware OpenAI health chat and read-only Vet Portal sharing." },
      { title: "Production security & CI", description: "Atomic, timezone-safe daily check-ins (compound MongoDB unique index), JWT access tokens with rotating httpOnly refresh tokens and blacklisting, Google OAuth sync, and GitHub Actions CI (TypeScript, Vitest, secret scanning)." },
    ],
    demoNote: "Click \"Try Demo\" to open the login page, then \"Try Demo Account\". No signup needed. You'll land in a fully populated account with two pets, Luna and Milo.",
    icon: "🐾",
    color: "#5b7a58",
    live: "https://www.petguardian.dev/",
    demo: "https://www.petguardian.dev/login",
    // github: "https://github.com/Sebismael23/Pet-App", // Uncomment once the repo is public.
    featured: true
  },
  {
    id: "greenradius",
    title: "GreenRadius",
    description: "Hyperlocal sustainability app that gamifies eco-friendly actions at the neighborhood level",
    longDescription: "A community-driven B2B2C SaaS platform featuring neighborhood sustainability challenges, gamified leaderboards, an item-sharing marketplace, and real-time notifications. Built as a resident engagement tool for multifamily property managers in Salt Lake City.",
    tech: ["Next.js", "TypeScript", "Supabase", "Zod", "Cloudinary", "Mailchimp"],
    icon: "🌱",
    color: "#22c55e",
    live: "https://www.greenradius.app/index.html",
    featured: true
  },
]

// Helpers for project pages
export const getProjectById = (id: string) => projects.find((p) => p.id === id)

export const getAdjacentProjects = (id: string) => {
  const i = projects.findIndex((p) => p.id === id)
  if (i === -1 || projects.length < 2) return { prev: undefined, next: undefined }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}

// ============================================
// SKILLS
// ============================================

export interface Skill {
  name: string
  level: number // 0-100
  category: 'core' | 'frontend' | 'backend' | 'data' | 'tools'
}

export const skills: Skill[] = [
  // Core Languages
  { name: "Python", level: 70, category: "core" },
  { name: "JavaScript", level: 60, category: "core" },
  { name: "TypeScript", level: 65, category: "core" },
  { name: "SQL", level: 75, category: "core" },

  // Backend
  { name: "Flask", level: 55, category: "backend" },
  { name: "Node.js", level: 65, category: "backend" },
  { name: "MySQL", level: 85, category: "backend" },
  { name: "REST APIs", level: 70, category: "backend" },

  // Frontend
  { name: "React", level: 75, category: "frontend" },
  { name: "Next.js", level: 60, category: "frontend" },
  { name: "Tailwind", level: 60, category: "frontend" },
  { name: "HTML/CSS", level: 75, category: "frontend" },

  // Data & Tools
  { name: "R", level: 35, category: "data" },
  { name: "Pandas", level: 70, category: "data" },
  // { name: "Git", level: 80, category: "tools" },
]

// Skills sorted by level for display
export const skillsSorted = [...skills].sort((a, b) => b.level - a.level)

// ============================================
// NAVIGATION
// ============================================

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

// ============================================
// BOOT SEQUENCE
// ============================================

export const bootMessages = [
  "> initializing seb.portfolio...",
  "> loading modules...",
  "> establishing connection...",
  "> ready."
]

// ============================================
// METADATA
// ============================================

export const siteMetadata = {
  title: "Seb | Full Stack Developer",
  description: "Full stack developer specializing in Python, databases, and web development. CS student at Utah Valley University.",
  url: "https://sebdev.dev", // Replace with your domain
  ogImage: "/og-image.png",
  keywords: [
    "full stack developer",
    "python developer",
    "web developer",
    "utah",
    "software engineer",
    "react",
    "flask"
  ]
}
