"use client"

import { useState, useEffect, useCallback } from "react"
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
  ChevronRight,
  Zap,
  MessageCircle,
  ArrowLeft,
  CreditCard,
  TrendingUp
} from "lucide-react"
import { useCartStore } from "@/store/cart"
import { useSettings } from "@/lib/settings-context"
import { toast } from "sonner"
import Link from "next/link"
import Image from "next/image"
import { formatPrice } from "@/lib/currency"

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
  freeShipping?: boolean
  shippingCost?: number
  seoTitle?: string
  seoDescription?: string
  hasVariants: boolean
  defaultVariant?: string
  variants?: Array<{
    name: string
    sku: string
    price: number
    comparePrice?: number
    stock: number
    images: string[]
    attributes: Record<string, string>
    status: "active" | "inactive" | "out-of-stock"
  }>
  createdAt: string
}

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { addItem } = useCartStore()
  const { settings } = useSettings()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [wishlist, setWishlist] = useState(false)
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null)

  const fetchProduct = useCallback(async (slug: string) => {
    try {
      const response = await fetch(`/api/products?slug=${slug}`)
      const data = await response.json()
      
      if (response.ok && data.products.length > 0) {
        const loadedProduct = data.products[0]
        setProduct(loadedProduct)
        
        // Set default variant if product has variants
        if (loadedProduct.hasVariants && loadedProduct.defaultVariant) {
          setSelectedVariant(loadedProduct.defaultVariant)
        }
      } else {
        toast.error("Product not found")
        router.push("/products")
      }
    } catch {
      toast.error("Failed to load product")
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => {
    if (params.slug) {
      fetchProduct(params.slug as string)
    }
  }, [params.slug, fetchProduct])

  const handleAddToCart = () => {
    if (!product) return
    
    let currentPrice = product.price
    let currentStock = product.stock
    let currentImage = product.images[0] || "/placeholder.jpg"
    let variantInfo: { variantSku?: string; variantName?: string } = {}

    // Use variant data if variants are enabled
    if (product.hasVariants && selectedVariant && product.variants) {
      const variant = product.variants.find((v) => v.sku === selectedVariant)
      if (variant) {
        currentPrice = variant.price
        currentStock = variant.stock
        currentImage = variant.images[0] || product.images[0] || "/placeholder.jpg"
        variantInfo = {
          variantSku: variant.sku,
          variantName: variant.name,
        }
      }
    }

    if (currentStock === 0) {
      toast.error("This item is out of stock")
      return
    }

    if (quantity > currentStock) {
      toast.error(`Only ${currentStock} available`)
      return
    }

    // Add the product with quantity and variant info
    const existingItem = useCartStore.getState().getItem(product._id)
    
    if (existingItem && existingItem.variantSku === variantInfo.variantSku) {
      // Update quantity if same variant exists
      useCartStore.getState().updateQuantity(product._id, existingItem.quantity + quantity)
    } else {
      // Add new item with initial quantity
      addItem({
        id: product._id,
        name: product.name,
        price: currentPrice,
        image: currentImage,
        brand: product.brand,
        category: product.category,
        freeShipping: product.freeShipping,
        shippingCost: product.shippingCost || 50,
        ...variantInfo,
      }, quantity)
    }
    
    const itemLabel = variantInfo.variantName 
      ? `${product.name} (${variantInfo.variantName})`
      : product.name
    toast.success(`${quantity} x ${itemLabel} added to cart!`)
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
            <p className="text-muted-foreground mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
            <Button>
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
            <div className="relative">
              <Carousel 
                className="w-full"
                opts={{
                  align: "start",
                  loop: true,
                }}
                setApi={(api) => {
                  if (!api) return
                  api.on("select", () => {
                    setSelectedImage(api.selectedScrollSnap())
                  })
                }}
              >
                <CarouselContent>
                  {product.images.length > 0 ? (
                    product.images.map((image, index) => (
                      <CarouselItem key={index}>
                        <div className="relative aspect-square rounded-2xl border-2 border-border overflow-hidden bg-linear-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-2xl">
                          <Image
                            src={image}
                            alt={`${product.name} - View ${index + 1}`}
                            fill
                            className="object-cover"
                            priority={index === 0}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                          />
                          {product.stock <= 5 && product.stock > 0 && index === 0 && (
                            <Badge variant="destructive" className="absolute top-4 right-4 shadow-lg animate-pulse">
                              Only {product.stock} left!
                            </Badge>
                          )}
                          {product.stock === 0 && index === 0 && (
                            <Badge variant="destructive" className="absolute top-4 right-4 shadow-lg">
                              Out of Stock
                            </Badge>
                          )}
                          
                          {/* Image counter */}
                          <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-sm px-3 py-1.5 rounded-full">
                            {index + 1} / {product.images.length}
                          </div>
                        </div>
                      </CarouselItem>
                    ))
                  ) : (
                    <CarouselItem>
                      <div className="relative aspect-square rounded-2xl border-2 border-border overflow-hidden bg-linear-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-2xl">
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                          <Package className="w-24 h-24" />
                        </div>
                      </div>
                    </CarouselItem>
                  )}
                </CarouselContent>
                {product.images.length > 1 && (
                  <>
                    <CarouselPrevious className="left-4 bg-white/90 dark:bg-black/90 hover:bg-white dark:hover:bg-black" />
                    <CarouselNext className="right-4 bg-white/90 dark:bg-black/90 hover:bg-white dark:hover:bg-black" />
                  </>
                )}
              </Carousel>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="grid grid-cols-5 gap-2 mt-4">
                  {product.images.slice(0, 5).map((image, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedImage(index)
                        // Note: You would need to implement carousel navigation to specific slide here
                      }}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index
                          ? "border-blue-600 ring-2 ring-blue-200 dark:ring-blue-800"
                          : "border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500"
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`Thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="20vw"
                      />
                    </button>
                  ))}
                  {product.images.length > 5 && (
                    <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <span className="text-sm font-semibold text-muted-foreground">
                        +{product.images.length - 5}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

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

            {/* Variant Selector */}
            {product.hasVariants && product.variants && product.variants.length > 0 && (
              <>
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Select Variant:</label>
                  <div className="grid grid-cols-1 gap-3">
                    {product.variants
                      .filter((v) => v.status === "active")
                      .map((variant) => {
                        const isSelected = selectedVariant === variant.sku
                        const isOutOfStock = variant.stock === 0
                        
                        return (
                          <button
                            key={variant.sku}
                            onClick={() => {
                              if (!isOutOfStock) {
                                setSelectedVariant(variant.sku)
                                setQuantity(1)
                              }
                            }}
                            disabled={isOutOfStock}
                            className={`relative p-4 rounded-lg border-2 text-left transition-all ${
                              isSelected
                                ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                                : isOutOfStock
                                ? "border-border bg-muted/30 opacity-50 cursor-not-allowed"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <div className="font-semibold text-lg mb-1">{variant.name}</div>
                                <div className="flex items-center gap-3 mb-2">
                                  <span className="text-2xl font-bold text-primary">
                                    {formatPrice(variant.price, settings.currencySymbol)}
                                  </span>
                                  {variant.comparePrice && variant.comparePrice > variant.price && (
                                    <span className="text-sm line-through text-muted-foreground">
                                      {formatPrice(variant.comparePrice, settings.currencySymbol)}
                                    </span>
                                  )}
                                </div>
                                {Object.keys(variant.attributes).length > 0 && (
                                  <div className="flex flex-wrap gap-1.5">
                                    {Object.entries(variant.attributes).map(([key, value]) => (
                                      <Badge key={key} variant="secondary" className="text-xs">
                                        {key}: {value}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                                <div className="mt-2 text-sm text-muted-foreground">
                                  {isOutOfStock ? "Out of stock" : `${variant.stock} available`}
                                </div>
                              </div>
                              {variant.images[0] && (
                                <div className="relative w-20 h-20 rounded-md overflow-hidden border-2 border-border flex-shrink-0">
                                  <Image
                                    src={variant.images[0]}
                                    alt={variant.name}
                                    fill
                                    className="object-cover"
                                    sizes="80px"
                                  />
                                </div>
                              )}
                            </div>
                            {isSelected && (
                              <div className="absolute top-2 right-2">
                                <Badge className="bg-primary">Selected</Badge>
                              </div>
                            )}
                          </button>
                        )
                      })}
                  </div>
                </div>
                <Separator />
              </>
            )}

            {/* Price Section */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-bold text-primary">
                  {formatPrice((() => {
                    if (product.hasVariants && selectedVariant && product.variants) {
                      const variant = product.variants.find((v) => v.sku === selectedVariant)
                      return variant ? variant.price : product.price
                    }
                    return product.price
                  })(), settings.currencySymbol)}
                </span>
                {(() => {
                  let currentPrice = product.price
                  let currentComparePrice = product.comparePrice
                  
                  if (product.hasVariants && selectedVariant && product.variants) {
                    const variant = product.variants.find((v) => v.sku === selectedVariant)
                    if (variant) {
                      currentPrice = variant.price
                      currentComparePrice = variant.comparePrice
                    }
                  }
                  
                  return currentComparePrice && currentComparePrice > currentPrice ? (
                    <>
                      <span className="text-2xl line-through text-muted-foreground">
                        {formatPrice(currentComparePrice, settings.currencySymbol)}
                      </span>
                      <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-base px-3 py-1">
                        Save {formatPrice(currentComparePrice - currentPrice, settings.currencySymbol)}
                      </Badge>
                    </>
                  ) : null
                })()}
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
                    onClick={() => {
                      const maxStock = (() => {
                        if (product.hasVariants && selectedVariant && product.variants) {
                          const variant = product.variants.find((v) => v.sku === selectedVariant)
                          return variant ? variant.stock : product.stock
                        }
                        return product.stock
                      })()
                      setQuantity(Math.min(maxStock, quantity + 1))
                    }}
                    disabled={(() => {
                      const maxStock = (() => {
                        if (product.hasVariants && selectedVariant && product.variants) {
                          const variant = product.variants.find((v) => v.sku === selectedVariant)
                          return variant ? variant.stock : product.stock
                        }
                        return product.stock
                      })()
                      return quantity >= maxStock
                    })()}
                    className="px-3"
                  >
                    +
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {(() => {
                    if (product.hasVariants && selectedVariant && product.variants) {
                      const variant = product.variants.find((v) => v.sku === selectedVariant)
                      return variant ? `${variant.stock} available` : `${product.stock} available`
                    }
                    return `${product.stock} available`
                  })()}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={(() => {
                    if (product.hasVariants) {
                      if (!selectedVariant) return true
                      if (product.variants) {
                        const variant = product.variants.find((v) => v.sku === selectedVariant)
                        return variant ? variant.stock === 0 : true
                      }
                      return true
                    }
                    return product.stock === 0
                  })()}
                  className="gap-2 text-lg py-6 font-semibold hover:scale-105 transition-transform"
                  variant="outline"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  onClick={handleBuyNow}
                  disabled={(() => {
                    if (product.hasVariants) {
                      if (!selectedVariant) return true
                      if (product.variants) {
                        const variant = product.variants.find((v) => v.sku === selectedVariant)
                        return variant ? variant.stock === 0 : true
                      }
                      return true
                    }
                    return product.stock === 0
                  })()}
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
        <div className="mb-16">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
              <TabsTrigger value="description" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                Description
              </TabsTrigger>
              <TabsTrigger value="specifications" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                Specifications
              </TabsTrigger>
              <TabsTrigger value="reviews" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
                Reviews
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="description" className="mt-6">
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
            
            <TabsContent value="specifications" className="mt-6">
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
            
            <TabsContent value="reviews" className="mt-6">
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
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Button variant="outline" size="lg">
            <Link href="/products" className="flex items-center">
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
