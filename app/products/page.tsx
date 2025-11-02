"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Star, 
  ShoppingCart, 
  Heart, 
  Eye,
  SlidersHorizontal
} from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { toast } from "react-hot-toast"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

// Extended sample data
const allProducts = [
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
    features: ["Intel i7", "16GB RAM", "512GB SSD"],
    inStock: true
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
    features: ["AMD Ryzen 5", "8GB RAM", "256GB SSD"],
    inStock: true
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
    features: ["RTX 4060", "Intel i5", "16GB RAM"],
    inStock: true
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
    features: ["M2 Chip", "8GB RAM", "256GB SSD"],
    inStock: true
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
    features: ["Intel i7", "32GB RAM", "1TB SSD"],
    inStock: true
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
    features: ["RTX 4080", "Intel i9", "32GB RAM"],
    inStock: true
  },
  {
    id: "7",
    name: "HP EliteBook 840",
    brand: "HP",
    category: "Business Laptops",
    price: 1599,
    image: "/api/placeholder/300/300",
    rating: 4.4,
    reviewCount: 123,
    stock: 0,
    features: ["Intel i7", "16GB RAM", "512GB SSD"],
    inStock: false
  },
  {
    id: "8",
    name: "Dell Inspiron Desktop",
    brand: "Dell",
    category: "Desktops",
    price: 549,
    comparePrice: 649,
    image: "/api/placeholder/300/300",
    rating: 4.2,
    reviewCount: 98,
    stock: 15,
    features: ["Intel i3", "8GB RAM", "256GB SSD"],
    inStock: true
  }
]

const brands = ["All", "Dell", "HP", "ASUS", "Apple", "Lenovo", "Sunny's Custom"]
const categories = ["All", "Laptops", "Desktops", "Gaming PCs", "Business Laptops", "Custom PCs"]

const brandLogos: Record<string, string> = {
  "Dell": "🖥️",
  "HP": "🖨️", 
  "ASUS": "⚡",
  "Apple": "🍎",
  "Lenovo": "💼",
  "Sunny's Custom": "🔧"
}

export default function ProductsPage() {
  const { addItem } = useCartStore()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrand, setSelectedBrand] = useState("All")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState([0, 3000])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Filter products
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesStock = !inStockOnly || product.inStock

    return matchesSearch && matchesBrand && matchesCategory && matchesPrice && matchesStock
  })

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  const handleAddToCart = (product: typeof allProducts[0]) => {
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

  const resetFilters = () => {
    setSearchTerm("")
    setSelectedBrand("All")
    setSelectedCategory("All")
    setPriceRange([0, 3000])
    setInStockOnly(false)
    setSortBy("featured")
  }

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <Label className="text-base font-semibold mb-3 block">Brand</Label>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrand === brand}
                onCheckedChange={() => setSelectedBrand(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm font-normal">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-base font-semibold mb-3 block">Category</Label>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategory === category}
                onCheckedChange={() => setSelectedCategory(category)}
              />
              <Label htmlFor={`category-${category}`} className="text-sm font-normal">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-base font-semibold mb-3 block">Price Range</Label>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={3000}
          step={50}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="in-stock"
            checked={inStockOnly}
            onCheckedChange={(checked) => setInStockOnly(checked === true)}
          />
          <Label htmlFor="in-stock">In Stock Only</Label>
        </div>
      </div>

      <Button onClick={resetFilters} variant="outline" className="w-full">
        Reset Filters
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Our Products</h1>
          <p className="text-muted-foreground">
            Discover premium computers, laptops, and tech accessories
          </p>
        </div>

        {/* Search and Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>

            {/* Mobile Filter Toggle */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden">
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters */}
          <div className="hidden md:block w-64 flex-shrink-0">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="w-4 h-4" />
                  <h3 className="font-semibold">Filters</h3>
                </div>
                <FilterContent />
              </CardContent>
            </Card>
          </div>

          {/* Products */}
          <div className="flex-1">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                Showing {sortedProducts.length} products
              </p>
            </div>

            {sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                  <Search className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search terms
                </p>
                <Button onClick={resetFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className={
                viewMode === "grid" 
                  ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "space-y-4"
              }>
                {sortedProducts.map((product) => (
                  <Card key={product.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                    {viewMode === "grid" ? (
                      <>
                        <div className="relative">
                          {/* Product Image */}
                          <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                            <div className="text-4xl">{brandLogos[product.brand]}</div>
                          </div>
                          
                          {/* Badges */}
                          <div className="absolute top-2 left-2 flex flex-col gap-2">
                            {product.comparePrice && (
                              <Badge className="bg-red-500">
                                Save ${product.comparePrice - product.price}
                              </Badge>
                            )}
                            {!product.inStock && (
                              <Badge variant="destructive">Out of Stock</Badge>
                            )}
                          </div>
                          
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
                        </div>
                        
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            {/* Brand & Rating */}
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
                              disabled={!product.inStock}
                            >
                              <ShoppingCart className="w-4 h-4" />
                              {product.inStock ? "Add to Cart" : "Out of Stock"}
                            </Button>
                          </div>
                        </CardContent>
                      </>
                    ) : (
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center flex-shrink-0 rounded">
                            <div className="text-2xl">{brandLogos[product.brand]}</div>
                          </div>

                          {/* Product Details */}
                          <div className="flex-1 space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h3 className="font-semibold text-lg">{product.name}</h3>
                                <div className="flex gap-2 mt-1">
                                  <Badge variant="outline">{product.brand}</Badge>
                                  <div className="flex items-center gap-1 text-sm">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span>{product.rating} ({product.reviewCount})</span>
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xl font-bold text-primary">
                                  ${product.price}
                                </div>
                                {product.comparePrice && (
                                  <div className="text-sm line-through text-muted-foreground">
                                    ${product.comparePrice}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1">
                              {product.features.map((feature, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                  {feature}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex gap-2 pt-2">
                              <Button 
                                onClick={() => handleAddToCart(product)}
                                disabled={!product.inStock}
                                className="gap-2"
                              >
                                <ShoppingCart className="w-4 h-4" />
                                {product.inStock ? "Add to Cart" : "Out of Stock"}
                              </Button>
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/products/${product.id}`}>
                                  <Eye className="w-4 h-4" />
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}