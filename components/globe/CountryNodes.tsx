"use client"

import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"
import { tradeCountries } from "@/data/countries"
import { sceneMotion } from "./scene-motion"
import { pointOnEarth } from "./globe-geometry"

export function CountryNodes() {
  const indiaGlow = useRef<THREE.MeshBasicMaterial>(null)
  const indiaPulse = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.2) * 0.22
    if (indiaGlow.current) indiaGlow.current.opacity = 0.2 + Math.sin(clock.elapsedTime * 2.2) * 0.11
    if (indiaPulse.current) indiaPulse.current.scale.setScalar(pulse)
  })

  return <group>
    {tradeCountries.map((country) => {
      const position = pointOnEarth(country.latitude, country.longitude, 0.055)
      const isIndia = country.name === "India"
      if (!isIndia) return null
      return <group key={country.name} position={position}>
        {isIndia && <group ref={indiaPulse} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize())}>
          <mesh>
            <ringGeometry args={[0.066, 0.078, 40]} />
            <meshBasicMaterial color="#38DFFF" transparent opacity={0.58} depthWrite={false} />
          </mesh>
        </group>}
        <mesh>
          <sphereGeometry args={[isIndia ? 0.045 : 0.025, 12, 12]} />
          <meshBasicMaterial color={isIndia ? "#9ff6ff" : country.color} />
        </mesh>
        <mesh scale={isIndia ? 2.4 : 1.7}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshBasicMaterial ref={isIndia ? indiaGlow : undefined} color={country.color} transparent opacity={isIndia ? sceneMotion.indiaGlow : 0.25} depthWrite={false} />
        </mesh>
      </group>
    })}
  </group>
}
