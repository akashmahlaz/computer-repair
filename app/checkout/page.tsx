"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth.client"
import { useCartStore } from "@/store/cart"
import { Button } from "@/components/mobile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Input, Textarea } from "@/components/mobile"
import { Label, RadioGroup, RadioGroupItem, Checkbox } from "@/components/mobile"
import { Select, SelectOption } from "@/components/mobile"
import { toast } from "sonner"
import { CreditCard, Truck, MapPin, Loader2 } from "lucide-react"
import Image from "next/image"

export default function CheckoutPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const [loading, setLoading] = useState(false)

  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US"
  })

  const [paymentMethod, setPaymentMethod] = useState("card")
  const [deliveryMethod, setDeliveryMethod] = useState("standard")
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [agreeToTerms, setAgreeToTerms] = useState(false)

  const stateOptions: SelectOption[] = [
    { value: "CA", label: "California" },
    { value: "NY", label: "New York" },
    { value: "TX", label: "Texas" },
    { value: "FL", label: "Florida" },
    { value: "IL", label: "Illinois" },
    { value: "PA", label: "Pennsylvania" },
  ]

  const shippingCost = deliveryMethod === "express" ? 25.99 : deliveryMethod === "overnight" ? 49.99 : 9.99
  const tax = total * 0.08875 // 8.875% tax
  const finalTotal = total + shippingCost + tax

  const handleInputChange = (field: string, value: string) => {
    setShippingInfo(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      toast.error("Please sign in to place an order")
      router.push("/auth/sign-in")
      return
    }

    if (items.length === 0) {
      toast.error("Your cart is empty")
      return
    }

    if (!agreeToTerms) {
      toast.error("Please agree to the terms and conditions")
      return
    }

    setLoading(true)

    try {
      const orderData = {
        userId: session.user!.id,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        shippingInfo,
        paymentMethod,
        deliveryMethod,
        specialInstructions,
        subtotal: total,
        shippingCost,
        tax,
        total: finalTotal,
        status: "pending",
        createdAt: new Date().toISOString()
      }

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(orderData)
      })

      if (!response.ok) {
        throw new Error("Failed to place order")
      }

      const result = await response.json()

      // Clear cart and redirect to success page
      clearCart()
      toast.success("Order placed successfully!")
      router.push(`/orders/${result.orderId}`)

    } catch (error) {
      console.error("Order error:", error)
      toast.error("Failed to place order. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-6">
            <h2 className="text-xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-4">Add some products to continue</p>
            <Button onClick={() => router.push("/products")}>
              Browse Products
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold mb-2">Checkout</h1>
            <p className="text-muted-foreground">Complete your purchase</p>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-6">
            {/* Shipping Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={shippingInfo.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={shippingInfo.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={shippingInfo.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={shippingInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={shippingInfo.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Select 
                      options={stateOptions}
                      value={shippingInfo.state} 
                      onChange={(value) => handleInputChange("state", value)}
                      label="State"
                      placeholder="Select state"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={shippingInfo.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      required
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Delivery Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup className="space-y-2">
                  <RadioGroupItem 
                    value="standard" 
                    id="standard"
                    label="Standard Delivery (5-7 business days) - $9.99"
                    checked={deliveryMethod === "standard"}
                    onChange={setDeliveryMethod}
                  />
                  <RadioGroupItem 
                    value="express" 
                    id="express"
                    label="Express Delivery (2-3 business days) - $25.99"
                    checked={deliveryMethod === "express"}
                    onChange={setDeliveryMethod}
                  />
                  <RadioGroupItem 
                    value="overnight" 
                    id="overnight"
                    label="Overnight Delivery (Next business day) - $49.99"
                    checked={deliveryMethod === "overnight"}
                    onChange={setDeliveryMethod}
                  />
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup className="space-y-2">
                  <RadioGroupItem 
                    value="card" 
                    id="card"
                    label="Credit/Debit Card"
                    checked={paymentMethod === "card"}
                    onChange={setPaymentMethod}
                  />
                  <RadioGroupItem 
                    value="paypal" 
                    id="paypal"
                    label="PayPal"
                    checked={paymentMethod === "paypal"}
                    onChange={setPaymentMethod}
                  />
                  <RadioGroupItem 
                    value="apple_pay" 
                    id="apple_pay"
                    label="Apple Pay"
                    checked={paymentMethod === "apple_pay"}
                    onChange={setPaymentMethod}
                  />
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Special Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Special Instructions (Optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  placeholder="Any special delivery instructions..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                />
              </CardContent>
            </Card>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-4 border-2 border-gray-300 rounded-xl">
              <Checkbox
                checked={agreeToTerms}
                onCheckedChange={setAgreeToTerms}
              />
              <label className="text-sm text-gray-900 cursor-pointer" onClick={() => setAgreeToTerms(!agreeToTerms)}>
                I agree to the <a href="/terms" className="underline text-blue-600">terms and conditions</a> and <a href="/privacy" className="underline text-blue-600">privacy policy</a>
              </label>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-md border">
                    <Image
                      src={item.image || "/placeholder-product.png"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}

              <div className="border-t-2 border-gray-200 my-4"></div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t-2 border-gray-200 my-3"></div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={loading || !agreeToTerms}
                onClick={handlePlaceOrder}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Place Order - ${finalTotal.toFixed(2)}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}