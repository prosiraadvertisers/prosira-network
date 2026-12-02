"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { aboutNavigation, primaryNavigation } from "@/data/navigation"

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const aboutButton = useRef<HTMLButtonElement>(null)
  const menuToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!mobileOpen && !aboutOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMobileOpen(false)
      setAboutOpen(false)
      if (window.matchMedia("(max-width: 900px)").matches) menuToggle.current?.focus()
      else aboutButton.current?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [mobileOpen, aboutOpen])

  const closeMenus = () => {
    setMobileOpen(false)
    setAboutOpen(false)
  }

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="DoExim Network home" onClick={closeMenus}>
        <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
        <span className="brand-name">doexim<span>network</span></span>
      </Link>
      <nav id="main-nav" className={`nav-links ${mobileOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        {primaryNavigation.map((item) => <Link key={item.href} href={item.href} onClick={closeMenus}>{item.label}</Link>)}
        <div className={`nav-about ${aboutOpen ? "is-open" : ""}`}>
          <button ref={aboutButton} className="nav-about-trigger" type="button" aria-expanded={aboutOpen} aria-controls="about-mega-menu" onClick={() => setAboutOpen(!aboutOpen)}>
            About Us <ChevronDown size={14} aria-hidden="true" />
          </button>
          <div id="about-mega-menu" className="about-mega-menu" hidden={!aboutOpen}>
            {aboutNavigation.map((column, index) => (
              <div className="mega-column" key={column[0].href} aria-label={`About Us links, group ${index + 1}`}>
                {column.map((item) => <Link key={item.href} href={item.href} onClick={closeMenus}>{item.label}<ArrowUpRight size={13} aria-hidden="true" /></Link>)}
              </div>
            ))}
          </div>
        </div>
        <div className="mobile-about-groups" aria-label="About Us sections">
          {["Who We Are", "Ideas & Events", "Join the Network"].map((label, index) => <details className="mobile-about-group" key={label}>
            <summary>{label}<ChevronDown size={15} aria-hidden="true" /></summary>
            {aboutNavigation[index].map((item) => <Link key={item.href} href={item.href} onClick={closeMenus}>{item.label}</Link>)}
          </details>)}
        </div>
        <Link className="nav-mobile-cta" href="/contact" onClick={closeMenus}>Get connected <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </nav>
      <Link className="header-cta" href="/contact">Get connected <ArrowUpRight size={15} aria-hidden="true" /></Link>
      <button ref={menuToggle} className="menu-toggle" type="button" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="main-nav" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
    </header>
  )
}
