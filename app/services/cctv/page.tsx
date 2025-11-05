"use client"

import { Button } from "@/components/mobile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  Camera, 
  Shield, 
  Clock, 
  CheckCircle, 
  Eye, 
  Smartphone,
  Monitor,
  CloudCog,
  Phone,
  Mail,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: Eye,
    title: "24/7 Monitoring",
    description: "Round-the-clock surveillance and recording"
  },
  {
    icon: Smartphone,
    title: "Remote Access",
    description: "View live feed from anywhere via smartphone"
  },
  {
    icon: CloudCog,
    title: "Cloud Storage",
    description: "Secure cloud backup of recordings"
  },
  {
    icon: Shield,
    title: "Professional Installation",
    description: "Expert setup and configuration"
  }
]

const packages = [
  {
    name: "Basic Package",
    price: "₹7,000",
    cameras: "2 Cameras",
    features: [
      "HD 1080p Resolution",
      "Night Vision",
      "Local Storage (DVR)",
      "Basic Installation",
      "1 Year Warranty"
    ]
  },
  {
    name: "Standard Package",
    price: "₹14,000",
    cameras: "4 Cameras",
    features: [
      "Full HD 1080p Resolution",
      "Enhanced Night Vision",
      "Hybrid Storage (DVR + Cloud)",
      "Professional Installation",
      "Mobile App Access",
      "2 Year Warranty"
    ],
    popular: true
  },
  {
    name: "Premium Package",
    price: "₹28,000",
    cameras: "8 Cameras",
    features: [
      "4K Ultra HD Resolution",
      "Advanced Night Vision",
      "Full Cloud Storage",
      "Premium Installation",
      "AI Motion Detection",
      "Mobile App + Web Access",
      "3 Year Warranty"
    ]
  }
]

export default function CCTVServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <Camera className="w-4 h-4 mr-2 inline" />
              Security Solutions
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              CCTV Camera Installation & Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Protect your property with professional CCTV camera installation. 
              High-quality surveillance systems with remote monitoring and cloud storage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <Link href="/contact" className="flex items-center">
                  Get Free Quote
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

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our CCTV Systems?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Advanced security features with professional installation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center border-2 hover:border-primary hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Choose Your Package
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Flexible packages to suit your security needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`relative ${pkg.popular ? 'border-4 border-primary shadow-2xl scale-105' : 'border-2'}`}
              >
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary px-4 py-1">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl mb-2">{pkg.name}</CardTitle>
                  <div className="text-4xl font-bold text-primary mb-2">{pkg.price}</div>
                  <Badge variant="outline" className="text-base px-3 py-1">
                    <Camera className="w-4 h-4 mr-1 inline" />
                    {pkg.cameras}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full" variant={pkg.popular ? "primary" : "outline"}>
                    <Link href="/contact">Select Package</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Camera Types Available
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-6 h-6 text-primary" />
                  Indoor Cameras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Dome Cameras</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Pan-Tilt-Zoom (PTZ)</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Wireless IP Cameras</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Hidden Cameras</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-6 h-6 text-primary" />
                  Outdoor Cameras
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Weatherproof Bullet Cameras</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Night Vision Cameras</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Motion Detection Cameras</li>
                  <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />License Plate Recognition</li>
                </ul>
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
              Ready to Secure Your Property?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contact us today for a free consultation and quote. Our experts will help you choose 
              the perfect CCTV system for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link href="/contact" className="flex items-center">
                  Get Free Quote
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
