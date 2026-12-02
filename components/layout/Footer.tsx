import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { contactEmail } from "@/data/site-content"

const footerLinks = [
  { label: "DoExim Experience", href: "/experience" },
  { label: "Global Community", href: "/global-community" },
  { label: "About DoExim", href: "/about" },
  { label: "Our Events", href: "/about/events" },
  { label: "Contact", href: "/contact" },
]

export function Footer() {
  return <footer className="site-footer"><div className="footer-main"><Link className="brand footer-brand" href="/" aria-label="DoExim Network home"><span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span><span className="brand-name">doexim<span>network</span></span></Link><p>Bringing the world of trade<br />a little closer together.</p><a href={`mailto:${contactEmail}`} className="footer-email">{contactEmail} <ArrowUpRight size={14} aria-hidden="true" /></a></div><div className="footer-links"><span className="footer-label">EXPLORE</span>{footerLinks.map((link) => <Link key={link.label} href={link.href}>{link.label}<ArrowUpRight size={12} aria-hidden="true" /></Link>)}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} DOEXIM NETWORK. ALL RIGHTS RESERVED.</span><span>MADE FOR A WORLD WITHOUT BORDERS.</span><Link href="/">BACK TO HOME <span aria-hidden="true">↑</span></Link></div></footer>
}
