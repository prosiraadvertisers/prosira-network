import { ArrowUpRight, Globe2, Layers3, Network, PackageSearch } from "lucide-react"

const capabilities = [
  { icon: Network, title: "Global connections", text: "Meet the people and businesses ready to grow beyond borders." },
  { icon: PackageSearch, title: "Export opportunities", text: "Put your products in front of new markets and new demand." },
  { icon: Layers3, title: "Industry collaboration", text: "Build lasting relationships across the trade ecosystem." },
]

export function AboutSection() {
  return <section className="about-section section-pad" id="about">
    <div className="section-kicker"><span>01 / ABOUT THE NETWORK</span><span>BUILT FOR WHAT&apos;S NEXT</span></div>
    <div className="about-layout">
      <div className="about-heading"><p className="eyebrow"><span className="eyebrow-line" /> ONE NETWORK. MANY POSSIBILITIES.</p><h2>CONNECTING.<br /><span>COLLABORATING.</span><br />GROWING GLOBAL.</h2></div>
      <div className="about-story"><p className="about-lead">One network. Infinite opportunities.</p><p className="body-muted">Good business doesn&apos;t stop at a border. Neither should opportunity.</p><p className="body-muted">DoExim Network brings exporters, buyers, manufacturers, industry leaders and innovators together through one integrated global trade ecosystem.</p><a className="button-text" href="#zones">Find your place in the network <ArrowUpRight size={16} /></a></div>
    </div>
    <div className="about-orbit">
      <div className="orbit-track orbit-track-one" /><div className="orbit-track orbit-track-two" />
      <div className="orbit-earth"><Globe2 strokeWidth={0.9} /><span>DOEXIM<br />NETWORK</span></div>
      <span className="orbit-node node-one">EXPORTERS</span><span className="orbit-node node-two">BUYERS</span><span className="orbit-node node-three">MAKERS</span><span className="orbit-node node-four">MARKETS</span>
      <span className="orbit-connector connector-one" /><span className="orbit-connector connector-two" /><span className="orbit-connector connector-three" /><span className="orbit-connector connector-four" />
    </div>
    <div className="capabilities-grid">{capabilities.map(({ icon: Icon, title, text }, index) => <article className="capability" key={title}><span className="capability-index">0{index + 1}</span><Icon size={20} strokeWidth={1.3} /><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
}
