"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { ShoppingCart } from "lucide-react"
import { useCartStore } from "@/store/cart"
import { toast } from "react-hot-toast"

interface Product {
  _id: string
  name: string
  description: string
  price: number
  brand: string
  category: string
  stock: number
  images: string[]
  featured?: boolean
}

export default function ProductsPage() {
  const { addItem } = useCartStore()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch('/api/products')
        const data = await response.json()
        setProducts(data.products || [])
      } catch (error) {
        console.error('Error:', error)
        toast.error('Failed to load products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '/placeholder.png',
      brand: product.brand,
      category: product.category
    })
    toast.success(`${product.name} added to cart!`)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product._id}>
              <CardContent className="p-6">
                <div className="aspect-square bg-gray-100 mb-4 rounded flex items-center justify-center">
                  {product.images[0] ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover rounded" />
                  ) : (
                    <span className="text-6xl"></span>
                  )}
                </div>
                <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
                <p className="text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-2xl font-bold">${product.price}</p>
                  {product.stock > 0 ? (
                    <Badge variant="success">In Stock</Badge>
                  ) : (
                    <Badge variant="danger">Out of Stock</Badge>
                  )}
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
