'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between gap-4 px-5 sm:px-6">
        <a
          href="#home"
          className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--nx-accent)]"
          aria-label="A Hanan Ashrawi Manap — kembali ke atas"
        >
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg font-display text-sm font-black tracking-tight"
            style={{ backgroundColor: 'var(--nx-accent)', color: 'var(--nx-accent-ink)' }}
            aria-hidden="true"
          >
            AH
          </span>
          <span className="font-display text-base font-bold tracking-wide text-white">Hanan.dev</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? 'true' : undefined}
              className={cn(
                'text-sm font-medium transition-colors',
                active === link.href ? 'text-white' : 'text-white/70 hover:text-white'
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-white/30 sm:text-sm"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span className="whitespace-nowrap">Open to Internship</span>
            <ArrowUpRight className="h-4 w-4 text-white/80" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--nx-accent)] lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        hidden={!open}
        aria-label="Navigasi mobile"
        className="flex flex-wrap items-center gap-5 border-t border-border bg-[#0F0F0F] px-6 py-4 lg:hidden"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={cn(
              'text-sm font-medium',
              active === link.href ? 'text-white' : 'text-white/75'
            )}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
