"use client"

import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { INDIA_ORIGIN, tradeCountries } from "@/data/countries"
import { tradeRoutes } from "@/data/trade-routes"
import { sceneMotion } from "./scene-motion"
import { NETWORK_ROUTE_ALTITUDE, pointOnEarth } from "./globe-geometry"
import { RouteParticle } from "./RouteParticle"

const INDIA_HIGHLIGHT_DURATION = 1.15
const ROUTE_STAGGER = 0.18
const ROUTE_DRAW_DURATION = 0.9
const ROUTE_SEGMENTS = 72

export function TradeRoutes({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const destinationMaterials = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const animationStart = useRef<number | null>(null)
  const routes = useMemo(() => tradeRoutes.flatMap((route, index) => {
    const origin = INDIA_ORIGIN
    const destination = tradeCountries.find((country) => country.name === route.destination)
    if (!destination) return []

    const start = pointOnEarth(origin.latitude, origin.longitude, NETWORK_ROUTE_ALTITUDE)
    const end = pointOnEarth(destination.latitude, destination.longitude, NETWORK_ROUTE_ALTITUDE)
    const control = start.clone().add(end).normalize().multiplyScalar(2.52)
    const curve = new THREE.QuadraticBezierCurve3(start, control, end)
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(ROUTE_SEGMENTS))
    lineGeometry.setDrawRange(0, 0)
    const line = new THREE.Line(
      lineGeometry,
      new THREE.LineBasicMaterial({ color: route.color, transparent: true, opacity: 0.92, depthTest: false, depthWrite: false, toneMapped: false }),
    )
    line.renderOrder = 3
    const glow = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 72, 0.014, 5, false),
      new THREE.MeshBasicMaterial({ color: route.color, transparent: true, opacity: 0.24, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    )
    glow.renderOrder = 2
    return [{ destination, curve, line, glow, index }]
  }), [])

  useEffect(() => () => {
    routes.forEach(({ line, glow }) => {
      line.geometry.dispose()
      ;(line.material as THREE.Material).dispose()
      glow.geometry.dispose()
      ;(glow.material as THREE.Material).dispose()
    })
  }, [routes])

  useFrame((state) => {
    if (animationStart.current === null) animationStart.current = state.clock.elapsedTime
    const elapsed = state.clock.elapsedTime - animationStart.current
    routes.forEach(({ line, glow }, index) => {
      const activation = reducedMotion
        ? 1
        : THREE.MathUtils.clamp((elapsed - INDIA_HIGHLIGHT_DURATION - index * ROUTE_STAGGER) / ROUTE_DRAW_DURATION, 0, 1)
      line.geometry.setDrawRange(0, Math.ceil((ROUTE_SEGMENTS + 1) * activation))
      const pulse = reducedMotion ? 1 : 0.82 + Math.sin(state.clock.elapsedTime * 1.7) * 0.18
      ;(line.material as THREE.LineBasicMaterial).opacity = activation * (0.34 + sceneMotion.routeGlow * 0.4)
      ;(glow.material as THREE.MeshBasicMaterial).opacity = activation * (0.1 + sceneMotion.routeGlow * 0.16) * pulse
      if (destinationMaterials.current[index]) destinationMaterials.current[index]!.opacity = activation
    })
  })

  return <group>
    {routes.map(({ destination, curve, line, glow, index }) => <group key={destination.name}>
      <primitive object={glow} />
      <primitive object={line} />
      <mesh position={pointOnEarth(destination.latitude, destination.longitude, NETWORK_ROUTE_ALTITUDE)} renderOrder={4}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial ref={(material) => { destinationMaterials.current[index] = material }} color={destination.color} transparent opacity={0} toneMapped={false} depthTest={false} />
      </mesh>
      <RouteParticle
        curve={curve}
        color="#e4fbff"
        offset={0}
        reducedMotion={reducedMotion}
        activationDelay={INDIA_HIGHLIGHT_DURATION + index * ROUTE_STAGGER}
      />
    </group>)}
  </group>
}
