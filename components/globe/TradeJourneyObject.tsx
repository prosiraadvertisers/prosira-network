"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { sceneMotion } from "./scene-motion"

function fadeBetween(value: number, start: number, end: number) {
  const progress = THREE.MathUtils.clamp((value - start) / (end - start), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

export function TradeJourneyObject({ lowPower }: { lowPower: boolean }) {
  const journey = useRef<THREE.Group>(null)
  const crate = useRef<THREE.Group>(null)
  const container = useRef<THREE.Group>(null)
  const ship = useRef<THREE.Group>(null)
  const aircraft = useRef<THREE.Group>(null)
  const routeMaterial = useRef<THREE.LineBasicMaterial>(null)
  const cargoMaterials = useRef<(THREE.Material | null)[]>([])
  const path = useMemo(() => new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-2.7, 0.36, 2.42),
    new THREE.Vector3(0, 1.05, 2.65),
    new THREE.Vector3(2.7, 0.36, 2.42),
  ).getPoints(60), [])

  useFrame((state) => {
    const progress = THREE.MathUtils.clamp(sceneMotion.journeyProgress, 0, 1)
    const compactScale = Math.min(1, window.innerWidth / 390)
    const reveal = fadeBetween(progress, 0.01, 0.06)
    if (journey.current) {
      journey.current.position.set((-2.7 + progress * 5.4) * compactScale, 0.36 + Math.sin(progress * Math.PI) * 0.68, 2.55)
      journey.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.12
      journey.current.scale.setScalar(compactScale * (lowPower ? 0.82 : 1) * reveal)
    }
    if (routeMaterial.current) routeMaterial.current.opacity = reveal * 0.5
    const stages = [
      { ref: crate, amount: 1 - fadeBetween(progress, 0.27, 0.39) },
      { ref: container, amount: fadeBetween(progress, 0.25, 0.38) * (1 - fadeBetween(progress, 0.6, 0.72)) },
      { ref: ship, amount: fadeBetween(progress, 0.58, 0.72) * (1 - fadeBetween(progress, 0.8, 0.9)) },
      { ref: aircraft, amount: fadeBetween(progress, 0.79, 0.9) },
    ]
    stages.forEach(({ ref, amount }, index) => {
      if (ref.current) ref.current.scale.setScalar(amount)
      const material = cargoMaterials.current[index]
      if (material && "opacity" in material) material.opacity = amount
    })
  })

  return <group>
    <line>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array(path.flatMap((point) => [point.x, point.y, point.z])), 3]} /></bufferGeometry>
      <lineBasicMaterial ref={routeMaterial} color="#5bdcff" transparent opacity={0} depthWrite={false} />
    </line>
    <group ref={journey}>
      <pointLight color="#76dfff" intensity={lowPower ? 0.7 : 1.3} distance={1.5} />
      <group ref={crate}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.35, 0.29, 0.32]} />
          <meshStandardMaterial ref={(material) => { cargoMaterials.current[0] = material }} color="#d7a979" emissive="#8f512c" emissiveIntensity={0.25} roughness={0.72} transparent opacity={1} />
        </mesh>
      </group>
      <group ref={container}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.78, 0.37, 0.34]} />
          <meshStandardMaterial ref={(material) => { cargoMaterials.current[1] = material }} color="#1d73a9" emissive="#1c8cd2" emissiveIntensity={0.55} metalness={0.48} roughness={0.4} transparent opacity={0} />
        </mesh>
      </group>
      <group ref={ship}>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[0.9, 0.15, 0.27]} />
          <meshStandardMaterial ref={(material) => { cargoMaterials.current[2] = material }} color="#a3d7e8" emissive="#29789d" emissiveIntensity={0.48} metalness={0.4} roughness={0.38} transparent opacity={0} />
        </mesh>
        <mesh position={[0, 0.13, 0]}>
          <boxGeometry args={[0.36, 0.18, 0.25]} />
          <meshStandardMaterial color="#e3f5ff" emissive="#70dfff" emissiveIntensity={0.2} transparent opacity={0.7} />
        </mesh>
      </group>
      <group ref={aircraft}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.075, 0.53, 3, 8]} />
          <meshStandardMaterial ref={(material) => { cargoMaterials.current[3] = material }} color="#e1f5ff" emissive="#43c8ff" emissiveIntensity={0.5} metalness={0.4} roughness={0.35} transparent opacity={0} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.07, 0.65, 0.12]} />
          <meshBasicMaterial color="#73ddff" transparent opacity={0.55} />
        </mesh>
      </group>
    </group>
  </group>
}
