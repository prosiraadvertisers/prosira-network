import { event, siteUrl } from "@/data/site-content"

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DoExim Network",
  url: siteUrl,
  description: "An India-first business network and trade experience connecting exporters, manufacturers, international buyers, and trade professionals.",
}

const exhibition = {
  "@context": "https://schema.org",
  "@type": "BusinessEvent",
  name: event.name,
  description: "A B2B trade, export, business networking, and exhibition event in Mumbai.",
  startDate: event.startDate,
  endDate: event.endDate,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  url: siteUrl,
  location: {
    "@type": "Place",
    name: event.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: event.city,
      addressRegion: event.region,
      addressCountry: event.country,
    },
  },
  organizer: { "@type": "Organization", name: organization.name, url: organization.url },
}

function StructuredScript({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
}

export function StructuredData() {
  return <><StructuredScript data={organization} /><StructuredScript data={exhibition} /></>
}
