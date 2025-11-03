"use client"

import { Button } from "@/components/mobile"
import { ArrowRight, Zap, Wrench, ShoppingCart, Star } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/mobile"
import Image from "next/image"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-20 md:py-32">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="inline-flex items-center gap-2 px-4 py-2">
                <Zap className="w-4 h-4" />
                Sunny&apos;s Professional Service
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
                Expert Computer Repair & Tech Solutions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-balance">
                Professional repair services, custom PC building, and quality tech products. 
                Sunny&apos;s team delivers fast, reliable solutions for all your computer needs.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                <Link href="/repair" className="flex items-center gap-2">
                  <Wrench className="w-4 h-4" />
                  Book Repair Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2">
                <Link href="/products" className="flex items-center gap-2">
                  <ShoppingCart className="w-4 h-4" />
                  Shop Products
                </Link>
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-primary">2000+</div>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-primary flex items-center gap-1 justify-center sm:justify-start">
                  4.9
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                </div>
                <p className="text-sm text-muted-foreground">Google Reviews</p>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl font-bold text-primary">Same Day</div>
                <p className="text-sm text-muted-foreground">Most Repairs</p>
              </div>
            </div>
          </div>

          {/* Right Visual - Repair Service Photo */}
          <div className="relative h-96 md:h-[500px]">
            {/* Main Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative w-full h-full">
                <Image
                  src="/hero-repair-service.jpg" 
                  alt="Professional computer repair technician fixing laptop" 
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-accent/10"></div>
              </div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-lg max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Same-Day Service</p>
                  <p className="text-sm text-muted-foreground">Most repairs done today</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-lg max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Premium Products</p>
                  <p className="text-sm text-muted-foreground">Laptops, PCs & Parts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
