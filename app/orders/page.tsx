"use client"

import { useState, useEffect } from "react"
import { useSession } from "@/lib/auth.client"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Input } from "@/components/mobile"
import { 
  Package, 
  Search,
  Loader2,
  ChevronRight,
  Calendar,
  ShoppingBag,
  MapPin
} from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/currency"
import { useSettings } from "@/lib/settings-context"
import { format } from "date-fns"

interface OrderItem {
  productId: string
  name: string
  quantity: number
  price: number
}

interface Order {
  _id: string
  orderNumber: string
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: string
  paymentMethod: string
  shippingAddress: {
    fullName: string
    addressLine1: string
    city: string
    state: string
    postalCode: string
  }
  createdAt: string
  updatedAt: string
}

export default function OrdersPage() {
  const { data: session, isPending } = useSession()
  const { settings } = useSettings()
  const [orders, setOrders] = useState<Order[]>([])
  const [filteredOrders, setFilteredOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (session?.user) {
      fetchOrders()
    }
  }, [session])

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = orders.filter(order => 
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
      )
      setFilteredOrders(filtered)
    } else {
      setFilteredOrders(orders)
    }
  }, [searchQuery, orders])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/orders")
      const data = await response.json()
      
      if (data.success) {
        setOrders(data.orders || [])
        setFilteredOrders(data.orders || [])
      }
    } catch (error) {
      console.error("Failed to fetch orders:", error)
    } finally {
      setLoading(false)
    }
  }

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!session?.user) {
    redirect("/sign-in")
  }

  const getStatusColor = (status: string): "default" | "secondary" | "outline" | "primary" | "danger" | "success" | "warning" => {
    switch (status.toLowerCase()) {
      case "completed":
      case "delivered":
        return "success"
      case "processing":
      case "shipped":
        return "warning"
      case "pending":
        return "default"
      case "cancelled":
      case "failed":
        return "danger"
      default:
        return "default"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-2xl font-bold">My Orders</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {orders.length} {orders.length === 1 ? "order" : "orders"} total
              </p>
            </div>
            <Package className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Search */}
        <div className="mb-4 sm:mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search orders by number, status, or product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-9 sm:h-10 text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredOrders.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <ShoppingBag className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-base sm:text-lg font-semibold mb-2">
                {searchQuery ? "No orders found" : "No orders yet"}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {searchQuery 
                  ? "Try adjusting your search terms" 
                  : "Start shopping to place your first order"}
              </p>
              {!searchQuery && (
                <Link href="/products">
                  <Button size="sm" className="h-8 sm:h-9 text-xs sm:text-sm">
                    Browse Products
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {filteredOrders.map((order) => (
              <Card key={order._id} className="overflow-hidden">
                <CardHeader className="pb-3 bg-muted/30">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-sm sm:text-base font-semibold truncate">
                        {order.orderNumber}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span>{format(new Date(order.createdAt), "MMM dd, yyyy")}</span>
                      </div>
                    </div>
                    <Badge variant={getStatusColor(order.status)} className="text-xs">
                      {order.status}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-4">
                  {/* Items */}
                  <div className="space-y-2 mb-4">
                    {order.items.slice(0, 2).map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs sm:text-sm">
                        <div className="flex-1 min-w-0">
                          <p className="truncate font-medium">{item.name}</p>
                          <p className="text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium ml-2">
                          {formatPrice(item.price * item.quantity, settings.currencySymbol)}
                        </p>
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{order.items.length - 2} more item{order.items.length - 2 > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>

                  {/* Shipping Address */}
                  <div className="flex items-start gap-2 mb-4 p-2 sm:p-3 bg-muted/50 rounded-lg">
                    <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0 text-xs sm:text-sm">
                      <p className="font-medium">{order.shippingAddress.fullName}</p>
                      <p className="text-muted-foreground truncate">
                        {order.shippingAddress.addressLine1}, {order.shippingAddress.city}
                      </p>
                      <p className="text-muted-foreground">
                        {order.shippingAddress.state} {order.shippingAddress.postalCode}
                      </p>
                    </div>
                  </div>

                  {/* Total & Payment */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <div>
                      <p className="text-xs text-muted-foreground">Total Amount</p>
                      <p className="text-base sm:text-lg font-bold">
                        {formatPrice(order.total, settings.currencySymbol)}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {order.paymentMethod.replace('-', ' ')}
                      </p>
                    </div>
                    <Link href={`/orders/${order._id}`}>
                      <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
                        View Details
                        <ChevronRight className="ml-1 h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
