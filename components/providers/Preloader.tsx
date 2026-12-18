'use client'

import { useEffect, useState } from 'react'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const MIN_MS = 900
    const start = performance.now()
    let timeout: number | undefined
    const hide = () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start))
      timeout = window.setTimeout(() => setVisible(false), wait)
    }
    if (document.readyState === 'complete') hide()
    else window.addEventListener('load', hide, { once: true })
    return () => {
      window.removeEventListener('load', hide)
      window.clearTimeout(timeout)
    }
  }, [])

  useEffect(() => {
    if (visible) return
    const id = window.setTimeout(() => setDone(true), 300)
    return () => window.clearTimeout(id)
  }, [visible])

  if (done) return null

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-2.5 bg-background transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <span
        className="font-display text-2xl font-extrabold leading-none tracking-tight"
        style={{ color: 'var(--nx-accent)' }}
      >
        Hanan.dev
      </span>
      <div
        className="relative h-1 w-24 overflow-hidden rounded-full bg-zinc-800"
        role="progressbar"
        aria-label="Memuat portofolio"
      >
        <div
          className="shimmer-bar absolute bottom-0 left-0 top-0 w-1/3 rounded-full"
          style={{ backgroundColor: 'var(--nx-accent)' }}
        />
      </div>
    </div>
  )
}
