import { Button } from "@/components/mobile"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">Ready to Get Started?</h2>
          <p className="text-lg opacity-90 text-balance">
            Book your repair appointment or start building your custom PC today. Fast, reliable, professional service.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
         <Link href = {"/repair"}>
         <Button size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary gap-2">
            Book Repair
            <ArrowRight className="w-4 h-4" />
          </Button>
         </Link>
          <Link href = {"/products"}>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-blue-500  hover:bg-green-500 bg-blue-500"
          >
            Shop Components
          </Button>
          </Link>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <p className="text-sm text-center text-balance opacity-75">📞 Call us: (+91) 9876543210 | 📧 Email: info@sunnycomputersqadian.com</p>
        </div>
      </div>
    </section>
  )
}
