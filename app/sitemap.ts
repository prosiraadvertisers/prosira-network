import type { MetadataRoute } from "next"
import { aboutPages } from "@/data/about"
import { siteUrl } from "@/data/site-content"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-30")
  const paths = ["/", "/experience", "/global-community", "/about", ...aboutPages.map(({ slug }) => `/about/${slug}`), "/contact"]
  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/experience" || path === "/global-community" ? 0.85 : 0.65,
  }))
}
