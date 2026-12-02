"use client"

import { useFrame } from "@react-three/fiber"
import type { RefObject } from "react"
import * as THREE from "three"
import { sceneMotion } from "./scene-motion"

export function ScrollCameraController({ planet, reducedMotion }: { planet: RefObject<THREE.Group | null>; reducedMotion: boolean }) {
  useFrame((state, delta) => {
    const camera = state.camera as THREE.PerspectiveCamera
    const aspect = state.size.width / Math.max(state.size.height, 1)
    const responsiveZoom = sceneMotion.zoom * (aspect >= 1.05 ? 1.14 : Math.min(2.1, 1 / Math.max(aspect, 0.48)))
    camera.position.z = THREE.MathUtils.damp(camera.position.z, responsiveZoom, 2, delta)
    camera.lookAt(0, 0, 0)
    if (planet.current) {
      planet.current.scale.setScalar(sceneMotion.scale)
      planet.current.rotation.x = THREE.MathUtils.damp(planet.current.rotation.x, sceneMotion.rotationX, 2, delta)
      planet.current.rotation.y = sceneMotion.rotationY + (reducedMotion ? 0 : state.clock.elapsedTime * 0.018)
    }
  })

  return null
}
