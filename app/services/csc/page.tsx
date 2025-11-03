"use client"

import { Button } from "@/components/mobile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  FileText, 
  Users, 
  Smartphone,
  CreditCard,
  CheckCircle,
  Phone,
  ArrowRight,
  FileCheck,
  IdCard,
  Banknote
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    icon: IdCard,
    title: "PAN Card Services",
    description: "New PAN, corrections, reprints"
  },
  {
    icon: FileCheck,
    title: "Aadhar Services",
    description: "Enrollment, updates, mobile linking"
  },
  {
    icon: Smartphone,
    title: "Digital Signatures",
    description: "Class 2 & 3 DSC certificates"
  },
  {
    icon: CreditCard,
    title: "Bill Payments",
    description: "Electricity, water, gas, phone bills"
  },
  {
    icon: Banknote,
    title: "Banking Services",
    description: "Deposits, withdrawals, account opening"
  },
  {
    icon: FileText,
    title: "Government Forms",
    description: "Passport, voter ID, ration card"
  }
]

const benefits = [
  "Authorized CSC Center",
  "Quick Processing",
  "Affordable Fees",
  "Expert Assistance",
  "All Government Services",
  "Secure & Confidential"
]

export default function CSCServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-green-50 to-teal-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 px-4 py-2">
              <FileText className="w-4 h-4 mr-2 inline" />
              Common Service Center
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              CSC Services - Government & Digital Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Authorized Common Service Center providing government services, digital services, 
              and online applications at your convenience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <Link href="/contact" className="flex items-center">
                  Visit Our Center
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
              Our CSC Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Complete range of government and digital services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="text-center border-2 hover:border-primary hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Our CSC Center?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="p-4 flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                    <span className="font-medium">{benefit}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <FileText className="w-6 h-6 text-primary" />
                  Documents to Bring
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-3">Identity Proof:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Aadhar Card</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />PAN Card</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Passport</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Voter ID</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Address Proof:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Utility Bills</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Bank Statement</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Rent Agreement</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2" />Passport</li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> Document requirements vary by service. Please call ahead to confirm what you need to bring.
                  </p>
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
              Need Government Services?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Visit our CSC center for quick and reliable service. Our trained staff will assist you 
              with all your documentation needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link href="/contact" className="flex items-center">
                  Get Directions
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
