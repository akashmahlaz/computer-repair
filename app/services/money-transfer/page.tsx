"use client"

import { Button } from "@/components/mobile"
import { Card, CardContent } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  DollarSign, 
  Globe,
  Shield,
  Clock,
  CheckCircle,
  Phone,
  ArrowRight,
  CreditCard,
  Users,
  MapPin
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: Globe,
    title: "International Transfer",
    description: "Send money to 200+ countries",
    color: "blue"
  },
  {
    icon: Clock,
    title: "Quick Processing",
    description: "Money available within minutes",
    color: "green"
  },
  {
    icon: Shield,
    title: "Secure & Safe",
    description: "Trusted by millions worldwide",
    color: "purple"
  },
  {
    icon: CreditCard,
    title: "Multiple Options",
    description: "Cash pickup or bank transfer",
    color: "orange"
  }
]

const features = [
  "Western Union Authorized Agent",
  "MoneyGram Official Partner",
  "Competitive Exchange Rates",
  "No Hidden Fees",
  "Track Your Transfer",
  "Multiple Currency Support",
  "Instant Cash Pickup",
  "Bank Account Deposits"
]

const howItWorks = [
  {
    step: "1",
    title: "Visit Our Center",
    description: "Bring valid ID and recipient details"
  },
  {
    step: "2",
    title: "Fill Transfer Form",
    description: "Provide amount and recipient information"
  },
  {
    step: "3",
    title: "Pay & Get Receipt",
    description: "Make payment and get tracking number"
  },
  {
    step: "4",
    title: "Recipient Receives",
    description: "Money available at destination within minutes"
  }
]

export default function MoneyTransferPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-purple-50 to-pink-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <DollarSign className="w-4 h-4 mr-2 inline" />
              Money Transfer Services
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Western Union & MoneyGram Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Send and receive money globally through Western Union and MoneyGram. 
              Fast, secure, and convenient international money transfers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <Link href="/contact" className="flex items-center">
                  Find Us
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

      {/* Services Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Money Transfer Service?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted and reliable international money transfer
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              const colors = {
                blue: "from-blue-500/10 to-blue-600/5 text-blue-600",
                green: "from-green-500/10 to-green-600/5 text-green-600",
                purple: "from-purple-500/10 to-purple-600/5 text-purple-600",
                orange: "from-orange-500/10 to-orange-600/5 text-orange-600"
              }
              return (
                <Card key={index} className={`text-center border-2 hover:shadow-xl transition-all bg-linear-to-br ${colors[service.color as keyof typeof colors].split(' ').slice(0, 2).join(' ')}`}>
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center mx-auto mb-4 ${colors[service.color as keyof typeof colors].split(' ')[2]}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                    <p className="text-gray-600 text-sm">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Authorized Agent of Leading Services
              </h2>
              <div className="space-y-6">
                <Card className="border-2 border-yellow-400">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-8 h-8 text-yellow-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">Western Union</h3>
                        <p className="text-sm text-gray-600">Global leader in money transfer</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-2 border-red-400">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-red-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="w-8 h-8 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">MoneyGram</h3>
                        <p className="text-sm text-gray-600">Fast and reliable transfers</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-3 flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-sm font-medium">{feature}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How to Send Money
              </h2>
              <p className="text-xl text-gray-600">
                Simple and quick process
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {howItWorks.map((item, index) => (
                <Card key={index} className="relative border-2 hover:border-primary hover:shadow-lg transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                      {item.step}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-bold">What to Bring</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">For Sending Money:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Valid Government ID (Aadhar/PAN/Passport)</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Recipient&apos;s full name</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Recipient&apos;s location</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Cash or card for payment</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 text-lg">For Receiving Money:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Valid Government ID</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Tracking number (MTCN)</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Sender&apos;s name</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Amount sent</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need to Send Money?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Visit our center for fast and secure international money transfers. 
              We&apos;re here to help you send money home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link href="/contact" className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5" />
                  Find Our Location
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
