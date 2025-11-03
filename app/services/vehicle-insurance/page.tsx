"use client"

import { Button } from "@/components/mobile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  Car, 
  Truck,
  Bike,
  Shield,
  CheckCircle,
  Phone,
  ArrowRight,
  FileText,
  Clock,
  CreditCard
} from "lucide-react"
import Link from "next/link"

const vehicleTypes = [
  {
    icon: Car,
    title: "Car Insurance",
    description: "Comprehensive & Third Party coverage",
    color: "blue"
  },
  {
    icon: Bike,
    title: "Two Wheeler Insurance",
    description: "Bike & scooter insurance policies",
    color: "green"
  },
  {
    icon: Truck,
    title: "Commercial Vehicle",
    description: "Trucks, buses, and fleet insurance",
    color: "orange"
  }
]

const features = [
  "Instant Policy Issuance",
  "Competitive Premiums",
  "Cashless Repairs Network",
  "24/7 Claim Support",
  "All Major Insurers",
  "Renewal Reminders"
]

const insurers = [
  "HDFC ERGO",
  "ICICI Lombard",
  "Bajaj Allianz",
  "Reliance General",
  "TATA AIG",
  "United India",
  "National Insurance",
  "New India Assurance"
]

export default function VehicleInsurancePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-orange-50 to-red-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Car className="w-4 h-4 mr-2 inline" />
              Vehicle Insurance
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              All Vehicles Insurance Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get the best insurance coverage for your vehicle. Compare quotes, instant policy 
              issuance, and hassle-free claim support from all major insurers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <Link href="/contact" className="flex items-center">
                  Get Quote Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <a href="tel:+12345678900" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Types */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Insurance for All Vehicles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive coverage options for every type of vehicle
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {vehicleTypes.map((vehicle, index) => {
              const Icon = vehicle.icon
              const colors = {
                blue: "from-blue-500/10 to-blue-600/5 text-blue-600",
                green: "from-green-500/10 to-green-600/5 text-green-600",
                orange: "from-orange-500/10 to-orange-600/5 text-orange-600"
              }
              return (
                <Card key={index} className={`text-center border-2 hover:shadow-xl transition-all bg-linear-to-br ${colors[vehicle.color as keyof typeof colors].split(' ').slice(0, 2).join(' ')}`}>
                  <CardContent className="p-8">
                    <div className={`w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mx-auto mb-6 ${colors[vehicle.color as keyof typeof colors].split(' ')[2]}`}>
                      <Icon className="w-10 h-10" />
                    </div>
                    <h3 className="font-bold text-xl mb-3">{vehicle.title}</h3>
                    <p className="text-gray-600 mb-6">{vehicle.description}</p>
                    <Button variant="outline" className="w-full">
                      <Link href="/contact">Get Quote</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Us?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Insurance Partners
            </h2>
            <p className="text-xl text-gray-600">
              We work with all major insurance companies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {insurers.map((insurer, index) => (
              <Card key={index} className="border-2 hover:border-primary hover:shadow-lg transition-all">
                <CardContent className="p-6 text-center">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold text-sm">{insurer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Simple Insurance Process
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">1. Submit Details</h3>
                  <p className="text-gray-600">Provide vehicle and owner information</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">2. Compare & Pay</h3>
                  <p className="text-gray-600">Get quotes and make payment</p>
                </CardContent>
              </Card>

              <Card className="text-center border-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">3. Get Policy</h3>
                  <p className="text-gray-600">Instant policy on your email</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Get Your Vehicle Insured Today!
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Don&apos;t drive without insurance. Get comprehensive coverage at competitive prices. 
              Visit us or call for an instant quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link href="/contact" className="flex items-center">
                  Visit Our Office
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href="tel:+12345678900" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: (234) 567-8900
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
