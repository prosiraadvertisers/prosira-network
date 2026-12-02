"use client"

import dynamic from "next/dynamic"
import { EarthFallback } from "./EarthFallback"

const EarthScene = dynamic(() => import("./EarthScene"), {
  ssr: false,
  loading: () => <div className="persistent-earth" role="group" aria-label="India-centered global network preview">
    <EarthFallback label="Lightweight Earth preview centered on India while the interactive globe loads." />
  </div>,
})

export function GlobeBackground() {
  return <EarthScene />
}
