import { ArrowUpRight } from "lucide-react"
import { tradeCountries } from "@/data/countries"

export function GlobalNetwork() {
  return <section className="network-section section-pad" id="network">
    <div className="section-kicker"><span>04 / THE WORLD, IN REACH</span><span>CONNECTED BY DOEXIM</span></div>
    <div className="network-layout">
      <div className="network-copy"><p className="eyebrow"><span className="eyebrow-line" /> WHERE THE WORLD MEETS</p><p className="network-scroll-message">CONNECTING INDIA TO GLOBAL MARKETS.</p><h2>LOCAL ROOTS.<br /><span>GLOBAL REACH.</span></h2><p className="body-muted">One room. A world of possibility. Build the right relationships with the people moving international trade forward.</p><a className="button-text" href="#contact">Meet your next market <ArrowUpRight size={16} /></a><div className="network-status"><i /> EXHIBITION <span>·</span> MUMBAI, INDIA</div></div>
      <div className="network-visual network-markets" aria-label="Illustrative destinations connected to India by the animated globe">
        <span className="market-origin">INDIA <i /></span>
        <div className="market-destinations">{tradeCountries.filter((country) => country.name !== "India").map((country) => <span className="market-destination" key={country.name}>{country.name}</span>)}</div>
        <div className="network-visual-caption"><span><i /> ILLUSTRATIVE MARKET CONTEXT</span><span>MUMBAI · 15—17 DECEMBER 2027</span></div>
      </div>
    </div>
    <div className="network-principles" aria-label="DoExim network principles"><span><strong>India-first</strong><small>A clear point of origin</small></span><span><strong>Cross-industry</strong><small>Different roles, shared conversations</small></span><span><strong>Opportunity-led</strong><small>Connections without guarantees</small></span></div>
    <p className="network-illustration-note">Routes and destinations are illustrative; markers do not imply confirmed DoExim participants, chapters or offices.</p>
  </section>
}
