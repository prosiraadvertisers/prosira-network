import type { Metadata } from "next"
import { ContactPage } from "@/components/pages/ContactPage"
import { EditorialFrame } from "@/components/pages/EditorialFrame"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata("Contact DoExim", "Contact the DoExim Network team for event, partnership and participation enquiries.", "/contact")

export default function ContactRoute() {
  return <EditorialFrame><ContactPage /></EditorialFrame>
}
