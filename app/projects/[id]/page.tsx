import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { projects, getProjectById, getAdjacentProjects, siteMetadata } from '@/lib/data'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProjectDetail from '@/components/project/ProjectDetail'

interface PageProps {
  params: { id: string }
}

// Pre-renders a page for every project in lib/data.ts. New projects get a page automatically.
export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }))
}

export const dynamicParams = false // Unknown ids return 404

export function generateMetadata({ params }: PageProps): Metadata {
  const project = getProjectById(params.id)
  if (!project) return {}
  const title = `${project.title} | ${siteMetadata.title}`
  return {
    title,
    description: project.description,
    openGraph: { title, description: project.description },
  }
}

export default function ProjectPage({ params }: PageProps) {
  const project = getProjectById(params.id)
  if (!project) notFound()

  const { prev, next } = getAdjacentProjects(project.id)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-32 pb-24 px-6 md:px-8">
        <ProjectDetail project={project} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  )
}
