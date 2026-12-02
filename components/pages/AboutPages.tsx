import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { aboutNavigation } from "@/data/navigation"
import type { AboutPageContent } from "@/data/about"
import { pageMetadata } from "@/lib/seo"
import { BreadcrumbStructuredData } from "@/components/seo/BreadcrumbStructuredData"
import { siteUrl } from "@/data/site-content"

export function AboutIndex() {
  return <div className="editorial-wrap">
    <BreadcrumbStructuredData items={[{ name: "Home", url: `${siteUrl}/` }, { name: "About Us", url: `${siteUrl}/about` }]} />
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About Us</span></nav>
    <header className="editorial-hero">
      <p className="eyebrow"><span className="eyebrow-line" /> A NETWORK BUILT AROUND POSSIBILITY</p>
      <h1>Business moves<br /><span>when people connect.</span></h1>
      <p className="editorial-lead">DoExim brings exporters, manufacturers, international buyers and business leaders together to discover products, start conversations and explore global trade.</p>
    </header>
    <section className="about-directory" aria-label="Explore DoExim">
      {aboutNavigation.flat().map((item, index) => <Link className="directory-card" href={item.href} key={item.href}>
        <span className="directory-index">{String(index + 1).padStart(2, "0")}</span><span>{item.label}</span><ArrowUpRight size={16} aria-hidden="true" />
      </Link>)}
    </section>
    <aside className="editorial-note"><span className="eyebrow-line" /><p>DoExim publishes confirmed organisational details and event information as they are approved. No unverified member, chapter or performance figures are used on this site.</p></aside>
  </div>
}

export function AboutDetail({ page }: { page: AboutPageContent }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.doeximexpo.com/" },
      { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.doeximexpo.com/about" },
      { "@type": "ListItem", position: 3, name: page.title, item: `https://www.doeximexpo.com/about/${page.slug}` },
    ],
  }
  return <div className="editorial-wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/about">About Us</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
    <header className="editorial-hero editorial-hero-compact">
      <p className="eyebrow"><span className="eyebrow-line" /> {page.eyebrow}</p>
      <h1>{page.title}<span className="hero-period">.</span></h1>
      <p className="editorial-lead">{page.intro}</p>
    </header>
    <section className="about-article-grid" aria-label={`${page.title} information`}>
      {page.sections.map((section, index) => <article className="about-article-card" key={section.title}>
        <span className="article-index">0{index + 1} / {page.title.toUpperCase()}</span>
        <h2>{section.title}</h2>
        <p>{section.body}</p>
      </article>)}
    </section>
    <div className="editorial-actions"><Link className="button-text" href="/about"><ArrowLeft size={15} aria-hidden="true" /> Explore About Us</Link><Link className="button-primary" href="/contact">Contact DoExim <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
  </div>
}

export const aboutIndexMetadata = pageMetadata("About Us", "Learn about the DoExim Network, our people, community, events and ways to connect.", "/about")
