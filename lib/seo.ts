import type { Metadata } from "next"
import { siteUrl } from "@/data/site-content"

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = new URL(path, siteUrl).toString()
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "website", locale: "en_IN", url: canonical, siteName: "DoExim Network", title, description },
    twitter: { card: "summary_large_image", title, description },
  }
}
