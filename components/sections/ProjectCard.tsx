'use client'

import Image from 'next/image'
import Link from 'next/link'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/content'

export function ProjectCard({
  project,
  index,
  progress,
}: {
  project: Project
  index: number
  progress: MotionValue<number>
}) {
  const ref = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const wide = project.slug === 'portofolio'
  const direction = index % 2 === 0 ? 1 : -1
  const y = useTransform(progress, [0, 1], [28 * direction, -28 * direction])
  const external = Boolean(project.demoUrl)

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const lift = useMotionValue(0)
  const spring = { stiffness: 260, damping: 24, mass: 0.5 }
  const smoothRotateX = useSpring(rotateX, spring)
  const smoothRotateY = useSpring(rotateY, spring)
  const smoothLift = useSpring(lift, spring)

  const handlePointerMove = (e: React.PointerEvent) => {
    if (reducedMotion || window.matchMedia('(pointer: coarse)').matches) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateX.set(-py * 6)
    rotateY.set(px * 6)
    lift.set(-4)
  }

  const handlePointerLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    lift.set(0)
  }

  const card = (
    <motion.article
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reducedMotion
          ? undefined
          : { rotateX: smoothRotateX, rotateY: smoothRotateY, y: smoothLift, transformPerspective: 900 }
      }
      className={cn(
        'tilt-card group flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-white/30',
        wide && 'md:flex-row md:gap-6'
      )}
    >
      <div
        className={cn(
          'relative aspect-video overflow-hidden rounded-xl bg-[#0F0F0F]',
          wide && 'shrink-0 md:w-1/2 lg:self-center'
        )}
      >
        <Image
          src={project.thumbnailUrl}
          alt={`Antarmuka aplikasi ${project.title}`}
          fill
          sizes={wide ? '(min-width: 768px) 45vw, 90vw' : '(min-width: 1024px) 30vw, 90vw'}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className={cn('flex flex-1 flex-col gap-2', wide && 'justify-between py-1')}>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span
              className="font-mono-code text-xs tabular-nums"
              style={{ color: 'var(--nx-accent)' }}
            >
              {project.year} · {project.featured && wide ? 'FEATURED' : project.role.toUpperCase()}
            </span>
            <span className="text-xs text-white/50">{String(project.sortOrder).padStart(2, '0')}</span>
          </div>
          <h3 className={cn('font-bold text-white', wide ? 'text-2xl' : 'text-xl')}>
            {project.title}
          </h3>
          <p className="text-sm text-white/70">{project.summary}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2.5 py-1 font-mono-code text-[11px] text-white/75"
            >
              {tech}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-white/70 transition-colors group-hover:text-white">
            {external ? 'Buka Situs' : 'Detail'}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </motion.article>
  )

  return (
    <motion.div style={reducedMotion ? undefined : { y }} className={cn(wide && 'md:col-span-2')}>
      {external ? (
        <a
          href={project.demoUrl as string}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Kunjungi ${project.title} di luar situs`}
          className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
        >
          {card}
        </a>
      ) : (
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`Lihat detail proyek ${project.title}`}
          className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
        >
          {card}
        </Link>
      )}
    </motion.div>
  )
}
