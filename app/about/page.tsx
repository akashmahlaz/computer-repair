import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Award, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Star,
  Shield,
  Wrench,
  Zap,
  ArrowRight,
  User
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const stats = [
  { icon: Users, label: "Happy Customers", value: "500+" },
  { icon: Wrench, label: "Repairs Completed", value: "2,000+" },
  { icon: Award, label: "Years Experience", value: "10+" },
  { icon: Clock, label: "Average Turnaround", value: "24hrs" }
]

const values = [
  {
    icon: Shield,
    title: "Quality First",
    description: "We use only genuine parts and provide comprehensive warranties on all repairs."
  },
  {
    icon: Zap,
    title: "Fast Service", 
    description: "Most repairs completed same-day or within 24-48 hours for maximum convenience."
  },
  {
    icon: Award,
    title: "Expert Technicians",
    description: "Our certified technicians have years of experience with all major brands and models."
  },
  {
    icon: Users,
    title: "Customer Focused",
    description: "Your satisfaction is our priority. We provide honest, transparent service every time."
  }
]

const team = [
  {
    name: "Sunny Patel",
    role: "Owner & Lead Technician",
    experience: "10+ years",
    specialties: ["Laptop Repair", "Custom PC Builds", "Data Recovery"],
    image: "/placeholder-avatar.jpg"
  },
  {
    name: "Tech A",
    role: "Mobile Device Specialist", 
    experience: "5+ years",
    specialties: ["iPhone Repair", "Samsung Repair", "Screen Replacement"],
    image: "/placeholder-avatar.jpg"
  },
  {
    name: "Tech B",
    role: "Hardware Specialist",
    experience: "7+ years", 
    specialties: ["Desktop Repair", "Component Upgrades", "Gaming PCs"],
    image: "/placeholder-avatar.jpg"
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              About Sunny&apos;s Computer Service & Repair
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Your trusted local computer repair shop, providing expert service and reliable solutions 
              for all your technology needs since 2014.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/services">
                  Our Services <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2014 by Sunny Patel, Sunny&apos;s Computer Service & Repair started as a small 
                local business with a simple mission: provide honest, reliable, and affordable computer 
                repair services to our community.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What began as a one-person operation has grown into a full-service technology center, 
                offering everything from smartphone repairs to custom PC builds. Despite our growth, 
                we&apos;ve never lost sight of our core values: quality work, fair prices, and exceptional 
                customer service.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Today, we&apos;re proud to serve hundreds of customers throughout the area, from individual 
                consumers to small businesses, helping them keep their technology running smoothly.
              </p>
              <Button size="lg" asChild>
                <Link href="/repair">
                  Schedule a Repair <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
                <div className="text-center">
                  <Wrench className="h-24 w-24 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">10+ Years</h3>
                  <p className="text-gray-600">Serving the Community</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="text-center border-0 shadow-lg">
                  <CardHeader>
                    <div className="inline-flex p-4 rounded-full bg-primary/10 mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced technicians dedicated to fixing your technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="text-center border-0 shadow-lg">
                <CardHeader>
                  <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center">
                    <User className="h-12 w-12 text-gray-400" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription>{member.role}</CardDescription>
                  <Badge variant="outline" className="w-fit mx-auto">
                    {member.experience}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="font-medium text-sm">Specialties:</p>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Certifications & Recognition
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Professional certifications and community recognition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-yellow-100 mb-4">
                <Award className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="font-semibold mb-2">CompTIA A+ Certified</h3>
              <p className="text-sm text-gray-600">Industry standard certification</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-blue-100 mb-4">
                <Star className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">5-Star Reviews</h3>
              <p className="text-sm text-gray-600">Consistently rated by customers</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-green-100 mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold mb-2">Authorized Repairs</h3>
              <p className="text-sm text-gray-600">Warranty-safe repairs</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-purple-100 mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Local Business Award</h3>
              <p className="text-sm text-gray-600">Community choice winner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join hundreds of satisfied customers who trust us with their technology needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/repair">
                  Schedule Repair <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:+1234567890" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Us Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Location Info */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Visit Our Store</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">123 Tech Street<br />Computer City, TC 12345</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-gray-600">
                        Mon-Fri: 9:00 AM - 7:00 PM<br />
                        Saturday: 10:00 AM - 5:00 PM<br />
                        Sunday: Closed
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium">Contact</p>
                      <p className="text-gray-600">
                        Phone: +1 (234) 567-8900<br />
                        Email: info@sunnyscsr.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p>Store Location Map</p>
                  <p className="text-sm">Interactive map would go here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}