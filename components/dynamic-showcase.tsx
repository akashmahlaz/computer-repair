"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  ShoppingCart, 
  ArrowRight, 
  Camera, 
  FileText, 
  Car, 
  DollarSign,
  Package,
  Eye,
  Star
} from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { toast } from "sonner"
import { formatPrice } from "@/lib/currency"

interface Product {
  _id: string
  name: string
  slug: string
  brand: string
  price: number
  images: string[]
  stock: number
  rating?: number
}

interface ServiceCard {
  id: string
  type: "service"
  title: string
  description: string
  icon: "camera" | "file" | "car" | "dollar"
  href: string
  color: string
  bgGradient: string
}

const serviceCards: ServiceCard[] = [
  {
    id: "cctv",
    type: "service",
    title: "CCTV Cameras",
    description: "Professional installation & monitoring systems",
    icon: "camera",
    href: "/services/cctv",
    color: "text-blue-600",
    bgGradient: "from-blue-500/10 to-blue-600/5"
  },
  {
    id: "csc",
    type: "service",
    title: "CSC Services",
    description: "Common Service Center - Government services",
    icon: "file",
    href: "/services/csc",
    color: "text-green-600",
    bgGradient: "from-green-500/10 to-green-600/5"
  },
  {
    id: "insurance",
    type: "service",
    title: "Vehicle Insurance",
    description: "All vehicles insurance services available",
    icon: "car",
    href: "/services/vehicle-insurance",
    color: "text-orange-600",
    bgGradient: "from-orange-500/10 to-orange-600/5"
  },
  {
    id: "money-transfer",
    type: "service",
    title: "Money Transfer",
    description: "Western Union & MoneyGram services",
    icon: "dollar",
    href: "/services/money-transfer",
    color: "text-purple-600",
    bgGradient: "from-purple-500/10 to-purple-600/5"
  }
]

const iconMap = {
  camera: Camera,
  file: FileText,
  car: Car,
  dollar: DollarSign
}

export function DynamicShowcase() {
  const { addItem } = useCartStore()
  const [items, setItems] = useState<Array<Product | ServiceCard>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMixedItems()
  }, [])

  const fetchMixedItems = async () => {
    try {
      // Fetch random products
      const response = await fetch("/api/products?limit=4&status=active")
      const data = await response.json()
      
      if (response.ok && data.products) {
        // Mix products and services randomly
        const products = data.products.slice(0, 4)
        const mixed = [...products, ...serviceCards].sort(() => Math.random() - 0.5).slice(0, 8)
        setItems(mixed)
      } else {
        // If no products, show only services
        setItems(serviceCards)
      }
    } catch (error) {
      console.error("Error fetching items:", error)
      setItems(serviceCards)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/placeholder.jpg",
      brand: product.brand,
      category: "product"
    })
    toast.success(`${product.name} added to cart!`)
  }

  const handleBuyNow = (product: Product) => {
    handleAddToCart(product)
    window.location.href = "/checkout"
  }

  const isProduct = (item: Product | ServiceCard): item is Product => {
    return "_id" in item
  }

  if (loading) {
    return (
      <section className="py-12 bg-gradient-to-b from-secondary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-primary mb-4"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gradient-to-b from-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm font-medium">
            <Package className="w-3 h-3 mr-1 inline" />
            Products & Services
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quality products and professional services - all in one place
          </p>
        </div>

        {/* Mixed Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            if (isProduct(item)) {
              // Product Card
              return (
                <Card 
                  key={item._id} 
                  className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 overflow-hidden"
                >
                  <div className="relative">
                    <div className="aspect-square bg-gradient-to-br from-secondary/30 to-secondary/10 overflow-hidden">
                      {item.images[0] ? (
                        <img 
                          src={item.images[0]} 
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl opacity-30">
                          📦
                        </div>
                      )}
                    </div>
                    <Badge className="absolute top-3 left-3 bg-primary shadow-lg">
                      Product
                    </Badge>
                    {item.rating && (
                      <Badge variant="secondary" className="absolute top-3 right-3 shadow-lg">
                        <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400 inline" />
                        {item.rating.toFixed(1)}
                      </Badge>
                    )}
                  </div>
                  
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <Link href={`/products/${item.slug}`}>
                        <h3 className="font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors min-h-12">
                          {item.name}
                        </h3>
                      </Link>
                      
                      <Badge variant="outline" className="text-xs">
                        {item.brand}
                      </Badge>
                      
                      <div className="text-2xl font-bold text-primary">
                        {formatPrice(item.price)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <Button 
                          size="sm"
                          variant="outline"
                          onClick={() => handleBuyNow(item)}
                          disabled={item.stock === 0}
                          className="gap-1"
                        >
                          <ShoppingCart className="w-3 h-3" />
                          Buy Now
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleAddToCart(item)}
                          disabled={item.stock === 0}
                          className="gap-1"
                        >
                          Add Cart
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            } else {
              // Service Card
              const ServiceIcon = iconMap[item.icon]
              return (
                <Card 
                  key={item.id}
                  className={`group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary overflow-hidden bg-gradient-to-br ${item.bgGradient}`}
                >
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex-1 space-y-4">
                      <div className={`w-14 h-14 rounded-2xl bg-white shadow-lg flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                        <ServiceIcon className="w-8 h-8" />
                      </div>
                      
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          Service
                        </Badge>
                        <h3 className="font-bold text-xl text-foreground mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full mt-4 gap-2 group-hover:scale-105 transition-transform"
                      variant="outline"
                    >
                      <Link href={item.href} className="flex items-center justify-center w-full">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            }
          })}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 flex gap-4 justify-center">
          <Button size="lg" className="px-8">
            <Link href="/products" className="flex items-center">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="px-8">
            <Link href="/services" className="flex items-center">
              All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
