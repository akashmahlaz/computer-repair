"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button, Badge } from "@/components/mobile"
import { useCartStore } from "@/store/cart"
import {
  ArrowRight,
  ShoppingCart,
  Wrench,
  Star,
  ShieldCheck,
  Camera,
  Landmark,
  Car,
  DollarSign,
  type LucideIcon
} from "lucide-react"

type Slide =
  | {
      id: string
      type: "image"
      title: string
      description: string
      href: string
      image: string
    }
  | {
      id: string
      type: "service"
      title: string
      description: string
      href: string
      icon: LucideIcon
      accent: string
      image?: string
    }
  | {
      id: string
      type: "product"
      title: string
      description: string
      href: string
      image?: string
      price: number
      brand: string
    }

interface ProductResponse {
  _id: string
  name: string
  slug: string
  brand: string
  price: number
  images: string[]
}

const defaultSlide: Slide = {
  id: "repair-highlight",
  type: "image",
  title: "Trusted Computer Repair",
  description: "Same-day diagnostics and board-level repairs handled by Sunny's certified engineers.",
  href: "/repair",
  image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=80"
}

const serviceSlides: Slide[] = [
  {
    id: "service-cctv",
    type: "service",
    title: "CCTV Camera Setup",
    description: "Surveillance planning, installation, and remote monitoring support.",
    href: "/services/cctv",
    icon: Camera,
    accent: "text-blue-600",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "service-csc",
    type: "service",
    title: "CSC Digital Desk",
    description: "PAN, Aadhaar, banking KYC, and bill payments processed for you.",
    href: "/services/csc",
    icon: Landmark,
    accent: "text-emerald-600",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "service-insurance",
    type: "service",
    title: "Vehicle Insurance",
    description: "Instant quotes and renewals for cars, bikes, and fleet coverage.",
    href: "/services/vehicle-insurance",
    icon: Car,
    accent: "text-orange-600",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "service-money-transfer",
    type: "service",
    title: "Money Transfer",
    description: "Domestic and international remittance with RBI compliant partners.",
    href: "/services/money-transfer",
    icon: DollarSign,
    accent: "text-purple-600",
    image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&auto=format&fit=crop&q=80"
  }
]

const shuffle = <T,>(items: T[]) => {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function Hero() {
  const [slides, setSlides] = useState<Slide[]>([defaultSlide, ...serviceSlides])
  const [activeSlide, setActiveSlide] = useState(0)
  const { addItem } = useCartStore()

  useEffect(() => {
    let isMounted = true

    const fetchFeatured = async () => {
      try {
        const response = await fetch("/api/products?featured=true&limit=3&status=active")
        if (!response.ok) return

        const data = await response.json()
        const products: ProductResponse[] = data?.products ?? []
        if (!isMounted || products.length === 0) return

        const productSlides: Slide[] = products.map((product) => ({
          id: `product-${product._id}`,
          type: "product",
          title: product.name,
          description: `${product.brand} • Featured pick`,
          href: `/products/${product.slug}`,
          image: product.images?.[0],
          price: product.price,
          brand: product.brand
        }))

        setSlides([defaultSlide, ...shuffle([...serviceSlides, ...productSlides])])
      } catch (error) {
        console.error("Failed to load featured products", error)
      }
    }

    fetchFeatured()

    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (slides.length <= 1) return

    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => window.clearInterval(interval)
  }, [slides])

  const currentSlide = useMemo(() => slides[activeSlide] ?? defaultSlide, [slides, activeSlide])

  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-br from-background via-secondary/5 to-background">
      {/* Premium Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-accent/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
        {/* Side by Side Layout: Left Text + Right Premium Carousel */}
        {/* Mobile: Carousel First (order-1), Text Second (order-2) */}
        {/* Desktop: Text Left, Carousel Right */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[80vh]">
          
          {/* LEFT SECTION: Hero Content - Shows SECOND on mobile */}
          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <Badge variant="secondary" className="inline-flex items-center gap-2 px-4 py-2 text-sm shadow-lg">
                <ShieldCheck className="h-4 w-4" />
                Sunny&apos;s Certified Repairs
              </Badge>
              <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Your Trusted Partner for Tech Solutions & Digital Services
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg max-w-2xl">
                Expert repairs, essential digital services, and premium electronics, all in one place. We keep your world running smoothly, backed by certified expertise and a commitment to quality.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/repair" className="w-full sm:w-auto">
                <Button size="lg" className="h-14 w-full gap-2 text-base shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                  <Wrench className="h-5 w-5" />
                  Schedule Repair
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/products" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="h-14 w-full gap-2 text-base shadow-lg hover:shadow-xl transition-all">
                  <ShoppingCart className="h-5 w-5" />
                  Browse Products
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[{
                label: "Happy Clients",
                value: "2K+"
              }, {
                label: "Avg. Rating",
                value: (
                  <span className="flex items-center justify-center gap-1 text-primary">
                    4.9
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </span>
                )
              }, {
                label: "Turnaround",
                value: "Same Day"
              }].map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-4 text-center shadow-lg hover:shadow-xl transition-all">
                  <div className="text-xl font-bold text-primary sm:text-2xl">{metric.value}</div>
                  <p className="text-xs text-muted-foreground mt-1">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SECTION: Ultra-Premium Dynamic Carousel - Shows FIRST on mobile */}
          <div className="relative h-[500px] lg:h-[600px] order-1 lg:order-2">
            {/* Carousel Container with Premium Glow Effect */}
            <div className="relative h-full overflow-hidden rounded-3xl shadow-2xl border border-border/30 bg-linear-to-br from-card/80 via-background/90 to-card/80 backdrop-blur-xl">
              
              {/* Animated Border Glow */}
              <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
              
              {/* Repair Slide */}
              {currentSlide.type === "image" && (
                <Link href={currentSlide.href} className="block h-full group">
                  <div className="relative h-full overflow-hidden rounded-3xl">
                    <Image
                      src={currentSlide.image}
                      alt={currentSlide.title}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    {/* Premium Gradient Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
                    
                    {/* Content with Glassmorphism */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <div className="rounded-2xl bg-black/40 backdrop-blur-md p-6 border border-white/10 shadow-2xl">
                        <Badge className="mb-4 shadow-lg bg-primary/90 hover:bg-primary">🔧 Repair Spotlight</Badge>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 drop-shadow-lg">{currentSlide.title}</h3>
                        <p className="text-white/90 text-sm sm:text-base mb-6 max-w-xl">{currentSlide.description}</p>
                        <Button size="lg" className="shadow-xl hover:shadow-2xl hover:scale-105 transition-all gap-2 bg-primary hover:bg-primary/90">
                          Book Now
                          <ArrowRight className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Service Slide - Ultra Premium Glassmorphism Design */}
              {currentSlide.type === "service" && (
                <Link href={currentSlide.href} className="block h-full group">
                  <div className="relative h-full overflow-hidden rounded-3xl">
                    {/* Service Image Background with Zoom Effect */}
                    {currentSlide.image ? (
                      <Image
                        src={currentSlide.image}
                        alt={currentSlide.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-110"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="h-full w-full bg-linear-to-br from-primary/10 via-accent/10 to-secondary/10" />
                    )}
                    
                    {/* Premium Dark Overlay for Contrast */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/50 to-black/20" />
                    
                    {/* Floating Glassmorphism Card */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                      <div className="rounded-3xl bg-linear-to-br from-black/70 to-black/50 backdrop-blur-xl p-6 sm:p-8 shadow-2xl ring-1 ring-white/20 transition-all duration-300 group-hover:ring-white/40 group-hover:shadow-primary/20">
                        <div className="flex flex-col sm:flex-row items-start gap-6">
                          {/* Floating Icon with Glow Effect */}
                          <div className={`inline-flex shrink-0 h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-linear-to-br from-background to-background/80 shadow-2xl ${currentSlide.accent} transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-${currentSlide.accent}/50`}>
                            <currentSlide.icon className="h-8 w-8 sm:h-10 sm:w-10" />
                          </div>
                          
                          {/* Service Content */}
                          <div className="grow space-y-4">
                            <div>
                              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 drop-shadow-lg">{currentSlide.title}</h3>
                              <p className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed">{currentSlide.description}</p>
                            </div>
                            
                            {/* Premium CTA Button */}
                            <Button 
                              size="lg" 
                              className="gap-2 shadow-xl hover:shadow-2xl transition-all group-hover:gap-3 bg-white text-black hover:bg-white/90 hover:scale-105 font-semibold"
                            >
                              Explore Service
                              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Product Slide - ULTRA PREMIUM */}
              {currentSlide.type === "product" && (
                <div className="h-full flex flex-col">
                  {/* Product Image - Top 50% on mobile, Full on desktop with overlay */}
                  <div className="relative h-full w-full group">
                    <Link href={currentSlide.href} className="block h-full">
                      {currentSlide.image ? (
                        <div className="relative h-full w-full bg-linear-to-br from-secondary/20 to-background">
                          <Image
                            src={currentSlide.image}
                            alt={currentSlide.title}
                            fill
                            className="object-contain p-6 sm:p-8 transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                          {/* Glow Effect */}
                          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-secondary/20 to-background text-6xl">
                          🖥️
                        </div>
                      )}
                    </Link>

                    {/* Floating Badge */}
                    <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                      <Badge className="bg-primary text-primary-foreground shadow-2xl text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2">
                        ⭐ Featured
                      </Badge>
                    </div>

                    {/* Bottom Overlay with Product Details */}
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/95 to-transparent p-4 sm:p-6">
                      <div className="space-y-3 sm:space-y-4">
                        <div>
                          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-primary mb-1">
                            {currentSlide.brand}
                          </p>
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground line-clamp-2 leading-tight">
                            {currentSlide.title}
                          </h3>
                        </div>

                        {/* Price - Extra Large */}
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                            ₹{Math.floor(currentSlide.price).toLocaleString("en-IN")}
                          </span>
                          <span className="text-base sm:text-lg text-muted-foreground">.00</span>
                        </div>

                        {/* CTA Buttons - Ultra Premium */}
                        <div className="flex gap-2 sm:gap-3">
                          <Button
                            size="lg"
                            className="flex-1 h-12 sm:h-14 text-sm sm:text-base font-semibold shadow-2xl hover:shadow-primary/50 transition-all hover:scale-105 gap-2"
                            onClick={(e) => {
                              e.preventDefault()
                              addItem(
                                {
                                  id: currentSlide.id,
                                  name: currentSlide.title,
                                  price: currentSlide.price,
                                  image: currentSlide.image,
                                  brand: currentSlide.brand,
                                  category: "product"
                                },
                                1
                              )
                            }}
                          >
                            <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                            Add to Cart
                          </Button>
                          <Link href={currentSlide.href} className="flex-1">
                            <Button
                              size="lg"
                              variant="outline"
                              className="w-full h-12 sm:h-14 text-sm sm:text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 gap-2"
                            >
                              Buy Now
                              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Carousel Indicators - Premium Style */}
            {slides.length > 1 && (
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/80 backdrop-blur-lg px-4 py-2 rounded-full border border-border/50 shadow-xl">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(index)}
                    className={`transition-all duration-300 rounded-full ${
                      index === activeSlide
                        ? "w-8 h-3 bg-primary shadow-lg shadow-primary/50"
                        : "w-3 h-3 bg-muted hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Show slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
