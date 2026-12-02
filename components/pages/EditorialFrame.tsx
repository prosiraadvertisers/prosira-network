import type { ReactNode } from "react"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { StructuredData } from "@/components/seo/StructuredData"

export function EditorialFrame({ children }: { children: ReactNode }) {
  return <>
    <Header />
    <StructuredData />
    <main id="main-content" className="editorial-main" tabIndex={-1}>{children}</main>
    <Footer />
  </>
}
