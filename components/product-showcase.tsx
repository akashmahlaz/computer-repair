"use client"


import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart, Eye, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { toast } from "react-hot-toast"

// Sample product data - this would come from your API/database
const sampleProducts = [
  {
    id: "1",
    name: "Dell XPS 13 Laptop",
    brand: "Dell",
    category: "Laptops",
    price: 999,
    comparePrice: 1199,
    image: "/api/placeholder/300/300",
    rating: 4.8,
    reviewCount: 156,
    stock: 5,
    features: ["Intel i7", "16GB RAM", "512GB SSD"]
  },
  {
    id: "2", 
    name: "HP Pavilion Desktop",
    brand: "HP",
    category: "Desktops",
    price: 699,
    comparePrice: 799,
    image: "/api/placeholder/300/300",
    rating: 4.6,
    reviewCount: 89,
    stock: 8,
    features: ["AMD Ryzen 5", "8GB RAM", "256GB SSD"]
  },
  {
    id: "3",
    name: "ASUS ROG Gaming PC",
    brand: "ASUS",
    category: "Gaming PCs", 
    price: 1499,
    comparePrice: 1699,
    image: "/api/placeholder/300/300",
    rating: 4.9,
    reviewCount: 234,
    stock: 3,
    features: ["RTX 4060", "Intel i5", "16GB RAM"]
  },
  {
    id: "4",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "Laptops",
    price: 1199,
    image: "/api/placeholder/300/300",
    rating: 4.7,
    reviewCount: 445,
    stock: 12,
    features: ["M2 Chip", "8GB RAM", "256GB SSD"]
  },
  {
    id: "5",
    name: "Lenovo ThinkPad X1",
    brand: "Lenovo", 
    category: "Business Laptops",
    price: 1399,
    comparePrice: 1599,
    image: "/api/placeholder/300/300",
    rating: 4.5,
    reviewCount: 178,
    stock: 6,
    features: ["Intel i7", "32GB RAM", "1TB SSD"]
  },
  {
    id: "6",
    name: "Custom Gaming Build",
    brand: "Sunny's Custom",
    category: "Custom PCs",
    price: 2299,
    image: "/api/placeholder/300/300", 
    rating: 5.0,
    reviewCount: 67,
    stock: 1,
    features: ["RTX 4080", "Intel i9", "32GB RAM"]
  }
]

const brandLogos = {
  "Dell": "🖥️",
  "HP": "🖨️", 
  "ASUS": "⚡",
  "Apple": "🍎",
  "Lenovo": "💼",
  "Sunny's Custom": "🔧"
}

export function ProductShowcase() {
  const { addItem } = useCartStore()
  const featuredProducts = sampleProducts.slice(0, 4)

  const handleAddToCart = (product: typeof sampleProducts[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: product.brand,
      category: product.category
    })
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Premium Products
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of laptops, desktops, and custom builds. 
            All products come with Sunny&apos;s quality guarantee and expert setup.
          </p>
        </div>

        {/* Featured Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative">
                {/* Product Image */}
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-4xl">{brandLogos[product.brand as keyof typeof brandLogos]}</div>
                </div>
                
                {/* Discount Badge */}
                {product.comparePrice && (
                  <Badge className="absolute top-2 left-2 bg-red-500">
                    Save ${product.comparePrice - product.price}
                  </Badge>
                )}
                
                {/* Quick Actions */}
                <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="secondary" className="h-8 w-8 p-0" asChild>
                    <Link href={`/products/${product.id}`}>
                      <Eye className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                
                {/* Stock Indicator */}
                {product.stock <= 5 && (
                  <Badge variant="destructive" className="absolute bottom-2 left-2">
                    Only {product.stock} left
                  </Badge>
                )}
              </div>
              
              <CardContent className="p-4">
                <div className="space-y-3">
                  {/* Brand & Category */}
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {product.brand}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating}</span>
                      <span className="text-muted-foreground">({product.reviewCount})</span>
                    </div>
                  </div>
                  
                  {/* Product Name */}
                  <h3 className="font-semibold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                    {product.features.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{product.features.length - 2} more
                      </Badge>
                    )}
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">
                      ${product.price}
                    </span>
                    {product.comparePrice && (
                      <span className="text-sm line-through text-muted-foreground">
                        ${product.comparePrice}
                      </span>
                    )}
                  </div>
                  
                  {/* Add to Cart Button */}
                  <Button 
                    className="w-full gap-2" 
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

        {/* Brand Showcase */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8">Shop by Brand</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(brandLogos).map(([brand, logo]) => (
              <Link 
                key={brand}
                href={`/products?brand=${brand}`}
                className="group flex flex-col items-center p-4 border rounded-lg hover:border-primary transition-colors"
              >
                <div className="text-3xl mb-2">{logo}</div>
                <span className="text-sm font-medium group-hover:text-primary transition-colors">
                  {brand}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button size="lg" asChild>
            <Link href="/products">
              View All Products
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}