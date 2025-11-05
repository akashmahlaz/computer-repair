import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { ProductShowcase } from "@/components/product-showcase"
import { Features } from "@/components/features"
import { CTA } from "@/components/cta"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Services />
      <ProductShowcase />
      <Features />
      <CTA />
    </main>
  )
}
