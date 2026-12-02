import { days } from "@/data/agenda"
import { event, siteUrl } from "@/data/site-content"
import { statistics, statisticsDisclaimer } from "@/data/statistics"
import { zones } from "@/data/zones"
import { aboutPages } from "@/data/about"

export function GET() {
  const journey = days.map((day) => `${day.title}: ${day.steps.join(", ")}.`).join("\n")
  const zoneNames = zones.map(({ title }) => title).join("; ")
  const targets = statistics.map(({ value, label }) => `${value} ${label}`).join("; ")
  const aboutRoutes = aboutPages.map(({ title, slug }) => `- ${title}: ${siteUrl}/about/${slug}`).join("\n")
  const content = `# DoExim Network

> DoExim Network is an India-first global business experience intended to connect exporters, manufacturers, international buyers, and trade professionals.

## Event
- Event: ${event.name}
- Dates: ${event.dateLabel}
- Venue: ${event.venue}, ${event.city}, ${event.countryName}
- Website: ${siteUrl}

## Primary pages
- Home: ${siteUrl}/
- The DoExim Experience: ${siteUrl}/experience
- Our Global Community: ${siteUrl}/global-community
- About Us: ${siteUrl}/about
- Contact: ${siteUrl}/contact

## About DoExim
${aboutRoutes}

## Business zones
${zoneNames}.

## Visitor journey
${journey}

## Event planning targets
${targets}. ${statisticsDisclaimer} These are organizer-provided event targets, not verified DoExim network statistics or guaranteed outcomes.

## Global community
India is the illustrative network origin at latitude 20.5937, longitude 78.9629. Destination routes and country listings are illustrative and do not imply local DoExim offices, chapters, participants, or market outcomes.
`
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } })
}
