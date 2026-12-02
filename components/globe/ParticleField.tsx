"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

export function ParticleField({ count }: { count: number }) {
  const points = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const radius = 2.25 + Math.random() * 1.5
      const theta = Math.random() * Math.PI * 2
      const y = Math.random() * 2 - 1
      const ring = Math.sqrt(1 - y * y)
      values[index * 3] = radius * ring * Math.cos(theta)
      values[index * 3 + 1] = radius * y
      values[index * 3 + 2] = radius * ring * Math.sin(theta)
    }
    return values
  }, [count])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.012
  })

  return <points ref={points}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
    <pointsMaterial color="#79dfff" size={0.018} transparent opacity={0.62} sizeAttenuation depthWrite={false} />
  </points>
}
