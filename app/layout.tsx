import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { event, siteUrl } from "@/data/site-content"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DoExim Network | India to the World",
    template: "%s | DoExim Network",
  },
  description: `Discover the DoExim Network: an India-first global business experience connecting exporters, manufacturers, international buyers and trade professionals. ${event.name}, ${event.dateLabel}, ${event.city}.`,
  applicationName: "DoExim Network",
  keywords: ["global trade exhibition India", "export exhibition India", "international trade network", "B2B trade exhibition", "export business opportunities", "global business networking", "international buyers and exporters"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "DoExim Network",
    title: "DoExim Network | India to the World",
    description: "An India-first global business experience connecting exporters, manufacturers, international buyers and trade professionals.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DoExim Network | India to the World",
    description: "An India-first global business experience connecting exporters, manufacturers, international buyers and trade professionals.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "business",
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#020817",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth">
    <body className="antialiased">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      {children}
      {process.env.NODE_ENV === "production" && <Analytics />}
    </body>
  </html>
}
