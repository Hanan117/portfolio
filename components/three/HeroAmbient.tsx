'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import type * as THREE from 'three'

function PointField({ color }: { color: string }) {
  const points = useRef<THREE.Points>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const scroll = useRef(0)

  const positions = useMemo(() => {
    const count = 700
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 9
      arr[i * 3 + 1] = (Math.random() - 0.5) * 5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 4
    }
    return arr
  }, [])

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onScroll = () => {
      scroll.current = window.scrollY / Math.max(window.innerHeight, 1)
    }
    window.addEventListener('pointermove', onPointer, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useFrame((_, delta) => {
    if (!points.current || document.hidden) return
    points.current.rotation.y = pointer.current.x * 0.12 + delta * 0.05 + points.current.rotation.y
    points.current.rotation.x += (pointer.current.y * 0.12 - points.current.rotation.x) * 0.02
    points.current.position.y = -scroll.current * 0.35
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} sizeAttenuation transparent opacity={0.55} />
    </points>
  )
}

export default function HeroAmbient({ color }: { color: string }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'low-power' }}
      camera={{ position: [0, 0, 5], fov: 55 }}
    >
      <PointField color={color} />
    </Canvas>
  )
}
