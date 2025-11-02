"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ShoppingCart,
  Heart,
  Share2,
  Star,
  Check,
  Truck,
  Shield,
  RefreshCw,
  Package,
  Clock,
  CreditCard,
  ChevronRight,
  Zap,
  Award,
  TrendingUp,
  Users,
  MessageCircle,
  ArrowLeft
} from "lucide-react"
import { useCartStore } from "@/store/cart"
import { toast } from "sonner"
import Link from "next/link"
import Image from "next/image"

interface Product {
  _id: string
  name: string
  slug: string
  description: string
  brand: string
  category: string
  price: number
  comparePrice?: number
  images: string[]
  videos?: string[]
  sku: string
  stock: number
  rating?: number
  reviewCount?: number
  specifications?: Record<string, string>
  features?: string[]
  tags?: string[]
  status: string
  featured: boolean
  trending: boolean
  seoTitle?: string
  seoDescription?: string
  createdAt: string
}

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addItem } = useCartStore()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [wishlist, setWishlist] = useState(false)

  useEffect(() => {
    if (params.slug) {
      fetchProduct(params.slug as string)
    }
  }, [params.slug])

  const fetchProduct = async (slug: string) => {
    try {
      const response = await fetch(`/api/products?slug=${slug}`)
      const data = await response.json()
      
      if (response.ok && data.products.length > 0) {
        setProduct(data.products[0])
      } else {
        toast.error("Product not found")
        router.push("/products")
      }
    } catch (error) {
      console.error("Error fetching product:", error)
      toast.error("Failed to load product")
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    
    // Add the product with quantity
    const existingItem = useCartStore.getState().getItem(product._id)
    
    if (existingItem) {
      // Update quantity if item exists
      useCartStore.getState().updateQuantity(product._id, existingItem.quantity + quantity)
    } else {
      // Add new item with initial quantity
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: product._id,
          name: product.name,
          price: product.price,
          image: product.images[0] || "/placeholder.jpg",
          brand: product.brand,
          category: product.category
        })
      }
    }
    
    toast.success(`${quantity} x ${product.name} added to cart!`)
  }

  const handleBuyNow = () => {
    if (!product) return
    handleAddToCart()
    router.push("/checkout")
  }

  const toggleWishlist = () => {
    setWishlist(!wishlist)
    toast.success(wishlist ? "Removed from wishlist" : "Added to wishlist")
  }

  const shareProduct = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        })
      } catch (error) {
        toast.info("Link copied to clipboard!")
        navigator.clipboard.writeText(window.location.href)
      }
    } else {
      toast.success("Link copied to clipboard!")
      navigator.clipboard.writeText(window.location.href)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-primary mb-6"></div>
              <p className="text-xl text-muted-foreground">Loading product details...</p>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center py-16">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/products">Browse All Products</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const discount = product.comparePrice && product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-foreground transition-colors">Products</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/products?category=${product.category}`} className="hover:text-foreground transition-colors">
            {product.category}
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground font-medium">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery Section */}
          <div className="space-y-4">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              {product.featured && (
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                  <Star className="w-3 h-3 mr-1" />
                  Featured
                </Badge>
              )}
              {product.trending && (
                <Badge className="bg-gradient-to-r from-pink-500 to-purple-500">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
              )}
              {discount > 0 && (
                <Badge className="bg-gradient-to-r from-red-500 to-red-600">
                  {discount}% OFF
                </Badge>
              )}
            </div>

            {/* Main Image Carousel */}
            <div className="relative aspect-square rounded-2xl border-2 border-border overflow-hidden bg-gradient-to-br from-secondary/20 to-secondary/5 shadow-2xl">
              {product.images.length > 0 ? (
                <>
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                  {product.stock <= 5 && product.stock > 0 && (
                    <Badge variant="destructive" className="absolute top-4 right-4 shadow-lg animate-pulse">
                      Only {product.stock} left!
                    </Badge>
                  )}
                  {product.stock === 0 && (
                    <Badge variant="destructive" className="absolute top-4 right-4 shadow-lg">
                      Out of Stock
                    </Badge>
                  )}
                </>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <Package className="w-24 h-24" />
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <Carousel className="w-full">
                <CarouselContent className="-ml-2">
                  {product.images.map((image, index) => (
                    <CarouselItem key={index} className="pl-2 basis-1/4">
                      <button
                        onClick={() => setSelectedImage(index)}
                        className={`relative aspect-square rounded-lg border-2 overflow-hidden transition-all ${
                          selectedImage === index
                            ? "border-primary shadow-lg ring-2 ring-primary/20"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <Image
                          src={image}
                          alt={`${product.name} - View ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4" />
                <CarouselNext className="-right-4" />
              </Carousel>
            )}

            {/* Video Section */}
            {product.videos && product.videos.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Product Videos</h3>
                <div className="grid grid-cols-1 gap-4">
                  {product.videos.map((video, index) => (
                    <div key={index} className="aspect-video rounded-lg overflow-hidden border-2 border-border">
                      <iframe
                        src={video}
                        title={`${product.name} video ${index + 1}`}
                        className="w-full h-full"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="space-y-6">
            {/* Brand & SKU */}
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-base px-4 py-1.5">
                {product.brand}
              </Badge>
              <span className="text-sm text-muted-foreground">SKU: {product.sku}</span>
            </div>

            {/* Product Name */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
                {product.name}
              </h1>
              {product.seoDescription && (
                <p className="text-lg text-muted-foreground">{product.seoDescription}</p>
              )}
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating!)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{product.rating.toFixed(1)}</span>
                {product.reviewCount && (
                  <span className="text-muted-foreground">
                    ({product.reviewCount} {product.reviewCount === 1 ? "review" : "reviews"})
                  </span>
                )}
              </div>
            )}

            <Separator />

            {/* Price Section */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-bold text-primary">
                  ${product.price.toFixed(2)}
                </span>
                {product.comparePrice && product.comparePrice > product.price && (
                  <>
                    <span className="text-2xl line-through text-muted-foreground">
                      ${product.comparePrice.toFixed(2)}
                    </span>
                    <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-base px-3 py-1">
                      Save ${(product.comparePrice - product.price).toFixed(2)}
                    </Badge>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground">Inclusive of all taxes</p>
            </div>

            <Separator />

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-semibold">Quantity:</label>
                <div className="flex items-center gap-3 border-2 border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3"
                  >
                    -
                  </Button>
                  <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="px-3"
                  >
                    +
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.stock} available
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="gap-2 text-lg py-6 font-semibold hover:scale-105 transition-transform"
                  variant="outline"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="gap-2 text-lg py-6 font-semibold hover:scale-105 transition-transform bg-gradient-to-r from-primary to-primary/80 shadow-lg"
                >
                  <Zap className="w-5 h-5" />
                  Buy Now
                </Button>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={toggleWishlist}
                  className="flex-1 gap-2"
                >
                  <Heart className={`w-5 h-5 ${wishlist ? "fill-red-500 text-red-500" : ""}`} />
                  {wishlist ? "Saved" : "Save"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={shareProduct}
                  className="flex-1 gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </Button>
              </div>
            </div>

            <Separator />

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Key Features</h3>
                <div className="grid gap-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-2">
                <CardContent className="p-4 text-center">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-semibold">Free Delivery</p>
                  <p className="text-xs text-muted-foreground">On orders $50+</p>
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-semibold">1 Year Warranty</p>
                  <p className="text-xs text-muted-foreground">Full coverage</p>
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardContent className="p-4 text-center">
                  <RefreshCw className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-semibold">Easy Returns</p>
                  <p className="text-xs text-muted-foreground">30-day policy</p>
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardContent className="p-4 text-center">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-semibold">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">100% protected</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="description" className="text-lg py-3">Description</TabsTrigger>
            <TabsTrigger value="specifications" className="text-lg py-3">Specifications</TabsTrigger>
            <TabsTrigger value="reviews" className="text-lg py-3">Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">Product Description</h3>
                <div className="prose max-w-none">
                  <p className="text-lg leading-relaxed whitespace-pre-line">{product.description}</p>
                </div>

                {product.tags && product.tags.length > 0 && (
                  <div className="mt-8">
                    <h4 className="font-semibold mb-3">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="px-3 py-1">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specifications" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Technical Specifications</h3>
                {product.specifications && Object.keys(product.specifications).length > 0 ? (
                  <div className="grid gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="grid grid-cols-2 gap-4 py-3 border-b">
                        <span className="font-semibold">{key}</span>
                        <span className="text-muted-foreground">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No specifications available.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
                <div className="text-center py-12">
                  <MessageCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg text-muted-foreground mb-4">
                    No reviews yet. Be the first to review this product!
                  </p>
                  <Button size="lg">Write a Review</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Back Button */}
        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/products">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Products
            </Link>
          </Button>
        </div>
      </div>

      <Footer />
    </main>
  )
}
