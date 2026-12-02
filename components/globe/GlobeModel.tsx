"use client"

import { useFrame } from "@react-three/fiber"
import { useTexture } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"
import { tradeCountries } from "@/data/countries"
import { CountryMarker } from "./CountryMarker"
import { TradeRoutes } from "./TradeRoutes"
import { INDIA_CENTERED_ROTATION_Y } from "./scene-motion"

export function GlobeModel({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const globe = useRef<THREE.Group>(null)
  const earthTexture = useTexture("/images/earth-albedo.webp")
  earthTexture.colorSpace = THREE.SRGBColorSpace
  earthTexture.anisotropy = 8

  useFrame((state, delta) => {
    if (reducedMotion) return

    const scroll = typeof window === "undefined" ? 0 : THREE.MathUtils.clamp(window.scrollY / Math.max(window.innerHeight * 1.25, 1), 0, 1)
    if (globe.current) {
      globe.current.rotation.y = THREE.MathUtils.damp(globe.current.rotation.y, INDIA_CENTERED_ROTATION_Y + scroll * 0.12, 0.12, delta)
      globe.current.rotation.x = THREE.MathUtils.damp(globe.current.rotation.x, 0.06 + scroll * -0.13, 0.12, delta)
    }
    const camera = state.camera as THREE.PerspectiveCamera
    const targetFov = 38 - scroll * 5
    camera.fov = THREE.MathUtils.damp(camera.fov, targetFov, 0.1, delta)
    camera.updateProjectionMatrix()
  })

  return <group ref={globe} rotation={[0.035, INDIA_CENTERED_ROTATION_Y, 0.04]}>
    <mesh>
      <sphereGeometry args={[2, 72, 72]} />
      <meshStandardMaterial map={earthTexture} roughness={0.88} metalness={0.12} emissive="#102e4d" emissiveIntensity={0.36} />
    </mesh>
    <mesh scale={1.006}>
      <sphereGeometry args={[2, 48, 48]} />
      <meshBasicMaterial color="#8be2ff" wireframe transparent opacity={0.065} depthWrite={false} />
    </mesh>
    <mesh scale={1.13}>
      <sphereGeometry args={[2, 48, 48]} />
      <meshBasicMaterial color="#37aaff" transparent opacity={0.14} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    {tradeCountries.map((country) => <CountryMarker key={country.name} country={country} />)}
    <TradeRoutes reducedMotion={reducedMotion} />
  </group>
}
