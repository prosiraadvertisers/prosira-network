"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Boxes, Cpu, Factory, Lightbulb, Truck, Workflow, type LucideIcon } from "lucide-react"

const icons: Record<string, LucideIcon> = {
  export: Boxes,
  manufacturing: Factory,
  technology: Cpu,
  services: Workflow,
  innovation: Lightbulb,
  logistics: Truck,
}

interface ZoneObjectProps {
  iconName: string
  accent: string
  index: number
}

export function ZoneObject({ iconName, accent, index }: ZoneObjectProps) {
  const reducedMotion = useReducedMotion()
  const Icon = icons[iconName] ?? Boxes

  return (
    <motion.span
      className="zone-orb"
      style={{ "--zone-accent": accent, transformStyle: "preserve-3d" } as React.CSSProperties}
      aria-hidden="true"
      initial={false}
      whileInView={reducedMotion ? undefined : { y: [0, -5, 0], rotateX: [0, 8, 0], rotateY: [0, 12, 0] }}
      viewport={{ once: false, amount: 0.25 }}
      whileHover={reducedMotion ? undefined : { scale: 1.12, z: 12 }}
      transition={{ duration: 5.4 + index * 0.38, ease: "easeInOut", repeat: Infinity, delay: index * 0.16 }}
    >
      <Icon size={31} strokeWidth={1.05} />
      <span className="zone-object-ring" />
    </motion.span>
  )
}
