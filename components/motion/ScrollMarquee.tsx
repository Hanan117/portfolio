'use client'

import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

const PHRASES = ['Web Development', 'AI Integration', 'Prompt Engineering', 'Problem Solving']

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

export function ScrollMarquee() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const inView = useInView(containerRef, { margin: '200px' })

  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !inView) return
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    let moveBy = direction.current * -2.5 * (delta / 1000)
    moveBy += moveBy * factor
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="overflow-hidden border-b border-border bg-background py-5 sm:py-7"
    >
      <motion.div
        className="flex w-max whitespace-nowrap font-display text-[clamp(40px,8vw,120px)] font-black uppercase leading-none tracking-[-0.03em] will-change-transform"
        style={reducedMotion ? undefined : { x }}
      >
        {Array.from({ length: 4 }).map((_, copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {PHRASES.map((phrase) => (
              <span key={phrase} className="flex shrink-0 items-center">
                <span className="marquee-outline px-5 sm:px-7">{phrase}</span>
                <span className="marquee-star text-[0.45em]">✦</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
