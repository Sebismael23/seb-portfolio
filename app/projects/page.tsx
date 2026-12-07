'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, type Project } from '@/lib/data'
import ProjectCard from '@/components/ui/ProjectCard'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

type FilterKey = 'all' | 'web' | 'data' | 'other'

const isWeb = (p: Project) =>
  p.tech.some((t) => ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js'].includes(t))

const isData = (p: Project) =>
  p.tech.some((t) => ['Python', 'SQL', 'PostgreSQL', 'R', 'Pandas'].includes(t))

function matchesFilter(project: Project, filter: FilterKey) {
  if (filter === 'all') return true
  if (filter === 'web') return isWeb(project)
  if (filter === 'data') return isData(project)
  return !isWeb(project) && !isData(project)
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<FilterKey>('all')

  // Hide filters until there are enough projects to warrant filtering, and omit empty categories
  const showFilters = projects.length >= 6
  const availableFilters: FilterKey[] = (['all', 'web', 'data', 'other'] as const).filter(
    (opt) => opt === 'all' || projects.some((p) => matchesFilter(p, opt))
  )

  const filteredProjects = showFilters
    ? projects.filter((project) => matchesFilter(project, filter))
    : projects

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-32 pb-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <p className="text-accent-blue text-sm tracking-widest mb-4 font-mono">
              ALL PROJECTS
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
              My Work
            </h1>
            <p className="text-xl text-text-muted max-w-2xl mx-auto">
              Live products and applications I&apos;ve designed, built, and shipped.
            </p>
          </motion.div>

          {/* Filter Buttons (automatically appear once 6+ projects exist) */}
          {showFilters && availableFilters.length > 2 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {availableFilters.map((filterOption) => (
                <button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    filter === filterOption
                      ? 'bg-accent-blue text-white shadow-lg shadow-accent-blue/30'
                      : 'bg-card-bg text-foreground border border-border hover:border-accent-blue'
                  }`}
                >
                  {filterOption.charAt(0).toUpperCase() + filterOption.slice(1)}
                </button>
              ))}
            </motion.div>
          )}

          {/* Projects Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
