import { Card } from "@/components/ui/card"
import { Wrench, Cpu, ShoppingBag, Zap } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Computer Repair",
    description:
      "Professional diagnosis and repair for laptops, desktops, and peripherals. Hardware and software solutions.",
    price: "From $49",
  },
  {
    icon: Cpu,
    title: "Custom PC Building",
    description: "Build your perfect machine with our expert guidance. Compatible components, professional assembly.",
    price: "Custom Quote",
  },
  {
    icon: ShoppingBag,
    title: "Premium Components",
    description: "High-quality parts, accessories, and upgrades. Competitive pricing with warranty protection.",
    price: "Varies",
  },
  {
    icon: Zap,
    title: "Data Recovery",
    description: "Recover lost data from damaged drives. Secure and confidential recovery services.",
    price: "From $99",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Comprehensive solutions for all your computer needs, from repairs to custom builds
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border border-border bg-card">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{service.description}</p>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <p className="text-primary font-semibold">{service.price}</p>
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
