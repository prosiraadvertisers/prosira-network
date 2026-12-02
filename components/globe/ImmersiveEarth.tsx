"use client"

import { useTexture } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"
import { BusinessPlatforms } from "./BusinessPlatforms"
import { CountryNodes } from "./CountryNodes"
import { IndiaOrigin } from "./IndiaOrigin"
import { TradeRoutes } from "./TradeRoutes"
import { ParticleField } from "./ParticleField"
import { ScrollCameraController } from "./ScrollCameraController"
import { TradeJourneyObject } from "./TradeJourneyObject"
import { EARTH_RADIUS } from "./globe-geometry"
import { sceneMotion } from "./scene-motion"

export function ImmersiveEarth({ reducedMotion, lowPower }: { reducedMotion: boolean; lowPower: boolean }) {
  const planet = useRef<THREE.Group>(null)
  const earthTexture = useTexture("/images/earth-albedo.webp")
  earthTexture.colorSpace = THREE.SRGBColorSpace
  earthTexture.anisotropy = 4

  return <>
    <ambientLight intensity={0.8} />
    <directionalLight position={[-4, 3, 6]} intensity={2.25} color="#d6f1ff" />
    <pointLight position={[3, -1, 4]} intensity={17} distance={13} color="#238bff" />
    <ScrollCameraController planet={planet} reducedMotion={reducedMotion} />
    <group ref={planet} rotation={[sceneMotion.rotationX, sceneMotion.rotationY, 0]}>
      <mesh>
        <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
        <meshStandardMaterial map={earthTexture} roughness={0.94} metalness={0.08} emissive="#081e38" emissiveIntensity={0.2} />
      </mesh>
      <mesh scale={1.008}>
        <sphereGeometry args={[EARTH_RADIUS, 48, 48]} />
        <meshBasicMaterial color="#64d9ff" wireframe transparent opacity={0.045} depthWrite={false} />
      </mesh>
      <mesh scale={1.13}>
        <sphereGeometry args={[EARTH_RADIUS, 48, 48]} />
        <meshBasicMaterial color="#258dff" transparent opacity={0.105} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <TradeRoutes reducedMotion={reducedMotion} />
      <CountryNodes />
      <IndiaOrigin />
    </group>
    <BusinessPlatforms />
    <TradeJourneyObject lowPower={lowPower} />
    {!reducedMotion && <ParticleField count={lowPower ? 90 : 260} />}
  </>
}
