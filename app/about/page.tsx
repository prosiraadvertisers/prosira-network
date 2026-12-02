import { EditorialFrame } from "@/components/pages/EditorialFrame"
import { AboutIndex, aboutIndexMetadata } from "@/components/pages/AboutPages"

export const metadata = aboutIndexMetadata

export default function AboutRoute() {
  return <EditorialFrame><AboutIndex /></EditorialFrame>
}
