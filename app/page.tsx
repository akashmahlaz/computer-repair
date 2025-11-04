import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { ProductShowcase } from "@/components/product-showcase"
import { Features } from "@/components/features"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <Hero />
        <Services />
        <ProductShowcase />
        <Features />
        <CTA />
        <Footer />
      </div>
    </main>
  )
}
