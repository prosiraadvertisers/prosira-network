"use client"

import { useState } from "react"
import * as THREE from "three"
import type { TradeCountry } from "@/data/countries"
import { pointOnEarth } from "./globe-geometry"

export function CountryMarker({ country }: { country: TradeCountry }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const isActive = isHovered || isFocused

  const markerColor = new THREE.Color(country.color)
  return <group
    position={pointOnEarth(country.latitude, country.longitude, 0.09)}
    name={`${country.name}: ${country.description}`}
    userData={{ market: country.market, description: country.description }}
    onPointerOver={(event) => { event.stopPropagation(); setIsHovered(true) }}
    onPointerOut={() => setIsHovered(false)}
    onClick={(event) => { event.stopPropagation(); setIsFocused((focused) => !focused) }}
  >
    <mesh scale={isActive ? 1.5 : 1}>
      <sphereGeometry args={[0.035, 16, 16]} />
      <meshBasicMaterial color={markerColor} toneMapped={false} />
    </mesh>
    <mesh scale={isActive ? 2.6 : 2}>
      <sphereGeometry args={[0.035, 16, 16]} />
      <meshBasicMaterial color={markerColor} transparent opacity={isActive ? 0.45 : 0.2} depthWrite={false} />
    </mesh>
  </group>
}
