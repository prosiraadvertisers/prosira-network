import { GlobeBackground } from "@/components/globe/GlobeBackground"
import { Footer } from "@/components/layout/Footer"
import { Header } from "@/components/layout/Header"
import { ScrollAnimations } from "@/components/animations/ScrollAnimations"
import { StructuredData } from "@/components/seo/StructuredData"
import { HeroSection } from "@/components/hero/HeroSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { EventJourney } from "@/components/sections/EventJourney"
import { FAQSection } from "@/components/sections/FAQSection"
import { GlobalNetwork } from "@/components/sections/GlobalNetwork"
import { ZonesSection } from "@/components/sections/ZonesSection"

export default function Page() {
  return <>
    <GlobeBackground />
    <Header />
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <AboutSection />
      <ZonesSection />
      <EventJourney />
      <GlobalNetwork />
      <ContactSection />
      <FAQSection />
      <StructuredData />
    </main>
    <Footer />
    <ScrollAnimations />
  </>
}
