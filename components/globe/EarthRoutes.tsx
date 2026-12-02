"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"
import { INDIA_ORIGIN, tradeCountries } from "@/data/countries"
import { tradeRoutes } from "@/data/trade-routes"
import { sceneMotion } from "./scene-motion"
import { pointOnEarth, EARTH_RADIUS, NETWORK_ROUTE_ALTITUDE } from "./globe-geometry"

export function EarthRoutes() {
  const materials = useRef<(THREE.LineBasicMaterial | null)[]>([])
  const curves = useMemo(() => tradeRoutes.map((route) => {
    const origin = INDIA_ORIGIN
    const destination = tradeCountries.find((country) => country.name === route.destination)
    if (!origin || !destination) return null
    const start = pointOnEarth(origin.latitude, origin.longitude, NETWORK_ROUTE_ALTITUDE)
    const end = pointOnEarth(destination.latitude, destination.longitude, NETWORK_ROUTE_ALTITUDE)
    const middle = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(EARTH_RADIUS + 0.68)
    return new THREE.QuadraticBezierCurve3(start, middle, end).getPoints(44)
  }), [])

  useFrame(() => {
    materials.current.forEach((material) => {
      if (material) material.opacity = sceneMotion.routeGlow * 0.52
    })
  })

  return <group>
    {curves.map((points, index) => points && <line key={tradeRoutes[index].destination}>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[new Float32Array(points.flatMap((point) => [point.x, point.y, point.z])), 3]} /></bufferGeometry>
      <lineBasicMaterial ref={(material) => { materials.current[index] = material }} color={tradeRoutes[index].color} transparent opacity={sceneMotion.routeGlow * 0.52} depthWrite={false} />
    </line>)}
  </group>
}
