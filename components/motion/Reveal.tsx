'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

// Content is visible by default; it is only hidden once JS confirms it is below the fold.
// That keeps reduced-motion users, no-JS users and crawlers from ever seeing empty sections.
export function Reveal({
  children,
  delay = 0,
  variant = 'up',
  className,
}: {
  children: React.ReactNode
  delay?: number
  variant?: 'up' | 'left' | 'right' | 'scale'
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    if (rect.top <= window.innerHeight) return

    el.dataset.hidden = 'true'
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.dataset.shown = 'true'
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={variant}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn(
        'transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none',
        className
      )}
    >
      {children}
    </div>
  )
}
