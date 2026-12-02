"use client"

import { Canvas } from "@react-three/fiber"
import { Suspense, useEffect, useState } from "react"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { INDIA_CENTERED_ROTATION_Y, sceneMotion } from "./scene-motion"
import { ImmersiveEarth } from "./ImmersiveEarth"
import { ScrollSceneDriver } from "./ScrollSceneDriver"
import { WebGLErrorBoundary } from "./WebGLErrorBoundary"
import { INDIA_ORIGIN } from "@/data/countries"
import { NETWORK_ROUTE_ALTITUDE, pointOnEarth } from "./globe-geometry"
import { IndiaOrigin } from "./IndiaOrigin"
import { EarthFallback } from "./EarthFallback"

function GlobeLoadingPreview() {
  const indiaPosition = pointOnEarth(INDIA_ORIGIN.latitude, INDIA_ORIGIN.longitude, NETWORK_ROUTE_ALTITUDE)
  return <group rotation={[sceneMotion.rotationX, INDIA_CENTERED_ROTATION_Y, 0]}>
    <mesh><sphereGeometry args={[2, 32, 24]} /><meshBasicMaterial color="#0756D8" transparent opacity={0.34} /></mesh>
    <mesh scale={1.012}><sphereGeometry args={[2, 24, 16]} /><meshBasicMaterial color="#38DFFF" wireframe transparent opacity={0.18} /></mesh>
    <mesh position={indiaPosition}><sphereGeometry args={[0.07, 12, 12]} /><meshBasicMaterial color="#A8EEFF" toneMapped={false} /></mesh>
    <IndiaOrigin />
  </group>
}

function Scene({ reducedMotion, lowPower }: { reducedMotion: boolean; lowPower: boolean }) {
  return <Suspense fallback={<GlobeLoadingPreview />}>
    <ImmersiveEarth reducedMotion={reducedMotion} lowPower={lowPower} />
  </Suspense>
}

export default function EarthScene() {
  const reducedMotion = useReducedMotion()
  const [lowPower, setLowPower] = useState(false)
  const [documentVisible, setDocumentVisible] = useState(true)
  const [webGLAvailable, setWebGLAvailable] = useState(false)

  useEffect(() => {
    const testCanvas = document.createElement("canvas")
    const context = testCanvas.getContext("webgl2") ?? testCanvas.getContext("webgl")
    const rendererInfo = context?.getExtension("WEBGL_debug_renderer_info") as { UNMASKED_RENDERER_WEBGL: number } | null
    const rendererName = context && rendererInfo ? String(context.getParameter(rendererInfo.UNMASKED_RENDERER_WEBGL)) : ""
    const softwareRenderer = /llvmpipe|swiftshader|software rasterizer/i.test(rendererName)
    setWebGLAvailable(Boolean(context) && !softwareRenderer)
    context?.getExtension("WEBGL_lose_context")?.loseContext()

    const smallScreen = window.matchMedia("(max-width: 700px)").matches
    const lowMemory = "deviceMemory" in navigator && (navigator as Navigator & { deviceMemory?: number }).deviceMemory! <= 4
    setLowPower(smallScreen || lowMemory)
    setDocumentVisible(!document.hidden)
    const onVisibilityChange = () => setDocumentVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVisibilityChange)

    let startX = 0
    let startY = 0
    let dragging = false
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("a, button, input, summary, [role=button]")) return
      startX = event.clientX
      startY = event.clientY
      dragging = true
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return
      const deltaX = event.clientX - startX
      const deltaY = event.clientY - startY
      startX = event.clientX
      startY = event.clientY
      if (Math.abs(deltaX) > Math.abs(deltaY)) sceneMotion.rotationY += deltaX * 0.006
    }
    const stopDragging = () => { dragging = false }
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerup", stopDragging)
    window.addEventListener("pointercancel", stopDragging)
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", stopDragging)
      window.removeEventListener("pointercancel", stopDragging)
    }
  }, [])

  return <div
    className="persistent-earth"
    role="group"
    aria-label={webGLAvailable ? "Interactive Earth background. Use the left and right arrow keys to rotate; scroll to explore the trade network." : "Decorative Earth illustration. This browser does not support the interactive 3D view."}
    tabIndex={0}
    onKeyDown={(event) => {
      if (webGLAvailable && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        sceneMotion.rotationY += event.key === "ArrowLeft" ? -0.12 : 0.12
        event.preventDefault()
      }
      if (webGLAvailable && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        sceneMotion.rotationX += event.key === "ArrowUp" ? -0.08 : 0.08
        event.preventDefault()
      }
    }}
  >
    {webGLAvailable ? <WebGLErrorBoundary onError={() => setWebGLAvailable(false)} fallback={<EarthFallback label="Illustrative Earth view centered on India; interactive 3D could not be started in this browser." />}>
      <Canvas
        dpr={lowPower ? [0.7, 1] : [1, 1.35]}
        frameloop={documentVisible ? "always" : "never"}
        gl={{ alpha: true, antialias: !lowPower }}
        camera={{ position: [0, 0, 6.45], fov: 38, near: 0.1, far: 80 }}
        performance={{ min: 0.55 }}
      >
        <Scene reducedMotion={reducedMotion} lowPower={lowPower} />
      </Canvas>
    </WebGLErrorBoundary> : <EarthFallback label="Illustrative Earth view centered on India; interactive 3D is unavailable in this browser." />}
    <ScrollSceneDriver reducedMotion={reducedMotion} />
    {!reducedMotion && webGLAvailable && <span className="earth-interaction-hint">DRAG TO ROTATE <span>·</span> SCROLL TO EXPLORE</span>}
  </div>
}
