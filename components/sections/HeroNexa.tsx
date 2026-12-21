'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowRight,
  Brush,
  CalendarDays,
  Folder,
  Globe,
  Move,
  MousePointer2,
  PenTool,
  SquareDashed,
  Type,
  Undo2,
  ZoomIn,
  type LucideIcon,
} from 'lucide-react'
import { useAccent } from '@/components/providers/ThemeProvider'
import { ACCENTS, DEFAULT_ACCENT } from '@/lib/theme'
import { cn } from '@/lib/utils'
import type { Profile, Stat } from '@/lib/content'

const HeroAmbient = dynamic(() => import('@/components/three/HeroAmbient'), { ssr: false })

const TOOLS: { label: string; icon: LucideIcon | null }[] = [
  { label: 'Select', icon: MousePointer2 },
  { label: 'Move', icon: Move },
  { label: 'Marquee', icon: SquareDashed },
  { label: 'Zoom', icon: ZoomIn },
  { label: 'Brush', icon: Brush },
  { label: 'Text', icon: null },
  { label: 'Pen', icon: PenTool },
]

const DISCIPLINES = ['Web Development', 'AI Integration', 'Prompt Engineering', 'Problem Solving']

const STAT_ICONS: Record<Stat['icon'], LucideIcon> = {
  folder: Folder,
  calendar: CalendarDays,
  globe: Globe,
}

function AmbientLayer({ color, enabled }: { color: string; enabled: boolean }) {
  const [supported, setSupported] = useState(false)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    setSupported(Boolean(gl))
  }, [])

  if (!enabled || !supported) return null

  return (
    <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
      <HeroAmbient color={color} />
    </div>
  )
}

export function HeroNexa({ profile, stats }: { profile: Profile; stats: Stat[] }) {
  const { accent, setAccent } = useAccent()
  const reducedMotion = useReducedMotion()
  const heroCanvasRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -24])
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const swatchRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [activeTool, setActiveTool] = useState('Select')
  const [discipline, setDiscipline] = useState(DISCIPLINES[0])

  useEffect(() => {
    if (reducedMotion) return
    let index = 0
    const id = window.setInterval(() => {
      index = (index + 1) % DISCIPLINES.length
      setDiscipline(DISCIPLINES[index])
    }, 2400)
    return () => window.clearInterval(id)
  }, [reducedMotion])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = heroCanvasRef.current?.getBoundingClientRect()
    if (!rect) return
    const root = document.documentElement.style
    root.setProperty('--cursor-x', `${(e.clientX - rect.left).toFixed(1)}px`)
    root.setProperty('--cursor-y', `${(e.clientY - rect.top).toFixed(1)}px`)
  }

  const reset = () => {
    setAccent(DEFAULT_ACCENT)
    setActiveTool('Select')
    setDiscipline(DISCIPLINES[0])
    if (line1Ref.current) line1Ref.current.textContent = 'A HANAN'
    if (line2Ref.current) line2Ref.current.textContent = 'ASHRAWI'
    document.documentElement.style.setProperty('--cursor-x', '68%')
    document.documentElement.style.setProperty('--cursor-y', '44%')
  }

  const onSwatchKeyDown = (index: number, e: React.KeyboardEvent) => {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    const last = ACCENTS.length - 1
    let next = index
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last
    setAccent(ACCENTS[next].hex)
    swatchRefs.current[next]?.focus()
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[calc(100svh_-_4rem)] scroll-mt-16 overflow-hidden border-b border-border"
    >
      <aside
        aria-label="Alat kanvas dan tema aksen"
        className="relative z-20 hidden w-14 shrink-0 flex-col items-center justify-between gap-6 border-r border-border bg-background py-5 sm:flex sm:w-16"
      >
        <div className="flex flex-col items-center gap-2.5" role="toolbar" aria-label="Alat desain">
          {TOOLS.map((tool) => {
            const Icon = tool.icon
            const isActive = activeTool === tool.label
            return (
              <button
                key={tool.label}
                type="button"
                onClick={() => setActiveTool(tool.label)}
                aria-pressed={isActive}
                aria-label={`Alat ${tool.label}`}
                title={tool.label}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]',
                  !isActive && 'text-white/65 hover:bg-white/10 hover:text-white'
                )}
                style={
                  isActive
                    ? { backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }
                    : undefined
                }
              >
                {Icon ? (
                  <Icon className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <span className="font-display text-base font-bold leading-none" aria-hidden="true">
                    T
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="h-px w-6 bg-border" aria-hidden="true" />

        <div className="flex flex-col items-center gap-2.5" role="radiogroup" aria-label="Tema warna aksen">
          {ACCENTS.map((theme, index) => {
            const isActive = accent.toLowerCase() === theme.hex.toLowerCase()
            return (
              <button
                key={theme.hex}
                ref={(el) => {
                  swatchRefs.current[index] = el
                }}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={`Tema ${theme.name}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setAccent(theme.hex)}
                onKeyDown={(e) => onSwatchKeyDown(index, e)}
                className={cn(
                  'h-6 w-6 rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white',
                  isActive ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0A0A0A]' : 'opacity-80 hover:opacity-100'
                )}
                style={{ backgroundColor: theme.hex }}
              />
            )
          })}
        </div>

        <button
          type="button"
          onClick={reset}
          aria-label="Reset kanvas"
          title="Reset"
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
        >
          <Undo2 className="h-5 w-5" aria-hidden="true" />
        </button>
      </aside>

      <div ref={heroCanvasRef} className="relative flex-1 overflow-hidden bg-background">
        <div className="nexa-grid-base pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="nexa-cursor-aura pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="nexa-grid-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <AmbientLayer color={accent} enabled={!reducedMotion} />

        <div
          className="hero-intro group absolute bottom-0 right-0 hidden h-[78%] w-[46%] md:block lg:w-[44%]"
          style={{ animationDelay: '1100ms' }}
        >
          <motion.div
            className="absolute inset-0"
            style={reducedMotion ? undefined : { y: photoY }}
          >
            <div className="absolute left-4 top-4 z-20 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
              Hi, I am{' '}
              <span className="font-semibold" style={{ color: 'var(--nx-accent)' }}>
                A Hanan
              </span>{' '}
              👋
            </div>
            <Image
              src={profile.heroPhotoUrl}
              alt="Potret A Hanan Ashrawi Manap"
              fill
              priority
              sizes="(min-width: 1024px) 44vw, 46vw"
              className="character-blend object-contain object-bottom"
            />
          </motion.div>
        </div>

        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between gap-10 px-6 pb-10 pt-10 sm:px-10 sm:pb-12 md:pt-14 lg:px-14">
          <div className="hero-intro flex items-center gap-3" style={{ animationDelay: '1100ms' }}>
            <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-white">
              <span>{activeTool}</span>
              <MousePointer2 className="h-4 w-4 text-white/80" aria-hidden="true" />
            </span>
            <span className="font-mono-code text-xs text-white/60">Portfolio 2026</span>
          </div>

          <motion.div
            className="my-auto flex max-w-2xl flex-col items-start gap-6"
            style={reducedMotion ? undefined : { y: textY }}
          >
            <div
              className="hero-intro inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-4 py-2"
              style={{ animationDelay: '1180ms' }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--nx-accent)' }}
                aria-hidden="true"
              />
              <span className="text-xs text-white/70 sm:text-sm">Focus on</span>
              <span className="text-xs font-semibold sm:text-sm" style={{ color: 'var(--nx-accent)' }}>
                {discipline}
              </span>
            </div>

            <h1
              className="hero-intro font-display text-5xl font-black uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-[84px]"
              style={{ animationDelay: '1260ms' }}
              contentEditable
              suppressContentEditableWarning
              spellCheck={false}
              aria-label="A Hanan Ashrawi — klik untuk mengubah judul"
              title="Klik untuk mengubah judul"
            >
              <span ref={line1Ref} className="block text-white">
                A HANAN
              </span>
              <span ref={line2Ref} className="block" style={{ color: 'var(--nx-accent)' }}>
                ASHRAWI
              </span>
            </h1>

            <p
              className="hero-intro max-w-xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg"
              style={{ animationDelay: '1380ms' }}
            >
              {profile.bio}
            </p>
          </motion.div>

          <div
            className="hero-intro flex flex-col gap-8 xl:flex-row xl:items-end xl:justify-between"
            style={{ animationDelay: '1500ms' }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="accent-glow inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }}
              >
                <span>See Projects</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)]"
              >
                Contact Me
              </a>
            </div>

            <div className="flex w-full justify-end xl:w-auto">
              <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 xl:w-auto">
                {stats.map((stat) => {
                  const Icon = STAT_ICONS[stat.icon]
                  return (
                    <article
                      key={stat.label}
                      className="flex min-w-[172px] flex-col gap-1.5 rounded-2xl border border-border bg-surface/65 px-5 py-4 backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" style={{ color: 'var(--nx-accent)' }} aria-hidden="true" />
                        <span className="font-mono-code text-[11px] uppercase tracking-wider text-white/65">
                          {stat.label}
                        </span>
                      </div>
                      <span className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                        {stat.value}
                      </span>
                      <span className="text-xs text-white/60">{stat.caption}</span>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
