"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth.client"
import { useCartStore } from "@/store/cart"
import { useSettings } from "@/lib/settings-context"
import { Button } from "@/components/mobile"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Input, Textarea } from "@/components/mobile"
import { Label, RadioGroup, RadioGroupItem } from "@/components/mobile"
import { Select, SelectOption } from "@/components/mobile"
import { toast } from "sonner"
import { CreditCard, Truck, MapPin, Loader2 } from "lucide-react"
import Image from "next/image"
import { formatPrice } from "@/lib/currency"

export default function CheckoutPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { items, total, clearCart } = useCartStore()
  const { settings } = useSettings()
  const [loading, setLoading] = useState(false)
  const [savedAddresses, setSavedAddresses] = useState<any[]>([])
  const [selectedAddress, setSelectedAddress] = useState("")

  const [shippingInfo, setShippingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "India"
  })

  const [paymentMethod, setPaymentMethod] = useState("")

  // Set default payment method from enabled gateways
  useEffect(() => {
    if (settings.paymentGateways && settings.paymentGateways.length > 0) {
      const enabledGateway = settings.paymentGateways.find(g => g.status === 'enabled')
      if (enabledGateway) {
        setPaymentMethod(enabledGateway.provider.toLowerCase())
      }
    }
  }, [settings])
  const [deliveryMethod, setDeliveryMethod] = useState("standard")
  const [specialInstructions, setSpecialInstructions] = useState("")
  const [saveAddress, setSaveAddress] = useState(true)

  // Load saved addresses when user logs in
  useEffect(() => {
    if (session?.user) {
      fetchSavedAddresses()
      // Pre-fill user info
      if (session.user.name || session.user.email) {
        setShippingInfo(prev => ({
          ...prev,
          firstName: session.user.name?.split(' ')[0] || "",
          lastName: session.user.name?.split(' ').slice(1).join(' ') || "",
          email: session.user.email || "",
          phone: ""
        }))
      }
    }
  }, [session])

  const fetchSavedAddresses = async () => {
    try {
      const response = await fetch('/api/users/addresses')
      if (response.ok) {
        const data = await response.json()
        setSavedAddresses(data.addresses || [])
        
        // Auto-select default address
        const defaultAddr = data.addresses?.find((addr: any) => addr.isDefault)
        if (defaultAddr) {
          handleAddressSelect(defaultAddr._id)
        }
      }
    } catch (error) {
      console.error('Failed to fetch addresses:', error)
    }
  }

  const handleAddressSelect = (addressId: string) => {
    setSelectedAddress(addressId)
    const address = savedAddresses.find(addr => addr._id === addressId)
    if (address) {
      setShippingInfo({
        firstName: shippingInfo.firstName,
        lastName: shippingInfo.lastName,
        email: shippingInfo.email,
        phone: shippingInfo.phone,
        address: address.street,
        city: address.city,
        state: address.state,
        zipCode: address.zipCode,
        country: "India"
      })
    }
  }

  const stateOptions: SelectOption[] = [
    { value: "AN", label: "Andaman and Nicobar Islands" },
    { value: "AP", label: "Andhra Pradesh" },
    { value: "AR", label: "Arunachal Pradesh" },
    { value: "AS", label: "Assam" },
    { value: "BR", label: "Bihar" },
    { value: "CH", label: "Chandigarh" },
    { value: "CT", label: "Chhattisgarh" },
    { value: "DN", label: "Dadra and Nagar Haveli" },
    { value: "DD", label: "Daman and Diu" },
    { value: "DL", label: "Delhi" },
    { value: "GA", label: "Goa" },
    { value: "GJ", label: "Gujarat" },
    { value: "HR", label: "Haryana" },
    { value: "HP", label: "Himachal Pradesh" },
    { value: "JK", label: "Jammu and Kashmir" },
    { value: "JH", label: "Jharkhand" },
    { value: "KA", label: "Karnataka" },
    { value: "KL", label: "Kerala" },
    { value: "LA", label: "Ladakh" },
    { value: "LD", label: "Lakshadweep" },
    { value: "MP", label: "Madhya Pradesh" },
    { value: "MH", label: "Maharashtra" },
    { value: "MN", label: "Manipur" },
    { value: "ML", label: "Meghalaya" },
    { value: "MZ", label: "Mizoram" },
    { value: "NL", label: "Nagaland" },
    { value: "OR", label: "Odisha" },
    { value: "PY", label: "Puducherry" },
    { value: "PB", label: "Punjab" },
    { value: "RJ", label: "Rajasthan" },
    { value: "SK", label: "Sikkim" },
    { value: "TN", label: "Tamil Nadu" },
    { value: "TG", label: "Telangana" },
    { value: "TR", label: "Tripura" },
    { value: "UP", label: "Uttar Pradesh" },
    { value: "UT", label: "Uttarakhand" },
    { value: "WB", label: "West Bengal" },
  ]

  // Calculate shipping cost per product
  const calculateShipping = () => {
    let totalShipping = 0
    items.forEach(item => {
      if (!item.freeShipping) {
        const itemShipping = item.shippingCost || 50 // Default ₹50
        totalShipping += itemShipping
      }
    })
    // If order total > threshold, free shipping
    const threshold = settings.freeShippingThreshold || 5000
    return total > threshold ? 0 : totalShipping
  }

  const shippingCost = calculateShipping()
  const taxRate = settings.taxRate || 18
  const tax = total * (taxRate / 100)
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
                {/* Saved Addresses Dropdown */}
                {savedAddresses.length > 0 && (
                  <div className="space-y-2">
                    <Label>Saved Addresses</Label>
                    <select
                      value={selectedAddress}
                      onChange={(e) => handleAddressSelect(e.target.value)}
                      className="w-full p-2 border rounded-md bg-background"
                    >
                      <option value="">Enter new address</option>
                      {savedAddresses.map((addr: any) => (
                        <option key={addr._id} value={addr._id}>
                          {addr.type} - {addr.street}, {addr.city}, {addr.state} {addr.zipCode}
                          {addr.isDefault && " (Default)"}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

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
                    <Label htmlFor="zipCode">PIN Code</Label>
                    <Input
                      id="zipCode"
                      value={shippingInfo.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      placeholder="e.g., 110001"
                      maxLength={6}
                      required
                    />
                  </div>
                </div>

                {/* Save Address Option */}
                {session?.user && !selectedAddress && (
                  <div className="flex items-center space-x-2 pt-4 border-t">
                    <input
                      type="checkbox"
                      id="saveAddress"
                      checked={saveAddress}
                      onChange={(e) => setSaveAddress(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300"
                    />
                    <Label htmlFor="saveAddress" className="cursor-pointer text-sm">
                      Save this address for future orders
                    </Label>
                  </div>
                )}
              </CardContent>
            </Card>

          {/* Delivery Method - Hidden */}
            {/* <Card>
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
                    label="Standard Delivery (5-7 business days) - ₹50"
                    checked={deliveryMethod === "standard"}
                    onChange={setDeliveryMethod}
                  />
                  <RadioGroupItem 
                    value="express" 
                    id="express"
                    label="Express Delivery (2-3 business days) - ₹150"
                    checked={deliveryMethod === "express"}
                    onChange={setDeliveryMethod}
                  />
                  <RadioGroupItem 
                    value="overnight" 
                    id="overnight"
                    label="Same Day Delivery (Within 24 hours) - ₹300"
                    checked={deliveryMethod === "overnight"}
                    onChange={setDeliveryMethod}
                  />
                </RadioGroup>
              </CardContent>
            </Card> */}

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
                  {settings.paymentGateways && settings.paymentGateways
                    .filter(gateway => gateway.status === 'enabled')
                    .map(gateway => (
                      <RadioGroupItem 
                        key={gateway.provider}
                        value={gateway.provider.toLowerCase()} 
                        id={gateway.provider.toLowerCase()}
                        label={gateway.name}
                        checked={paymentMethod === gateway.provider.toLowerCase()}
                        onChange={setPaymentMethod}
                      />
                    ))
                  }
                  {(!settings.paymentGateways || settings.paymentGateways.length === 0) && (
                    <p className="text-sm text-muted-foreground">No payment methods available</p>
                  )}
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

            {/* Terms Notice */}
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-6">
                <p className="text-sm text-gray-700">
                  By placing this order, you agree to our{" "}
                  <a href="/terms" className="underline text-blue-600 hover:text-blue-800" target="_blank" rel="noopener noreferrer">
                    Terms & Conditions
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="underline text-blue-600 hover:text-blue-800" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>
                </p>
              </CardContent>
            </Card>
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
                    <p className="font-medium">{formatPrice(item.price * item.quantity, settings.currencySymbol)}</p>
                  </div>
                </div>
              ))}

              <div className="border-t-2 border-gray-200 my-4"></div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(total, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{formatPrice(shippingCost, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{settings.taxLabel || 'Tax'} ({taxRate}%)</span>
                  <span>{formatPrice(tax, settings.currencySymbol)}</span>
                </div>
                <div className="border-t-2 border-gray-200 my-3"></div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(finalTotal, settings.currencySymbol)}</span>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={loading}
                onClick={handlePlaceOrder}
              >
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {paymentMethod === "cod" ? "Place Order" : "Proceed to Payment"} - {formatPrice(finalTotal, settings.currencySymbol)}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}