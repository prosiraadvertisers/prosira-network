import { ArrowUpRight } from "lucide-react"
import { zones } from "@/data/zones"
import { ZoneObject } from "@/components/zones/ZoneObject"

export function ZonesSection() {
  return <section className="zones-section section-pad" id="zones">
    <div className="section-kicker"><span>02 / SIX WAYS TO CONNECT</span><span>FIND YOUR ZONE <ArrowUpRight size={13} /></span></div>
    <div className="zones-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> YOUR WORLD OF POSSIBILITY</p><h2>ONE ECOSYSTEM.<br /><span>SIX ENTRY POINTS.</span></h2></div><p className="body-muted">Whatever you make, build or bring to the table—there&apos;s a place for it here.</p></div>
    <div className="zones-grid">{zones.map((zone, index) => {
      return <a href="#contact" id={index === 0 ? "exhibitors" : undefined} className="zone-card" key={zone.number} style={{ "--zone-accent": zone.color } as React.CSSProperties} aria-label={`Explore ${zone.title} at ${zone.number} / Zone`}>
        <span className="zone-number">{zone.number} / ZONE</span><ZoneObject iconName={zone.iconName} accent={zone.color} index={index} /><span className="zone-tag">{zone.tag}</span><h3>{zone.title}</h3><p>{zone.description}</p><span className="zone-link">Explore zone <ArrowUpRight size={15} /></span>
      </a>
    })}</div>
  </section>
}
