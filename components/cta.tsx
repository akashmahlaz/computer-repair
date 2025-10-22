import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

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
          <Button size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary gap-2">
            Book Repair
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
          >
            Shop Components
          </Button>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <p className="text-sm opacity-75">📞 Call us: (555) 123-4567 | 📧 Email: support@techrepairpro.com</p>
        </div>
      </div>
    </section>
  )
}
