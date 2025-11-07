"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { 
  ShoppingCart, 
  LayoutGrid, 
  List, 
  SlidersHorizontal, 
  Search,
  Star,
  X,
  Zap
} from "lucide-react"
import { useCartStore } from "@/store/cart"
import { useSettings } from "@/lib/settings-context"
import { toast } from "sonner"
import Image from "next/image"
import Link from "next/link"
import { formatPrice } from "@/lib/currency"

interface Product {
  _id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice?: number
  brand: string
  category: string
  stock: number
  images: string[]
  featured?: boolean
  trending?: boolean
  rating?: number
  reviewCount?: number
}

export default function ProductsPage() {
  const { addItem } = useCartStore()
  const { settings } = useSettings()
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  
  // Filters and UI state
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedBrand, setSelectedBrand] = useState("all")
  const [sortBy, setSortBy] = useState("default")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [showFilters, setShowFilters] = useState(false)
  
  // Derived data
  const [categories, setCategories] = useState<string[]>([])
  const [brands, setBrands] = useState<string[]>([])

  async function fetchProducts() {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      const loadedProducts = data.products || []
      setProducts(loadedProducts)
      
      // Extract unique categories and brands
      const uniqueCategories = Array.from(new Set(loadedProducts.map((p: Product) => p.category)))
      const uniqueBrands = Array.from(new Set(loadedProducts.map((p: Product) => p.brand)))
      setCategories(uniqueCategories as string[])
      setBrands(uniqueBrands as string[])
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    function applyFilters() {
      let result = [...products]

      // Search filter
      if (searchQuery) {
        result = result.filter(product =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.brand.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }

      // Category filter
      if (selectedCategory !== "all") {
        result = result.filter(product => product.category === selectedCategory)
      }

      // Brand filter
      if (selectedBrand !== "all") {
        result = result.filter(product => product.brand === selectedBrand)
      }

      // Price range filter
      result = result.filter(product => 
        product.price >= priceRange[0] && product.price <= priceRange[1]
      )

      // Sort
      switch (sortBy) {
        case "price-low":
          result.sort((a, b) => a.price - b.price)
          break
        case "price-high":
          result.sort((a, b) => b.price - a.price)
          break
        case "name-az":
          result.sort((a, b) => a.name.localeCompare(b.name))
          break
        case "name-za":
          result.sort((a, b) => b.name.localeCompare(a.name))
          break
        case "featured":
          result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
          break
        case "trending":
          result.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0))
          break
      }

      setFilteredProducts(result)
    }
    
    applyFilters()
  }, [products, searchQuery, selectedCategory, selectedBrand, priceRange, sortBy])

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

  const handleBuyNow = (product: Product, e: React.MouseEvent) => {
    e.preventDefault()
    handleAddToCart(product)
    router.push("/checkout")
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setSelectedBrand("all")
    setPriceRange([0, 5000])
    setSortBy("default")
  }

  const activeFiltersCount = [
    searchQuery !== "",
    selectedCategory !== "all",
    selectedBrand !== "all",
    priceRange[0] !== 0 || priceRange[1] !== 5000,
  ].filter(Boolean).length

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-primary mb-6"></div>
                <p className="text-xl text-muted-foreground">Loading products...</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
      
      <div className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-black mb-2 text-gray-900 dark:text-white">Our Products</h1>
            <p className="text-muted-foreground text-lg">Discover our wide range of quality tech products</p>
          </div>

          {/* Search and View Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-white dark:bg-gray-800"
              />
            </div>
          
            <div className="flex gap-2">
              <Button
                variant={showFilters ? "default" : "outline"}
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-1">{activeFiltersCount}</Badge>
                )}
              </Button>
              
              <div className="flex border rounded-lg bg-white dark:bg-gray-800">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <Card className="mb-6 bg-white dark:bg-gray-800">
              <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Category Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category</label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Brand Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Brand</label>
                  <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      {brands.map(brand => (
                        <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Sort By */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="name-az">Name: A-Z</SelectItem>
                      <SelectItem value="name-za">Name: Z-A</SelectItem>
                      <SelectItem value="featured">Featured First</SelectItem>
                      <SelectItem value="trending">Trending First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div className="space-y-2">
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}
                  </p>
                  <Slider
                    min={0}
                    max={5000}
                    step={50}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="mt-2"
                  />
                </div>
              </div>

              {activeFiltersCount > 0 && (
                <div className="mt-4 pt-4 border-t flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} applied
                  </p>
                  <Button variant="outline" size="sm" onClick={clearFilters} className="gap-2">
                    <X className="h-4 w-4" />
                    Clear All
                  </Button>
                </div>
              )}
              </CardContent>
            </Card>
          )}

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <Card className="bg-white dark:bg-gray-800">
              <CardContent className="py-16 text-center">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-bold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search query
                </p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "grid grid-cols-1 gap-4"
          }>
            {filteredProducts.map((product) => (
              <Link key={product._id} href={`/products/${product.slug}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                  <CardContent className="p-0">
                    {/* Product Image */}
                    <div className="relative aspect-square bg-gray-100 dark:bg-gray-900 overflow-hidden">
                      {product.images[0] ? (
                        <Image 
                          src={product.images[0]} 
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                          <ShoppingCart className="w-12 h-12" />
                        </div>
                      )}
                      
                      {/* Badges */}
                      <div className="absolute top-2 left-2 flex flex-col gap-1.5">
                        {product.featured && (
                          <Badge className="bg-yellow-500 text-xs">
                            <Star className="w-3 h-3 mr-1" />
                            Featured
                          </Badge>
                        )}
                        {product.comparePrice && product.comparePrice > product.price && (
                          <Badge variant="destructive" className="text-xs">
                            -{Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
                          </Badge>
                        )}
                      </div>

                      {/* Stock Badge */}
                      {product.stock === 0 && (
                        <Badge variant="destructive" className="absolute top-2 right-2 text-xs">
                          Out of Stock
                        </Badge>
                      )}
                      
                      {/* Image Count Indicator */}
                      {product.images.length > 1 && (
                        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                          <span>{product.images.length}</span>
                          <span>photos</span>
                        </div>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{product.brand}</Badge>
                      </div>
                      
                      <h3 className="font-bold text-base mb-1 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {product.name}
                      </h3>
                      
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      {/* Rating */}
                      {product.rating && (
                        <div className="flex items-center gap-1.5 mb-3">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(product.rating!)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                          {product.reviewCount && (
                            <span className="text-xs text-muted-foreground">
                              ({product.reviewCount})
                            </span>
                          )}
                        </div>
                      )}

                      {/* Price and Action */}
                      <div className="flex flex-col gap-2 pt-3 border-t">
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-bold text-gray-900 dark:text-white">
                            {formatPrice(product.price, settings.currencySymbol)}
                          </span>
                          {product.comparePrice && product.comparePrice > product.price && (
                            <span className="text-sm text-gray-500 line-through">
                              {formatPrice(product.comparePrice, settings.currencySymbol)}
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            size="sm"
                            onClick={(e) => {
                              e.preventDefault()
                              handleAddToCart(product)
                            }}
                            disabled={product.stock === 0}
                            variant="outline"
                            className="flex-1 gap-1"
                          >
                            <ShoppingCart className="w-3.5 h-3.5" />
                            Add
                          </Button>
                          <Button 
                            size="sm"
                            onClick={(e) => handleBuyNow(product, e)}
                            disabled={product.stock === 0}
                            className="flex-1 gap-1 bg-gradient-to-r from-primary to-primary/80"
                          >
                            <Zap className="w-3.5 h-3.5" />
                            Buy Now
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
        </div>
      </div>
    </main>
  )
}
