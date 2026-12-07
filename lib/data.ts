// ============================================
// PERSONAL INFORMATION
// Edit this section with your details
// ============================================

export const personalInfo = {
  name: "Seb",
  fullName: "Sebastien Ismael", // Optional: your full name
  tagline: "I build and ship full-stack products, from idea to live demo.",
  title: "Full Stack Developer, Data scientist",
  location: "Utah",
  email: "sebastienismael25@gmail.com",
  university: "Utah Valley University",
  graduated: "August 2026",
  status: "Available for opportunities",
  bio: [
    "CS graduate from Utah Valley University (August 2026). I like building things, lifting heavy things, and figuring out how stuff works.",
    "Lately I've been shipping full-stack products end to end, from an AI voice receptionist to a pet wellness app, while working on some data science projects on the side. I care about code that's clean, efficient, and actually solves problems."
  ],
  social: {
    github: "https://github.com/Sebismael23",
    linkedin: "https://www.linkedin.com/in/sebastien-ismael-365a40376",
  }
}

// ============================================
// PROJECTS
// ============================================

export interface ProjectHighlight {
  title: string
  description: string
}

export interface ProjectImage {
  src: string // Place files in public/images/projects/<id>/ and reference as "/images/projects/<id>/file.png"
  alt: string
  caption?: string
}

export interface Project {
  id: string // Also the URL slug: /projects/<id>
  title: string
  description: string // Short summary shown on the card
  longDescription?: string // Overview paragraph on the project page
  tech: string[] // Concise tags shown on the card
  fullStack?: string[] // Complete stack shown on the project page (falls back to `tech`)
  highlights?: ProjectHighlight[] // "Key highlights" section on the project page
  images?: ProjectImage[] // Optional screenshots (0, 1, or many — gallery adapts automatically)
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
    github: "https://github.com/Sebismael23/Pet-App",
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

export type SkillCategory = 'languages' | 'frontend' | 'backend' | 'ai' | 'data' | 'tools'

export interface Skill {
  name: string
  // 'shipped' = used in a live project. 'learning' = coursework / still sharpening.
  level: 'shipped' | 'learning'
  category: SkillCategory
}

// Display order and labels for the skill groups
export const skillCategories: { id: SkillCategory; label: string }[] = [
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Databases' },
  { id: 'ai', label: 'AI & Integrations' },
  { id: 'data', label: 'Data' },
  { id: 'tools', label: 'Testing & DevOps' },
]

export const skills: Skill[] = [
  // Languages
  { name: "TypeScript", level: "shipped", category: "languages" },
  { name: "JavaScript", level: "shipped", category: "languages" },
  { name: "SQL", level: "shipped", category: "languages" },
  { name: "Python", level: "learning", category: "languages" },
  { name: "R", level: "learning", category: "languages" },

  // Frontend
  { name: "React", level: "shipped", category: "frontend" },
  { name: "Next.js", level: "shipped", category: "frontend" },
  { name: "Tailwind CSS", level: "shipped", category: "frontend" },
  { name: "Material UI", level: "shipped", category: "frontend" },
  { name: "HTML/CSS", level: "shipped", category: "frontend" },

  // Backend & Databases
  { name: "Node.js", level: "shipped", category: "backend" },
  { name: "Express", level: "shipped", category: "backend" },
  { name: "REST APIs", level: "shipped", category: "backend" },
  { name: "Supabase / PostgreSQL", level: "shipped", category: "backend" },
  { name: "MongoDB", level: "shipped", category: "backend" },
  { name: "MySQL", level: "learning", category: "backend" },
  { name: "Flask", level: "learning", category: "backend" },

  // AI & Integrations
  { name: "OpenAI API", level: "shipped", category: "ai" },
  { name: "Vapi.ai", level: "shipped", category: "ai" },
  { name: "Twilio", level: "shipped", category: "ai" },
  { name: "Stripe", level: "shipped", category: "ai" },

  // Data
  { name: "Pandas", level: "learning", category: "data" },
  { name: "Statistical analysis", level: "learning", category: "data" },

  // Testing & DevOps
  { name: "Git & GitHub", level: "shipped", category: "tools" },
  { name: "Vitest", level: "shipped", category: "tools" },
  { name: "GitHub Actions", level: "shipped", category: "tools" },
  { name: "Vercel", level: "shipped", category: "tools" },
]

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
  title: "Sebastien Ismael | Full Stack Developer & Data Scientist",
  description: "Full stack developer and CS graduate from Utah Valley University shipping production SaaS products, AI integrations, and data science projects.",
  url: "https://sebdev.dev", // Update if your custom domain changes
  keywords: [
    "Sebastien Ismael",
    "full stack developer",
    "data scientist",
    "next.js",
    "typescript",
    "react",
    "software engineer",
    "utah"
  ]
}
