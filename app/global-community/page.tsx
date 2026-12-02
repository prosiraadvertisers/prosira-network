import type { Metadata } from "next"
import Link from "next/link"
import { GlobalCommunityExplorer } from "@/components/community/GlobalCommunityExplorer"
import { EditorialFrame } from "@/components/pages/EditorialFrame"
import { pageMetadata } from "@/lib/seo"
import { BreadcrumbStructuredData } from "@/components/seo/BreadcrumbStructuredData"
import { siteUrl } from "@/data/site-content"

export const metadata: Metadata = pageMetadata("Our Global Community", "Explore illustrative international market connections that begin in India with the DoExim Network.", "/global-community")

export default function GlobalCommunityRoute() {
  return <EditorialFrame><div className="editorial-wrap community-page">
      <BreadcrumbStructuredData items={[{ name: "Home", url: `${siteUrl}/` }, { name: "Our Global Community", url: `${siteUrl}/global-community` }]} />
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Our Global Community</span></nav>
      <header className="editorial-hero community-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> INDIA FIRST · OPEN TO THE WORLD</p>
        <h1>LOCAL CONNECTIONS.<br /><span>GLOBAL OPPORTUNITIES.</span></h1>
        <p className="editorial-lead">Discover a world of business possibilities through the DoExim global trade network.</p>
      </header>
      <GlobalCommunityExplorer />
      <section className="community-opportunities" aria-labelledby="community-opportunities-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> WHAT CONNECTION CAN OPEN</p><h2 id="community-opportunities-heading">A conversation can<br /><span>lead somewhere new.</span></h2>
        <div className="opportunity-tags"><span>International buyer connections</span><span>Export market discovery</span><span>Product sourcing</span><span>Business collaboration</span><span>Distribution conversations</span><span>Global partnerships</span></div>
        <p className="experience-inline-note">These are potential networking themes, not confirmed outcomes or representations of current DoExim activity in each market.</p>
      </section>
    </div></EditorialFrame>
}
