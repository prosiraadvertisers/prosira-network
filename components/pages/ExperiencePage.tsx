import Link from "next/link"
import { ArrowDownRight, ArrowRight, ArrowUpRight, Globe2, Handshake, Lightbulb, Network, PackageSearch, Ship, TrendingUp, UsersRound } from "lucide-react"
import { contactEmail, siteUrl } from "@/data/site-content"
import { BreadcrumbStructuredData } from "@/components/seo/BreadcrumbStructuredData"

const benefits = [
  { icon: Globe2, title: "Global business connections", text: "Meet businesses looking beyond their home market and start conversations that can continue after the event." },
  { icon: UsersRound, title: "International buyer access", text: "Create opportunities to introduce your offer to buyers and explore their sourcing needs." },
  { icon: PackageSearch, title: "Product discovery", text: "See products, capabilities and ideas from across participating industries in one place." },
  { icon: Network, title: "Industry networking", text: "Connect with exporters, manufacturers, distributors and trade professionals." },
  { icon: Handshake, title: "Business collaboration", text: "Discuss shared requirements, complementary capabilities and possible ways of working together." },
  { icon: Lightbulb, title: "Export knowledge", text: "Exchange practical perspectives on preparing for international business conversations." },
  { icon: Ship, title: "Market expansion", text: "Explore new markets and possible routes to distribution through direct discussion." },
  { icon: TrendingUp, title: "Business growth opportunities", text: "Discover possibilities that may support your plans; business outcomes are never guaranteed." },
]

const journey = [
  ["01", "Discover", "Explore new markets, products, industries and business opportunities."],
  ["02", "Connect", "Meet exporters, manufacturers, buyers and industry professionals."],
  ["03", "Collaborate", "Build relationships, discuss business requirements and explore partnerships."],
  ["04", "Execute", "Move towards meaningful business discussions, sourcing and trade opportunities."],
  ["05", "Grow Global", "Explore international markets and expand your business network."],
]

const participantGroups = ["Exporters", "Importers", "Manufacturers", "International buyers", "Distributors", "Service providers", "Industry experts", "Business leaders"]
const days = [
  { day: "DAY 1", theme: "START", prompt: "I WANT TO EXPORT.", text: "Find the people, products and perspectives that can help you explore a first step." },
  { day: "DAY 2", theme: "EXECUTE", prompt: "I HAVE AN ORDER.", text: "Discuss requirements, sourcing details and the next practical steps." },
  { day: "DAY 3", theme: "SCALE", prompt: "I WANT TO GO GLOBAL.", text: "Continue conversations and explore possibilities in new markets." },
]
const faqs = [
  ["What is the DoExim Experience?", "A business experience designed to bring exporters, manufacturers, international buyers and trade professionals together to discover products and explore connections."],
  ["Who should participate?", "Businesses and professionals interested in international trade, including exporters, importers, manufacturers, buyers, distributors and service providers."],
  ["How can businesses connect with buyers?", "Participants can introduce their business, share product or sourcing requirements and request a conversation through the event’s networking opportunities. Contact the organiser for current participation details."],
  ["What industries are covered?", "DoExim is positioned as a cross-industry trade experience. Confirmed sector and exhibitor details should be checked with the organiser as the event programme develops."],
  ["How can exhibitors participate?", "Contact the DoExim team at info@doeximexpo.com to request current exhibitor information and availability."],
  ["What networking opportunities are available?", "The experience is designed to create conversations among exporters, buyers, manufacturers, distributors and other business professionals. Specific schedules are subject to the published event programme."],
]

export function ExperiencePage() {
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }

  return <div className="experience-page editorial-wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
    <BreadcrumbStructuredData items={[{ name: "Home", url: `${siteUrl}/` }, { name: "DoExim Experience", url: `${siteUrl}/experience` }]} />
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">DoExim Experience</span></nav>
    <header className="editorial-hero experience-hero">
      <p className="eyebrow"><span className="eyebrow-line" /> A NEW WAY TO MEET THE WORLD</p>
      <h1>MORE THAN AN EXHIBITION.<br /><span>A GLOBAL BUSINESS EXPERIENCE.</span></h1>
      <p className="editorial-lead">Discover a connected business ecosystem where exporters, manufacturers, international buyers and industry leaders meet to build meaningful business relationships and explore global opportunities.</p>
      <Link className="button-primary" href="#experience-journey">Explore the experience <ArrowDownRight size={16} aria-hidden="true" /></Link>
    </header>

    <section className="experience-section" aria-labelledby="advantage-heading">
      <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> WHY DOEXIM</p><h2 id="advantage-heading">The DoExim<br /><span>advantage.</span></h2></div><p className="section-intro">A thoughtful meeting place for businesses ready to explore what comes next.</p></div>
      <div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }, index) => <article className="benefit-card" key={title}><span className="article-index">0{index + 1} / ADVANTAGE</span><Icon size={23} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>)}</div>
      <p className="experience-inline-note">DoExim creates opportunities for conversation; business outcomes depend on the participants and their follow-through.</p>
    </section>

    <section className="experience-section journey-section-new" id="experience-journey" aria-labelledby="experience-journey-heading">
      <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> FROM FIRST LOOK TO NEXT STEP</p><h2 id="experience-journey-heading">A journey that<br /><span>moves business forward.</span></h2></div><p className="section-intro">Every useful connection starts with a conversation. The DoExim journey gives that conversation room to grow.</p></div>
      <ol className="experience-journey">{journey.map(([number, title, text]) => <li key={number}><span className="journey-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowRight size={17} aria-hidden="true" /></li>)}</ol>
    </section>

    <section className="experience-section networking-section-new" aria-labelledby="networking-heading">
      <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> THE PEOPLE IN THE ROOM</p><h2 id="networking-heading">Different roles.<br /><span>Shared opportunity.</span></h2></div><p className="section-intro">The network is designed to bring different parts of the trade journey into one place.</p></div>
      <div className="networking-diagram" aria-label="Business participants connected through the DoExim experience">
        <div className="networking-center"><span>DOEXIM</span><small>BUSINESS CONNECTIONS</small></div>
        <div className="networking-roles">{participantGroups.map((role) => <span key={role}>{role}</span>)}</div>
      </div>
    </section>

    <section className="experience-section three-day-section" aria-labelledby="three-day-heading">
      <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> THREE DAYS, ONE JOURNEY</p><h2 id="three-day-heading">Start. Execute.<br /><span>Scale.</span></h2></div><p className="section-intro">A simple way to think about the moments a business may bring to an international trade gathering.</p></div>
      <div className="three-day-grid">{days.map((item, index) => <article className="three-day-card" key={item.day}><span className="article-index">{item.day} · 0{index + 1}</span><span className="day-theme">{item.theme}</span><h3>{item.prompt}</h3><p>{item.text}</p></article>)}</div>
    </section>

    <section className="opportunity-band"><p className="eyebrow"><span className="eyebrow-line" /> OPEN THE NEXT CONVERSATION</p><h2>Opportunity begins<br />with a connection.</h2><p>Meet relevant businesses, discover products and explore international markets—without assuming what a conversation will become.</p><Link className="button-primary" href={`mailto:${contactEmail}?subject=DoExim%20Experience`}>Ask about participation <ArrowUpRight size={15} aria-hidden="true" /></Link></section>

    <section className="experience-section faq-new" aria-labelledby="experience-faq-heading">
      <div className="section-heading-row"><div><p className="eyebrow"><span className="eyebrow-line" /> GOOD QUESTIONS, CLEAR ANSWERS</p><h2 id="experience-faq-heading">Before you<br /><span>get connected.</span></h2></div><p className="section-intro">For current event schedules and participation options, check directly with the organiser.</p></div>
      <div className="experience-faq-list">{faqs.map(([question, answer], index) => <details className="experience-faq-item" key={question}><summary><span>0{index + 1}</span><strong>{question}</strong><span className="faq-plus" aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
    </section>
  </div>
}
