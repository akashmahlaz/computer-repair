"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  Smartphone, 
  Laptop, 
  Monitor, 
  HardDrive, 
  Cpu, 
  Shield, 
  Zap, 
  Clock,
  CheckCircle,
  Star,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Wrench
} from "lucide-react"
import Link from "next/link"

const services = [
  {
    id: "laptop-repair",
    title: "Laptop Repair", 
    icon: Laptop,
    description: "Complete laptop diagnostics and repair services for all major brands",
    features: [
      "Screen replacement & repair",
      "Keyboard & trackpad issues", 
      "Battery replacement",
      "Charging port repair",
      "Motherboard diagnostics",
      "Liquid damage recovery"
    ],
    pricing: "Starting from $50",
    turnaround: "1-3 business days",
    warranty: "90 days"
  },
  {
    id: "phone-repair",
    title: "Phone Repair",
    icon: Smartphone, 
    description: "Expert smartphone repair for iPhone, Samsung, and all major brands",
    features: [
      "Screen & digitizer replacement",
      "Battery replacement",
      "Camera & speaker repair",
      "Water damage recovery", 
      "Software troubleshooting",
      "Data recovery"
    ],
    pricing: "Starting from $30",
    turnaround: "Same day",
    warranty: "60 days"
  },
  {
    id: "desktop-repair",
    title: "Desktop PC Repair",
    icon: Monitor,
    description: "Custom PC builds, upgrades, and comprehensive desktop repair services",
    features: [
      "Hardware diagnostics",
      "Component replacement",
      "Performance optimization",
      "Custom PC builds",
      "Gaming PC assembly",
      "Workstation setup"
    ],
    pricing: "Starting from $75", 
    turnaround: "2-5 business days",
    warranty: "1 year"
  },
  {
    id: "data-recovery", 
    title: "Data Recovery",
    icon: HardDrive,
    description: "Professional data recovery services for all storage devices",
    features: [
      "Hard drive recovery",
      "SSD data retrieval", 
      "USB drive recovery",
      "RAID array reconstruction",
      "Corrupted file restoration",
      "Emergency recovery"
    ],
    pricing: "Starting from $99",
    turnaround: "3-7 business days", 
    warranty: "Data guarantee"
  },
  {
    id: "virus-removal",
    title: "Virus Removal & Security",
    icon: Shield,
    description: "Complete malware removal and security optimization services",
    features: [
      "Virus & malware removal",
      "System cleanup & optimization", 
      "Security software installation",
      "System vulnerability assessment",
      "Data backup setup",
      "Privacy protection"
    ],
    pricing: "Starting from $60",
    turnaround: "1-2 business days",
    warranty: "30 days"
  },
  {
    id: "upgrades",
    title: "Hardware Upgrades", 
    icon: Cpu,
    description: "Professional hardware upgrades to boost your computer's performance",
    features: [
      "RAM memory upgrades",
      "SSD installation & migration",
      "Graphics card upgrades", 
      "CPU & motherboard upgrades",
      "Power supply replacement",
      "Cooling system installation"
    ],
    pricing: "Starting from $40",
    turnaround: "1-3 business days",
    warranty: "1 year"
  }
]

const whyChooseUs = [
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Most repairs completed within 24-48 hours"
  },
  {
    icon: CheckCircle, 
    title: "Quality Guarantee",
    description: "All repairs backed by comprehensive warranty"
  },
  {
    icon: Star,
    title: "Expert Technicians", 
    description: "Certified professionals with years of experience"
  },
  {
    icon: Wrench,
    title: "All Brands Supported",
    description: "We service all major computer and phone brands"
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Professional Computer Repair Services
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              From smartphones to custom gaming PCs, Sunny&apos;s Computer Service & Repair provides expert diagnostics, 
              repairs, and upgrades for all your technology needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <Link href="/repair" className="flex items-center">
                  Schedule a Repair <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link href="#contact">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive repair and upgrade services for all your devices
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mt-1">
                          <Badge variant="outline">{service.pricing}</Badge>
                          <span>{service.turnaround}</span>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        <strong>Warranty:</strong> {service.warranty}
                      </div>
                      <Button variant="outline" size="sm">
                        <Link href="/repair" className="flex items-center">
                          Book Now <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Sunny&apos;s CSR?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by hundreds of customers for reliable, professional repair services
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Repair Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, transparent process from diagnosis to delivery
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Diagnosis</h3>
              <p className="text-gray-600">
                Bring in your device for a comprehensive free diagnostic evaluation
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Transparent Quote</h3>
              <p className="text-gray-600">
                Receive detailed repair quote with no hidden fees or surprises
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Repair</h3>
              <p className="text-gray-600">
                Professional repair with quality parts and comprehensive testing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-20 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex p-3 rounded-full bg-red-100 text-red-600 mb-6">
              <Zap className="h-8 w-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Emergency Repair Services
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Need urgent repairs? We offer same-day and emergency repair services for critical situations.
              Data recovery, business equipment, and urgent repairs get priority treatment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                <Link href="tel:+1234567890" className="flex items-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Call for Emergency
                </Link>
              </Button>
              <Button size="lg" variant="outline">
                <Link href="/repair">
                  Schedule Priority Repair
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Get Your Device Fixed?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Contact us today for fast, reliable repair services. We&apos;re here to help get your technology back up and running.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+1 (234) 567-8900</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>info@sunnyscsr.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>123 Tech Street, Computer City, TC 12345</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 text-gray-900">
              <h3 className="text-2xl font-bold mb-6">Get Free Quote</h3>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Device Type</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
                    <option>Laptop</option>
                    <option>Desktop PC</option>
                    <option>Smartphone</option>
                    <option>Tablet</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Issue Description</label>
                  <textarea 
                    rows={3} 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Describe the problem with your device..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Your phone number"
                  />
                </div>
                <Button size="lg" className="w-full">
                  Get Quote & Schedule Repair
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}