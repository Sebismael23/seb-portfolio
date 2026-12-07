'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { Project } from '@/lib/data'
import ProjectGallery from '@/components/project/ProjectGallery'

interface ProjectDetailProps {
  project: Project
  prev?: Project
  next?: Project
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
})

export default function ProjectDetail({ project, prev, next }: ProjectDetailProps) {
  const { color } = project
  const stack = project.fullStack ?? project.tech
  const showDemoButton = !!project.demo && project.demo !== project.live

  return (
    <article className="max-w-5xl mx-auto">
      {/* Back link */}
      <motion.div {...fadeUp(0)}>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-foreground transition-colors mb-10"
        >
          <span aria-hidden>←</span> All projects
        </Link>
      </motion.div>

      {/* Hero */}
      <motion.header
        {...fadeUp(0.05)}
        className="relative overflow-hidden rounded-3xl border border-border bg-card-bg p-8 md:p-12 mb-12"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 15% 0%, ${color}30 0%, transparent 60%)` }}
        />
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl md:text-6xl">{project.icon}</span>
            {project.demo && (
              <span
                className="px-3 py-1 text-xs font-medium tracking-wide rounded-full border"
                style={{ color, borderColor: `${color}60`, backgroundColor: `${color}15` }}
              >
                ● Interactive demo
              </span>
            )}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-4">{project.title}</h1>
          <p className="text-lg md:text-xl text-text-muted max-w-3xl mb-8">{project.description}</p>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white transition-transform hover:scale-105"
                style={{ backgroundColor: color, boxShadow: `0 10px 30px -10px ${color}` }}
              >
                {project.demo && !showDemoButton ? 'Visit Site & Demo' : 'Visit Live Site'} ↗
              </a>
            )}
            {showDemoButton && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-foreground/5"
                style={{ color, borderColor: color }}
              >
                ▶ Try Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-border text-foreground transition-colors hover:bg-foreground/5"
              >
                View Code ↗
              </a>
            )}
          </div>
        </div>
      </motion.header>

      {/* Screenshots (renders nothing if project has 0 images) */}
      <ProjectGallery images={project.images} accentColor={color} projectTitle={project.title} />

      <div className="grid lg:grid-cols-[1fr_300px] gap-12">
        <div className="space-y-12">
          {/* Overview */}
          {project.longDescription && (
            <motion.section {...fadeUp(0.1)}>
              <SectionLabel color={color}>Overview</SectionLabel>
              <p className="text-lg leading-relaxed text-foreground/90">{project.longDescription}</p>
            </motion.section>
          )}

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <motion.section {...fadeUp(0.15)}>
              <SectionLabel color={color}>Key highlights</SectionLabel>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.highlights.map((h) => (
                  <div key={h.title} className="rounded-2xl border border-border bg-card-bg p-6">
                    <div className="w-8 h-1 rounded-full mb-4" style={{ backgroundColor: color }} />
                    <h3 className="font-semibold text-foreground mb-2">{h.title}</h3>
                    <p className="text-sm leading-relaxed text-text-muted">{h.description}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}
        </div>

        {/* Sidebar */}
        <motion.aside {...fadeUp(0.2)} className="space-y-8 lg:sticky lg:top-28 self-start">
          {project.demoNote && (
            <div className="rounded-2xl border p-6" style={{ borderColor: `${color}50`, backgroundColor: `${color}10` }}>
              <SectionLabel color={color}>Try the demo</SectionLabel>
              <p className="text-sm leading-relaxed text-foreground/90">{project.demoNote}</p>
            </div>
          )}
          <div>
            <SectionLabel color={color}>Tech stack</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {stack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full bg-surface/50 text-text-muted border border-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.aside>
      </div>

      {/* Prev / next */}
      {prev && next && (
        <nav className="grid sm:grid-cols-2 gap-4 mt-20 pt-10 border-t border-border">
          <AdjacentLink project={prev} direction="prev" />
          <AdjacentLink project={next} direction="next" />
        </nav>
      )}
    </article>
  )
}

function SectionLabel({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color }}>
      {children}
    </h2>
  )
}

function AdjacentLink({ project, direction }: { project: Project; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next'
  return (
    <Link
      href={`/projects/${project.id}`}
      className={`group rounded-2xl border border-border bg-card-bg p-6 transition-colors hover:border-foreground/30 ${isNext ? 'sm:text-right' : ''}`}
    >
      <p className="text-xs text-text-muted mb-2">{isNext ? 'Next project →' : '← Previous project'}</p>
      <p className="text-lg font-semibold text-foreground">
        <span className="mr-2">{project.icon}</span>
        {project.title}
      </p>
    </Link>
  )
}
