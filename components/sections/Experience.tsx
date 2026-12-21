'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import { Reveal } from '@/components/motion/Reveal'
import type { Experience as ExperienceItem } from '@/lib/content'

export function Experience({ items }: { items: ExperienceItem[] }) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  })

  return (
    <section id="experience" className="scroll-mt-16 border-b border-border bg-surface-2 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        <Reveal>
          <div className="flex flex-col gap-2">
            <span
              className="font-mono-code text-xs uppercase tracking-widest"
              style={{ color: 'var(--nx-accent)' }}
            >
              Pengalaman &amp; Pendidikan
            </span>
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">Experience</h2>
          </div>
        </Reveal>

        <div ref={timelineRef} className="relative flex flex-col gap-8 pl-8">
          <div className="absolute bottom-0 left-0 top-0 w-[2px] bg-border" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-[2px] origin-top"
            style={{
              backgroundColor: 'var(--nx-accent)',
              scaleY: reducedMotion ? 1 : scrollYProgress,
            }}
          />

          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.1}>
              <div className="relative">
                <span
                  className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-surface-2"
                  style={{ backgroundColor: 'var(--nx-accent)' }}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-2 rounded-2xl border border-border bg-surface p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-code text-xs uppercase"
                      style={{ color: 'var(--nx-accent)' }}
                    >
                      {item.org}
                    </span>
                    <span className="rounded-full border border-border bg-background px-3 py-1 font-mono-code text-xs text-white/75">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  {item.description && (
                    <p className="text-sm leading-relaxed text-white/70">{item.description}</p>
                  )}
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit text-sm font-semibold underline decoration-[color:var(--nx-accent)] underline-offset-4"
                    >
                      Lihat sertifikat
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
