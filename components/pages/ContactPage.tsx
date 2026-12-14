import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, CalendarDays } from "lucide-react"
import { contactEmail, contactPhone, event, siteUrl } from "@/data/site-content"
import { BreadcrumbStructuredData } from "@/components/seo/BreadcrumbStructuredData"

export function ContactPage() {
  return <div className="editorial-wrap">
    <BreadcrumbStructuredData items={[{ name: "Home", url: `${siteUrl}/` }, { name: "Contact", url: `${siteUrl}/contact` }]} />
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
    <header className="editorial-hero editorial-hero-compact">
      <p className="eyebrow"><span className="eyebrow-line" /> START A CONVERSATION</p>
      <h1>Let&apos;s connect<span className="hero-period">.</span></h1>
      <p className="editorial-lead">Have a question about the DoExim Network or the upcoming event? Reach the organising team directly.</p>
    </header>
    <section className="contact-card-grid" aria-label="DoExim contact information">

<article className="contact-info-card">
  <Mail aria-hidden="true" />
  <span className="article-index">GENERAL ENQUIRIES</span>
  <h2>Contact DoExim</h2>

  <a href={`mailto:${contactEmail}`}>
    {contactEmail}
  </a>

  <a href={`tel:${contactPhone}`}>
    {contactPhone}
  </a>
</article>
      <article className="contact-info-card"><MapPin aria-hidden="true" /><span className="article-index">EVENT LOCATION</span><h2>{event.venue}</h2><p>{event.city}, {event.region}, {event.countryName}</p></article>
      <article className="contact-info-card"><CalendarDays aria-hidden="true" /><span className="article-index">UPCOMING EVENT</span><h2>{event.name}</h2><p>{event.dateLabel}</p></article>
    </section>
  </div>
}
