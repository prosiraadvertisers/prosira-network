import { ArrowRight, ArrowUpRight, CalendarDays, MapPin } from "lucide-react"
import { contactEmail, event } from "@/data/site-content"
import Link from "next/link";


export function ContactSection() {
  return <section className="contact-section section-pad" id="contact">
    <div className="contact-grid-lines" aria-hidden="true" />
    <div className="section-kicker"><span>05 / THE NEXT CHAPTER</span><span>YOUR WORLD IS WAITING</span></div>
<div className="contact-content">
  <p className="eyebrow" id="media">
    <span className="eyebrow-line" /> LET&apos;S MAKE IT HAPPEN
  </p>

  <h2>
    YOUR GATEWAY<br />
    TO GLOBAL<br />
    <span>OPPORTUNITIES.</span>
  </h2>

  <p className="contact-subtitle">
    The world is closer than you think.
  </p>

  <div className="event-details">
    <div>
      <CalendarDays size={17} />
      <span>
        <small>WHEN</small>
        {event.dateLabel}
      </span>
    </div>

    <div>
      <MapPin size={17} />
      <span>
        <small>WHERE</small>
        {event.venue}, {event.city}
      </span>
    </div>
  </div>

  <div className="contact-actions">
    <Link
      className="button-primary"
      href="/contact"
    >
      Register your interest
      <ArrowRight size={16} />
    </Link>

    <Link
      className="button-outline"
      href="/contact"
    >
      Contact us
      <ArrowUpRight size={16} />
    </Link>
  </div>
</div>    <div className="contact-watermark" aria-hidden="true">D<span>.</span></div>
    <div className="contact-bottom"><span>INDIA, CONNECTED TO THE WORLD.</span><span>19°04&apos; N &nbsp; 72°52&apos; E</span></div>
  </section>
}
