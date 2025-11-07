 "use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Input, Textarea } from "@/components/mobile"
import { Label } from "@/components/mobile"
import { Select, SelectOption } from "@/components/mobile"

import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Send,
  Navigation,
  Car,
 
} from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: [
      "Call us"
    ],
    action: "Phone",
    link: "tel:+919915478886"
  },
  {
    icon: Mail,
    title: "Email", 
    details: [
      "sunnyqadian@gmail.com"
    ],
    action: "Send Email",
    link: "mailto:sunnyqadian@gmail.com"
  },
  {
    icon: MapPin,
    title: "Address",
    details: [
      "Sunny Computers",
      "B03-0500, Buttar Road",
      "Qadian, Punjab 143516"
    ],
    action: "Get Directions",
    link: "https://www.google.com/maps/place/Qadian,+Punjab+143516/@31.8213882,75.3370222,13z"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: [
      "Mon-Fri: 9:00 AM - 7:00 PM", 
      "Sat: 10:00 AM - 5:00 PM",
      "Sun: Closed"
    ],
    action: "Schedule Visit",
    link: "/repair"
  }
]

const serviceAreas = [
  "Qadian",
  "Batala", 
  "Gurdaspur",
  "Pathankot",
  "Jalandhar",
  "Amritsar"
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    deviceType: "",
    message: "",
    urgency: "normal"
  })

  const deviceOptions: SelectOption[] = [
    { value: "laptop", label: "💻 Laptop" },
    { value: "desktop", label: "🖥️ Desktop PC" },
    { value: "phone", label: "📱 Smartphone" },
    { value: "tablet", label: "Tablet" },
    { value: "other", label: "Other" },
  ]

  const urgencyOptions: SelectOption[] = [
    { value: "low", label: "Low - Not urgent" },
    { value: "normal", label: "Normal - Standard service" },
    { value: "high", label: "High - Need soon" },
    { value: "urgent", label: "Urgent - Emergency" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    alert("Thank you for your message! We'll get back to you soon.")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Get in touch with our expert team. We&apos;re here to help with all your computer repair 
              and technology needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                <a href="mailto:sunnyqadian@gmail.com" className="flex items-center">
                  <Mail className="mr-2 h-5 w-5" />
                  Email Us
                </a>
              </Button>
              <Button size="lg" variant="secondary">
              <a href="https://api.whatsapp.com/send?phone=919915478886" className="flex items-center">
                  <MessageCircle className="mr-2 h-5 w-5" />
                Send Message
              </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="inline-flex p-4 rounded-full bg-primary/10 mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{info.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-sm text-gray-600">{detail}</p>
                      ))}
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      <a href={info.link} className="flex items-center justify-center w-full">{info.action}</a>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Your phone number"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Select 
                        options={deviceOptions}
                        value={formData.deviceType} 
                        onChange={(value) => handleInputChange("deviceType", value)}
                        label="Device Type"
                        placeholder="Select device type"
                      />
                    </div>
                    <div className="space-y-2">
                      <Select 
                        options={urgencyOptions}
                        value={formData.urgency} 
                        onChange={(value) => handleInputChange("urgency", value)}
                        label="Priority Level"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => handleInputChange("subject", e.target.value)}
                      placeholder="Brief description of your issue"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Describe your issue or question in detail..."
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Send className="mr-2 h-5 w-5" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <div className="space-y-8">
              {/* Quick Contact Options */}
              <Card>
                <CardHeader>
                  <CardTitle>Need Immediate Help?</CardTitle>
                  <CardDescription>
                    For urgent repairs or service inquiries, contact us directly
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <a href="mailto:sunnyqadian@gmail.com" className="flex items-center">
                      <Mail className="mr-2 h-5 w-5" />
                      sunnyqadian@gmail.com
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Navigation className="mr-2 h-5 w-5" />
                    Service Areas
                  </CardTitle>
                  <CardDescription>
                    We provide services to the following areas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {serviceAreas.map((area, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="h-2 w-2 rounded-full bg-primary mr-2" />
                        {area}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center text-blue-800">
                      <Car className="mr-2 h-4 w-4" />
                      <span className="font-medium">Mobile Service Available</span>
                    </div>
                    <p className="text-sm text-blue-600 mt-1">
                      We offer on-site repairs for businesses and complex setups
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Store Location */}
              <Card>
                <CardHeader>
                  <CardTitle>Visit Our Store</CardTitle>
                  <CardDescription>
                    Drop by for walk-in service or to browse our products
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-gray-100 rounded-lg p-4">
                      <div className="font-medium flex items-center mb-2">
                        <MapPin className="mr-2 h-4 w-4 text-primary" />
                        Store Address
                      </div>
                      <p className="text-gray-600">
                        Sunny Computers<br />
                        B03-0500, Buttar Road<br />
                        Qadian, Punjab 143516<br />
                        District: Gurdaspur, Tehsil: Batala<br />
                        India
                      </p>
                    </div>
                    
                    <div className="bg-gray-100 rounded-lg p-4">
                      <div className="font-medium flex items-center mb-2">
                        <Clock className="mr-2 h-4 w-4 text-primary" />
                        Store Hours
                      </div>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex justify-between">
                          <span>Monday - Friday:</span>
                          <span>9:00 AM - 7:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Saturday:</span>
                          <span>10:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday:</span>
                          <span>Closed</span>
                        </div>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      <a href="https://www.google.com/maps/place/Qadian,+Punjab+143516/@31.8213882,75.3370222,13z" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full">
                        <Navigation className="mr-2 h-4 w-4" />
                        Get Directions
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Do you offer free estimates?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Yes! We provide free diagnostic evaluations for all devices. You&apos;ll receive 
                  a detailed quote before any work begins.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How long do repairs typically take?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Most repairs are completed within 24-48 hours. Complex repairs or special 
                  orders may take 3-5 business days.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Do you provide warranties?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  All repairs include comprehensive warranties. Parts have 90-day warranty, 
                  and labor has 30-day guarantee.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Can you recover my data?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We offer professional data recovery services for damaged hard drives, 
                  corrupted files, and deleted data with high success rates.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}