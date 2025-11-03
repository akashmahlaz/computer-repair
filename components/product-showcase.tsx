"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Star, ShoppingCart, Heart, Eye, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { toast } from "sonner"

interface Product {
  _id: string
  name: string
  slug: string
  brand: string
  category: string
  price: number
  comparePrice?: number
  images: string[]
  rating?: number
  reviewCount?: number
  stock: number
  features?: string[]
  featured: boolean
}

const brandLogos = {
  Apple: "🍎",
  Dell: "💻",
  HP: "🖥️",
  Lenovo: "⚡",
  ASUS: "🎮",
  MSI: "🔥",
  Acer: "🌟",
  Microsoft: "🪟"
}

export function ProductShowcase() {
  const { addItem } = useCartStore()
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [wishlist, setWishlist] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchFeaturedProducts()
  }, [])

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch("/api/products?featured=true&limit=8&status=active")
      const data = await response.json()
      
      if (response.ok) {
        setFeaturedProducts(data.products)
      }
    } catch (error) {
      console.error("Error fetching featured products:", error)
      toast.error("Failed to load products. Please try again.")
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
      category: product.category
    })
    toast.success(`${product.name} added to cart!`)
  }

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      const newWishlist = new Set(prev)
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId)
        toast.info("Removed from wishlist")
      } else {
        newWishlist.add(productId)
        toast.success("Added to wishlist")
      }
      return newWishlist
    })
  }

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-background to-secondary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-lg text-muted-foreground">Loading amazing products...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gradient-to-b from-background via-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <Badge variant="outline" className="mb-4 px-4 py-1.5 text-sm font-medium">
            <Sparkles className="w-3 h-3 mr-1 inline" />
            Premium Products
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover our carefully curated selection of laptops, desktops, and custom builds. 
            All products come with Sunny&apos;s quality guarantee and expert setup.
          </p>
        </div>

        {/* Featured Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {featuredProducts.map((product, index) => (
            <Card 
              key={product._id} 
              className="group hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 hover:border-primary/50 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative">
                {/* Product Image */}
                <div className="aspect-square bg-gradient-to-br from-secondary/30 to-secondary/10 overflow-hidden">
                  {product.images[0] ? (
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-6xl opacity-30">
                      {brandLogos[product.brand as keyof typeof brandLogos] || "🖥️"}
                    </div>
                  )}
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Discount Badge */}
                {product.comparePrice && product.comparePrice > product.price && (
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-red-600 shadow-lg px-3 py-1">
                    Save ${(product.comparePrice - product.price).toFixed(0)}
                  </Badge>
                )}
                
                {/* Quick Actions */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="h-9 w-9 p-0 shadow-lg hover:scale-110 transition-transform"
                    onClick={() => toggleWishlist(product._id)}
                  >
                    <Heart 
                      className={`w-4 h-4 transition-colors ${
                        wishlist.has(product._id) ? "fill-red-500 text-red-500" : ""
                      }`} 
                    />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="h-9 w-9 p-0 shadow-lg hover:scale-110 transition-transform"
                  >
                    <Link href={`/products/${product.slug}`} className="flex items-center justify-center h-full w-full">
                      <Eye className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                
                {/* Stock Indicator */}
                {product.stock <= 5 && product.stock > 0 && (
                  <Badge variant="warning" className="absolute bottom-3 left-3 shadow-lg animate-pulse">
                    Only {product.stock} left
                  </Badge>
                )}
                {product.stock === 0 && (
                  <Badge variant="danger" className="absolute bottom-3 left-3 shadow-lg">
                    Out of Stock
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-5">
                <div className="space-y-3">
                  {/* Brand & Rating */}
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs font-semibold">
                      {brandLogos[product.brand as keyof typeof brandLogos]} {product.brand}
                    </Badge>
                    {product.rating && (
                      <div className="flex items-center gap-1 text-sm font-medium">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{product.rating.toFixed(1)}</span>
                        {product.reviewCount && (
                          <span className="text-muted-foreground">({product.reviewCount})</span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {/* Product Name */}
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors min-h-12">
                      {product.name}
                    </h3>
                  </Link>
                  
                  {/* Features */}
                  {product.features && product.features.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5">
                          {feature}
                        </Badge>
                      ))}
                      {product.features.length > 2 && (
                        <Badge variant="secondary" className="text-xs px-2 py-0.5">
                          +{product.features.length - 2} more
                        </Badge>
                      )}
                    </div>
                  )}
                  
                  {/* Price */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-2xl font-bold text-primary">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.comparePrice && product.comparePrice > product.price && (
                      <span className="text-sm line-through text-muted-foreground">
                        ${product.comparePrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  
                  {/* Add to Cart Button */}
                  <Button 
                    className="w-full gap-2 font-semibold hover:scale-105 transition-transform" 
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {featuredProducts.length === 0 && !loading && (
          <div className="text-center py-16 animate-fade-in">
            <div className="text-6xl mb-4">🛍️</div>
            <h3 className="text-2xl font-bold mb-2">No Featured Products Yet</h3>
            <p className="text-lg text-muted-foreground mb-6">
              Check back soon for amazing deals!
            </p>
            <Button size="lg">
              <Link href="/products" className="flex items-center">Browse All Products</Link>
            </Button>
          </div>
        )}

        {/* Brand Showcase */}
        {featuredProducts.length > 0 && (
          <div className="mb-16 animate-fade-in" style={{ animationDelay: "400ms" }}>
            <h3 className="text-3xl font-bold text-center mb-8 bg-linear-to-r from-foreground to-foreground/70 bg-clip-text">
              Shop by Brand
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {Object.entries(brandLogos).map(([brand, logo]) => (
                <Link 
                  key={brand}
                  href={`/products?brand=${brand}`}
                  className="group flex flex-col items-center p-6 border-2 rounded-xl hover:border-primary hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{logo}</div>
                  <span className="text-sm font-semibold group-hover:text-primary transition-colors">
                    {brand}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        {featuredProducts.length > 0 && (
          <div className="text-center animate-fade-in" style={{ animationDelay: "500ms" }}>
            <Button size="lg" className="px-8 py-6 text-lg font-semibold hover:scale-105 transition-transform shadow-lg">
              <Link href="/products" className="flex items-center">
                View All Products
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}