"use client"

import { Canvas } from "@react-three/fiber"
import { Suspense, useEffect, useRef, useState } from "react"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { GlobeControls } from "@/components/globe/GlobeControls"
import { GlobeEnvironment } from "@/components/globe/GlobeEnvironment"
import { GlobeModel } from "@/components/globe/GlobeModel"

export function HeroGlobe({ compact = false }: { compact?: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(!compact)
  const [isGlobeReady, setIsGlobeReady] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const element = stage.current
    if (!element) return
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { rootMargin: "160px" })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const frameLoop = reducedMotion ? "demand" : isVisible ? "always" : "never"
  const accessibleLabel = compact
    ? "Interactive 3D globe showing illustrative trade connections from India to global markets. Focus or hover a marker to explore a country."
    : "Interactive 3D globe illustrating potential global trade routes from India. Focus or hover a marker to explore a country; drag to rotate."

  return (
    <div ref={stage} className={`globe-stage${compact ? " network-globe" : ""}`} role="group" aria-label={accessibleLabel}>
      <Canvas
        onCreated={() => setIsGlobeReady(true)}
        frameloop={frameLoop}
        dpr={compact ? [1, 1.15] : [1, 1.35]}
        gl={{ antialias: true, alpha: true }}
        fallback={<div className="globe-fallback">An interactive globe needs WebGL support in this browser.</div>}
        camera={{ position: [0, 0, 6.6], fov: 38, near: 0.1, far: 100 }}
        performance={{ min: 0.5 }}
      >
        {isGlobeReady && (
          <>
            <Suspense fallback={null}>
              <GlobeEnvironment reducedMotion={reducedMotion} compact={compact} />
              <GlobeModel reducedMotion={reducedMotion} />
            </Suspense>
            <GlobeControls compact={compact} />
          </>
        )}
      </Canvas>
      {!compact && <div className="globe-caption" aria-hidden="true"><span className="globe-caption-dot" /> ROTATE TO EXPLORE <span>·</span> ILLUSTRATIVE TRADE CONNECTIONS</div>}
    </div>
  )
}
