"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Input } from "@/components/mobile"
import { 
  Minus, 
  Plus, 
  Trash2, 
  ShoppingBag, 
  ArrowLeft, 
  CreditCard,
  ShieldCheck,
  Truck
} from "lucide-react"
import Link from "next/link"
import { useCartStore } from "@/store/cart"
import { useSettings } from "@/lib/settings-context"
import { toast } from "sonner"
import { formatPrice } from "@/lib/currency"

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, clearCart, itemCount } = useCartStore()
  const { settings } = useSettings()

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return
    updateQuantity(productId, newQuantity)
  }

  const handleRemoveItem = (productId: string, productName: string) => {
    removeItem(productId)
    toast.success(`${productName} removed from cart`)
  }

  const threshold = settings.freeShippingThreshold || 5000
  const shipping = itemCount > 0 ? (total > threshold ? 0 : 50) : 0
  const taxRate = settings.taxRate || 18
  const tax = total * (taxRate / 100)
  const finalTotal = total + shipping + tax

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
              <p className="text-muted-foreground">
                Looks like you haven&apos;t added anything to your cart yet.
              </p>
            </div>
            <Button size="lg">
              <Link href="/products" className="flex items-center">
                <ShoppingBag className="w-4 h-4 mr-2" />
                Continue Shopping
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm">
            <Link href="/products" className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <p className="text-gray-600">
              {itemCount} item{itemCount !== 1 ? 's' : ''} in your cart
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-8 h-8 text-gray-400" />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="outline">{item.brand}</Badge>
                            <Badge variant="secondary">{item.category}</Badge>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id, item.name)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-primary">
                          {formatPrice(item.price, settings.currencySymbol)}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <Input
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                            className="w-20 text-center"
                            min="1"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        Subtotal: {formatPrice(item.price * item.quantity, settings.currencySymbol)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Clear Cart Button */}
            <div className="flex justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  clearCart()
                  toast.success("Cart cleared")
                }}
                className="text-destructive hover:text-destructive"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear Cart
              </Button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal ({itemCount} items)</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {shipping === 0 ? (
                        <Badge variant="secondary">FREE</Badge>
                      ) : (
                        formatPrice(shipping, settings.currencySymbol)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>{settings.taxLabel || 'Tax'} ({taxRate}%)</span>
                    <span>{formatPrice(tax, settings.currencySymbol)}</span>
                  </div>
                  <div className="border-t-2 border-gray-200 my-3"></div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatPrice(finalTotal, settings.currencySymbol)}</span>
                  </div>
                </div>

                {total < threshold && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 text-sm text-blue-700">
                      <Truck className="w-4 h-4" />
                      Add {formatPrice(threshold - total, settings.currencySymbol)} more for free shipping!
                    </div>
                  </div>
                )}

                <Button className="w-full" size="lg">
                  <Link href="/checkout" className="flex items-center justify-center w-full">
                    <ShieldCheck className="w-4 h-4 mr-2" />
                    Secure Checkout
                  </Link>
                </Button>

                <div className="text-center text-xs text-gray-600">
                  <div className="flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Secure SSL encrypted payment
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">Secure Payment</div>
                      <div className="text-muted-foreground">SSL encrypted checkout</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Truck className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">Fast Delivery</div>
                      <div className="text-muted-foreground">Free shipping over $100</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">Expert Support</div>
                      <div className="text-muted-foreground">Sunny&apos;s team help</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}