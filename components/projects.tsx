'use client'
import { useSectionInView } from '@/lib/hooks'
import type { Project as ProjectData } from '@/lib/types'
import type { JSX } from 'react'
import Project from './project'
import SectionHeading from './section-heading'

export default function Projects({ projects }: { projects: readonly ProjectData[] }): JSX.Element {
  const { ref } = useSectionInView('Projects', 0)

  return (
    <section ref={ref} id="projects" className="mb-10 w-full min-w-0 max-w-[53rem] scroll-mt-28 sm:mb-20">
      <SectionHeading>My projects</SectionHeading>
      <ul role="list" className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {projects.map((project) => (
          <li key={project.repo ?? project.github ?? project.title} className="min-w-0">
            <Project {...project} />
          </li>
        ))}
      </ul>
    </section>
  )
}
