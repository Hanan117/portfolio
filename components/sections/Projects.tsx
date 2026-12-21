'use client'

import { useRef } from 'react'
import { useScroll } from 'motion/react'
import { ProjectCard } from '@/components/sections/ProjectCard'
import { Reveal } from '@/components/motion/Reveal'
import type { Project } from '@/lib/content'

export function Projects({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start end', 'end start'],
  })

  return (
    <section id="projects" className="scroll-mt-16 border-b border-border bg-background px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="flex flex-col gap-2">
              <span
                className="font-mono-code text-xs uppercase tracking-widest"
                style={{ color: 'var(--nx-accent)' }}
              >
                Karya Pilihan (Solo Developer)
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                5 Proyek Unggulan
              </h2>
            </div>
            <p className="max-w-md text-sm text-white/65">
              Dibangun untuk memudahkan orang lain menyelesaikan masalah sehari-hari - mulai dari web perizinan santri, pelacakan kebiasaan, ruang baca buku, pembelajaran bahasa inggris, dan membuat portfolio 3d interaktif.
            </p>
          </div>
        </Reveal>

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  )
}
