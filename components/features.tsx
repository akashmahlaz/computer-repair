import { Card } from "@/components/ui/card"
import { CheckCircle2, Clock, Shield, Users } from "lucide-react"

const features = [
  {
    icon: CheckCircle2,
    title: "Expert Technicians",
    description: "Certified professionals with 10+ years of experience in computer repair and custom builds.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most repairs completed within 24 hours. Express service available for urgent needs.",
  },
  {
    icon: Shield,
    title: "Warranty Protected",
    description: "All repairs backed by 12-month warranty. Parts and labor fully covered.",
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Live chat, phone, and email support available around the clock for your convenience.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Why Choose Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Industry-leading service with unmatched expertise and customer satisfaction
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-8 border border-border bg-card hover:shadow-md transition-shadow">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
