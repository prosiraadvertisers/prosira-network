"use client"

import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react"
export function HeroSection() {
  return <section className="hero" id="home">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-topline"><span><i /> INDIA&apos;S GLOBAL TRADE NETWORK</span><span>20°35&apos; N &nbsp; 78°58&apos; E</span></div>
    <div className="hero-copy">
      <p className="eyebrow"><span className="eyebrow-line" /> THE FUTURE OF GLOBAL TRADE</p>
      <h1>EXPORTING<br /><span>INDIA</span> TO THE<br />WORLD<span className="hero-period">.</span></h1>
      <div className="hero-bottom-copy">
        <p>A global B2B trade ecosystem for growth, collaboration &amp; opportunity.</p>
        <div className="hero-actions"><a className="button-primary" href="#about">Explore DoExim <MoveUpRight size={16} /></a><a className="button-text" href="#network">Discover our network <ArrowRight size={16} /></a></div>
      </div>
    </div>
    <div className="hero-vision"><span className="vision-label">OUR NORTH STAR</span><span className="vision-number">20<span>30</span></span><span className="vision-caption">A VISION FOR A<br />MORE CONNECTED WORLD</span></div>
    <a className="scroll-indicator" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
    <div className="hero-index">01 <span>—</span> 06</div>
  </section>
}
