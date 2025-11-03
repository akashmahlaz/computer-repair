import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/hero"
import { DynamicShowcase } from "@/components/dynamic-showcase"
import { ProductShowcase } from "@/components/product-showcase"
import { Services } from "@/components/services"
import { Features } from "@/components/features"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <DynamicShowcase />
      <Services />
      <ProductShowcase />
      <Features />
      <CTA />
      <Footer />
    </main>
  )
}
