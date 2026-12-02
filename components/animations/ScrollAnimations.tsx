"use client"

import { useEffect } from "react"
import { useReducedMotion } from "@/hooks/useReducedMotion"

export function ScrollAnimations() {
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    if (reducedMotion) return
    let cleanup: (() => void) | undefined
    let cancelled = false
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        gsap.fromTo(".persistent-earth", { scale: 1, xPercent: 0, opacity: 1 }, {
          scale: 0.76, xPercent: 15, opacity: 0.52, ease: "none",
          scrollTrigger: { trigger: "#about", start: "top bottom", end: "top top", scrub: 1 },
        })
        gsap.utils.toArray<HTMLElement>(".about-section, .zones-section, .journey-section, .network-section, .contact-section, .faq-section").forEach((section) => {
          const targets = section.querySelectorAll(".section-kicker, .about-heading, .about-story, .zones-heading, .journey-heading, .network-copy, .contact-content, .faq-layout, .capability, .zone-card, .journey-day")
          if (!targets.length) return
          gsap.fromTo(targets,
            { y: 24, opacity: 0.4 },
            { y: 0, opacity: 1, stagger: 0.07, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none reverse" } },
          )
        })
      })
      cleanup = () => context.revert()
    }).catch(() => undefined)
    return () => { cancelled = true; cleanup?.() }
  }, [reducedMotion])
  return null
}
