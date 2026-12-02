import type { Metadata } from "next"
import { EditorialFrame } from "@/components/pages/EditorialFrame"
import { ExperiencePage } from "@/components/pages/ExperiencePage"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("The DoExim Experience", "Discover a connected business ecosystem for exporters, manufacturers, international buyers and industry leaders.", "/experience")

export default function ExperienceRoute() {
  return <EditorialFrame><ExperiencePage /></EditorialFrame>
}
