'use client'

import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion()

  if (reducedMotion) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true, stopInertiaOnNavigate: true }}>
      {children}
    </ReactLenis>
  )
}
