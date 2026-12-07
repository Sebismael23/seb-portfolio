'use client'

import { motion } from 'framer-motion'
import { skills, skillCategories } from '@/lib/data'
import SectionHeader from '@/components/ui/SectionHeader'

export default function Skills() {
  const grouped = skillCategories
    .map((cat) => ({
      ...cat,
      items: skills.filter((s) => s.category === cat.id),
    }))
    .filter((cat) => cat.items.length > 0)

  return (
    <section id="skills" className="py-24 md:py-32 px-6 md:px-8 relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:bg-surface-dark dark:from-surface-dark dark:via-surface-dark dark:to-surface-dark">
      {/* Gradient background for dark mode */}
      <div
        className="absolute inset-0 hidden dark:block"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 70% 30%, rgba(139, 92, 246, 0.1) -20%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 30% 80%, rgba(59, 130, 246, 0.1) -20%, transparent 50%),
            linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(15,15,20,0.4) 50%, rgba(0,0,0,0) 100%)
          `,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader label="CAPABILITIES" title="Tech Stack" />

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-background rounded-2xl border border-border overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface/50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-sm text-text-muted font-mono">stack.sh</span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent-blue" />
                Shipped in projects
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-text-muted" />
                Working / refreshing
              </span>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="p-6 md:p-8 font-mono text-sm">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-text-muted mb-8"
            >
              $ cat stack.json | group --by-domain
            </motion.p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {grouped.map((group, groupIndex) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: groupIndex * 0.06 }}
                  className="rounded-xl border border-border bg-card-bg/60 p-5"
                >
                  <h3 className="text-xs uppercase tracking-widest text-accent-blue mb-4">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const shipped = skill.level === 'shipped'
                      return (
                        <span
                          key={skill.name}
                          className={
                            shipped
                              ? 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-accent-blue/10 text-foreground border border-accent-blue/30'
                              : 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-surface/40 text-text-muted border border-border border-dashed'
                          }
                        >
                          <span
                            className={
                              shipped
                                ? 'w-1.5 h-1.5 rounded-full bg-accent-blue'
                                : 'w-1.5 h-1.5 rounded-full border border-text-muted'
                            }
                          />
                          {skill.name}
                        </span>
                      )
                    })}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile legend */}
            <div className="flex sm:hidden flex-wrap items-center gap-4 text-xs font-mono text-text-muted mt-6 pt-4 border-t border-border">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent-blue" />
                Shipped in projects
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full border border-text-muted" />
                Working / refreshing
              </span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-green-400 mt-8"
            >
              ✓ {skills.length} tools indexed
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
