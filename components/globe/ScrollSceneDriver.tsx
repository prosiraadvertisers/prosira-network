"use client"

import { useEffect } from "react"
import { INDIA_CENTERED_ROTATION_Y, sceneMotion } from "./scene-motion"

const chapters = [
  { id: "home", zoom: 6.35, scale: 1, indiaGlow: 0.48, routeGlow: 0.72, zonesReveal: 0, journeyProgress: 0, rotationX: 0.035, rotationY: INDIA_CENTERED_ROTATION_Y },
  { id: "about", zoom: 5.95, scale: 1.04, indiaGlow: 0.55, routeGlow: 0.82, zonesReveal: 0, journeyProgress: 0, rotationX: 0.025, rotationY: INDIA_CENTERED_ROTATION_Y + 0.1016 },
  { id: "zones", zoom: 6.15, scale: 1.03, indiaGlow: 0.72, routeGlow: 0.9, zonesReveal: 1, journeyProgress: 0, rotationX: -0.025, rotationY: INDIA_CENTERED_ROTATION_Y + 0.3416 },
  { id: "journey", zoom: 5.8, scale: 1.06, indiaGlow: 0.92, routeGlow: 1, zonesReveal: 0.1, journeyProgress: 1, rotationX: -0.04, rotationY: INDIA_CENTERED_ROTATION_Y + 0.6016 },
  { id: "network", zoom: 6.25, scale: 1.05, indiaGlow: 0.8, routeGlow: 1, zonesReveal: 0, journeyProgress: 0, rotationX: 0.02, rotationY: INDIA_CENTERED_ROTATION_Y + 0.8616 },
  { id: "contact", zoom: 7.1, scale: 0.94, indiaGlow: 0.5, routeGlow: 0.82, zonesReveal: 0, journeyProgress: 0, rotationX: 0.03, rotationY: INDIA_CENTERED_ROTATION_Y + 1.1416 },
  { id: "faq", zoom: 7.25, scale: 0.9, indiaGlow: 0.35, routeGlow: 0.7, zonesReveal: 0, journeyProgress: 0, rotationX: 0.03, rotationY: INDIA_CENTERED_ROTATION_Y + 1.4416 },
]

export function ScrollSceneDriver({ reducedMotion }: { reducedMotion: boolean }) {
  useEffect(() => {
    if (reducedMotion) return
    let cancelled = false
    let revert: (() => void) | undefined

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        })

        chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id)
          if (!section) return
          const start = Math.min(98, (section.getBoundingClientRect().top + window.scrollY) / maxScroll * 100)
          const next = chapters[index + 1] ? document.getElementById(chapters[index + 1].id) : null
          const end = next ? Math.min(100, (next.getBoundingClientRect().top + window.scrollY) / maxScroll * 100) : 100
          const { id: _sectionId, ...motion } = chapter
          timeline.to(sceneMotion, { ...motion, duration: Math.max(0.1, end - start), ease: "none" }, start)
        })

        ScrollTrigger.refresh()
      })
      revert = () => context.revert()
    }).catch(() => undefined)

    return () => {
      cancelled = true
      revert?.()
    }
  }, [reducedMotion])

  return null
}
