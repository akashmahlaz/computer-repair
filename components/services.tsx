"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Landmark, Send, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"

interface Service {
  title: string
  description: string
  href: string
  icon: LucideIcon
  iconBg: string
}

const services: Service[] = [
  {
    title: "CCTV Camera Setup",
    description:
      "Professional surveillance installation with HD cameras, remote monitoring, and 24/7 recording. Secure your home or business with our expert setup.",
    href: "/services/cctv",
    icon: Camera,
    iconBg: "bg-blue-100 text-blue-600",
  },
  {
    title: "CSC Services",
    description:
      "Complete digital services including PAN card, Aadhaar updates, banking, insurance, and government schemes. Your one-stop digital service center.",
    href: "/services/csc",
    icon: Landmark,
    iconBg: "bg-green-100 text-green-600",
  },
  {
    title: "Western Union - MoneyGram",
    description:
      "Fast and secure international money transfer services. Send and receive money worldwide with competitive rates and instant processing.",
    href: "/services/money-transfer",
    icon: Send,
    iconBg: "bg-purple-100 text-purple-600",
  },
  {
    title: "All Vehicles Insurance",
    description:
      "Comprehensive insurance solutions for cars, bikes, and commercial vehicles. Get instant quotes, easy renewals, and best coverage plans.",
    href: "/services/vehicle-insurance",
    icon: Shield,
    iconBg: "bg-orange-100 text-orange-600",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-linear-to-b from-white to-gray-50 dark:from-black dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4 gap-2 px-4 py-2 text-sm font-medium">
            <Shield className="h-4 w-4 text-blue-600" />
            Comprehensive Services
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Complete Digital & Tech Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Beyond repairs, we offer essential services to make your life easier. Professional, reliable, and always available.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link key={service.href} href={service.href} className="group">
              <Card className="h-full p-8 hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 bg-white dark:bg-gray-950">
                {/* Icon */}
                <div className={`w-16 h-16 ${service.iconBg} dark:${service.iconBg.replace('100', '900')} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* CTA */}
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 gap-2 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Need help choosing the right service? Our team is here to assist you.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            Contact Our Team
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}
