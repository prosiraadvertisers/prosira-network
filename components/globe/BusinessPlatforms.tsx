"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { zones } from "@/data/zones"
import { sceneMotion } from "./scene-motion"

function Platform({ color, index }: { color: string; index: number }) {
  const platform = useRef<THREE.Group>(null)
  const materials = useRef<(THREE.Material | null)[]>([])
  const angle = (index / zones.length) * Math.PI * 2 - Math.PI / 2
  const position: [number, number, number] = [Math.cos(angle) * 2.75, Math.sin(angle) * 1.8, 1.2 + Math.cos(angle * 2) * 0.18]

  useFrame((state) => {
    const reveal = THREE.MathUtils.clamp(sceneMotion.zonesReveal, 0, 1)
    if (platform.current) {
      platform.current.scale.setScalar(reveal)
      platform.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + index) * 0.045 * reveal
      platform.current.rotation.y = state.clock.elapsedTime * 0.12 + index * 0.7
    }
    materials.current.forEach((material) => {
      if (material && "opacity" in material) material.opacity = reveal * (material === materials.current[1] ? 0.24 : 0.72)
    })
  })

  return <group ref={platform} position={position}>
    <mesh>
      <cylinderGeometry args={[0.38, 0.46, 0.11, 6]} />
      <meshStandardMaterial ref={(material) => { materials.current[0] = material }} color="#11253d" emissive={color} emissiveIntensity={1.2} metalness={0.76} roughness={0.3} transparent opacity={0} />
    </mesh>
    <mesh position={[0, 0.11, 0]}>
      <cylinderGeometry args={[0.29, 0.31, 0.08, 6]} />
      <meshStandardMaterial ref={(material) => { materials.current[1] = material }} color={color} emissive={color} emissiveIntensity={1.6} metalness={0.32} roughness={0.25} transparent opacity={0} />
    </mesh>
    <mesh position={[0, 0.2, 0]}>
      <octahedronGeometry args={[0.12, 0]} />
      <meshBasicMaterial ref={(material) => { materials.current[2] = material }} color={color} transparent opacity={0} />
    </mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
      <torusGeometry args={[0.43, 0.012, 6, 36]} />
      <meshBasicMaterial ref={(material) => { materials.current[3] = material }} color={color} transparent opacity={0} />
    </mesh>
  </group>
}

function PlatformLink({ color, start, end }: { color: string; start: THREE.Vector3; end: THREE.Vector3 }) {
  const material = useRef<THREE.LineBasicMaterial>(null)
  useFrame(() => {
    if (material.current) material.current.opacity = sceneMotion.zonesReveal * 0.42
  })

  return <line>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array([start.x, start.y, start.z, end.x, end.y, end.z]), 3]} /></bufferGeometry>
    <lineBasicMaterial ref={material} color={color} transparent opacity={0} depthWrite={false} />
  </line>
}

export function BusinessPlatforms() {
  const links = useMemo(() => zones.map((_, index) => {
    const angle = (index / zones.length) * Math.PI * 2 - Math.PI / 2
    const end = new THREE.Vector3(Math.cos(angle) * 2.75, Math.sin(angle) * 1.8, 1.2 + Math.cos(angle * 2) * 0.18)
    const start = end.clone().multiplyScalar(0.67)
    return [start, end]
  }), [])

  return <group>
    {links.map(([start, end], index) => <PlatformLink key={`link-${zones[index].number}`} start={start} end={end} color={zones[index].color} />)}
    {zones.map((zone, index) => <Platform key={zone.number} color={zone.color} index={index} />)}
  </group>
}
