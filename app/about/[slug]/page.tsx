import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { aboutPageBySlug, aboutPages } from "@/data/about"
import { AboutDetail } from "@/components/pages/AboutPages"
import { EditorialFrame } from "@/components/pages/EditorialFrame"
import { pageMetadata } from "@/lib/seo"

type AboutRouteProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return aboutPages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: AboutRouteProps): Promise<Metadata> {
  const { slug } = await params
  const page = aboutPageBySlug[slug]
  return page ? pageMetadata(page.title, page.description, `/about/${page.slug}`) : {}
}

export default async function AboutDetailRoute({ params }: AboutRouteProps) {
  const { slug } = await params
  const page = aboutPageBySlug[slug]
  if (!page) notFound()
  return <EditorialFrame><AboutDetail page={page} /></EditorialFrame>
}
