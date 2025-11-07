import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Phone, CheckCircle2, Clock, Shield } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-blue-50 via-white to-white dark:from-gray-900 dark:via-gray-900 dark:to-black">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]"></div>
      
      <div className="container relative z-10 px-4 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          {/* Trust Badge */}
          <div className="mb-6 flex justify-center lg:justify-start">
            <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              Trusted by 2,000+ Happy Customers
            </Badge>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column - Content */}
            <div className="flex flex-col justify-center">
              <h1 className="mb-6 text-4xl font-black tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl">
                A Store of Computers
                <span className="mt-2 block bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                 Laptops and CCTV Cameras
                </span>
              </h1>
              
              <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300 lg:text-xl">
                Professional tech solutions delivered fast. From hardware repairs to complete system setups, we handle it all with expertise and care.
              </p>

              {/* Feature highlights */}
              <div className="mb-8 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="mb-2 flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900">
                      <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">Same Day Service</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900">
                      <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">6 Month Warranty</p>
                </div>
                <div className="text-center">
                  <div className="mb-2 flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
                      <CheckCircle2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                    </div>
                  </div>
                  <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">Certified Techs</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all" asChild>
                  <Link href="/services">
                    Explore Services
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800" asChild>
                  <Link href="tel:+919915478886">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="relative h-[450px] w-full overflow-hidden rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-900 shadow-2xl lg:h-[550px]">
                <Image
                  src="https://images.unsplash.com/photo-1604754742629-3e5728249d73?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                  alt="Professional Computer Repair Services"
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Floating stat card */}
                <div className="absolute bottom-6 right-6 rounded-xl bg-white dark:bg-gray-800 p-4 shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900">
                      <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">4.9</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">Excellent</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">2,000+ Reviews</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative blob */}
              <div className="absolute -right-4 -top-4 -z-10 h-72 w-72 rounded-full bg-blue-200 dark:bg-blue-900 opacity-20 blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 -z-10 h-72 w-72 rounded-full bg-cyan-200 dark:bg-cyan-900 opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
