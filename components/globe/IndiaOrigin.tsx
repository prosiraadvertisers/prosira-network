"use client"

import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useRef } from "react"
import { INDIA_ORIGIN } from "@/data/countries"
import { NETWORK_ROUTE_ALTITUDE, pointOnEarth } from "./globe-geometry"

const originPosition = pointOnEarth(INDIA_ORIGIN.latitude, INDIA_ORIGIN.longitude, NETWORK_ROUTE_ALTITUDE)
const surfaceNormal = originPosition.clone().normalize()
const surfaceOrientation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), surfaceNormal)

export function IndiaOrigin() {
  const animationStart = useRef<number | null>(null)
  const pulseRing = useRef<THREE.Mesh>(null)
  const ringMaterial = useRef<THREE.MeshBasicMaterial>(null)
  const auraMaterial = useRef<THREE.MeshBasicMaterial>(null)

  useFrame(({ clock }) => {
    if (animationStart.current === null) animationStart.current = clock.elapsedTime
    const elapsed = clock.elapsedTime - animationStart.current
    const introPulse = Math.max(0, 1 - elapsed / 1.15)
    const pulse = 0.5 + Math.sin(elapsed * 3.4) * 0.5
    if (pulseRing.current) pulseRing.current.scale.setScalar(0.85 + pulse * 0.65 + introPulse * 0.3)
    if (ringMaterial.current) ringMaterial.current.opacity = 0.38 + pulse * 0.36 + introPulse * 0.24
    if (auraMaterial.current) auraMaterial.current.opacity = 0.08 + pulse * 0.12 + introPulse * 0.1
  })

  return <group position={originPosition} quaternion={surfaceOrientation} name="India, origin of the DoExim global network">
    <mesh>
      <sphereGeometry args={[0.055, 16, 16]} />
      <meshBasicMaterial color="#A8EEFF" toneMapped={false} />
    </mesh>
    <mesh>
      <sphereGeometry args={[0.105, 16, 16]} />
      <meshBasicMaterial ref={auraMaterial} color="#38DFFF" transparent opacity={0.14} blending={THREE.AdditiveBlending} depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
    <mesh ref={pulseRing} position={[0, 0, 0.005]}>
      <ringGeometry args={[0.075, 0.09, 32]} />
      <meshBasicMaterial ref={ringMaterial} color="#38DFFF" transparent opacity={0.8} side={THREE.DoubleSide} depthTest={false} depthWrite={false} toneMapped={false} />
    </mesh>
  </group>
}
