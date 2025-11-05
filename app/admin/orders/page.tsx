"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Input } from "@/components/mobile"
import { Select } from "@/components/mobile"
import type { SelectOption } from "@/components/mobile"
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/mobile"
import { Dialog } from "@/components/mobile"
import { 
  Search, 
  Filter, 
  Eye, 
  Package, 
  Truck, 
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Loader2
} from "lucide-react"
import { toast } from "sonner"
import { format } from "date-fns"
import { formatPrice } from "@/lib/currency"
import { useSettings } from "@/lib/settings-context"

interface Order {
  _id: string
  orderNumber: string
  userId: string
  items: Array<{
    productId: string
    name: string
    price: number
    quantity: number
    image?: string
  }>
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: string
  paymentStatus: string
  paymentMethod?: string
  shippingAddress: {
    name: string
    phone: string
    street: string
    city: string
    state: string
    zipCode: string
  }
  trackingNumber?: string
  createdAt: string
}

const orderStatusOptions: SelectOption[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" }
]

const paymentStatusOptions: SelectOption[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "refunded", label: "Refunded" }
]

export default function AdminOrders() {
  const { settings } = useSettings()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState("all")
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    fetchOrders()
  }, [selectedStatus, selectedPaymentStatus])

  async function fetchOrders() {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedStatus !== 'all') params.append('status', selectedStatus)
      if (selectedPaymentStatus !== 'all') params.append('paymentStatus', selectedPaymentStatus)
      
      const res = await fetch(`/api/admin/orders?${params}`)
      if (res.ok) {
        const data = await res.json()
        setOrders(data.orders || [])
      } else {
        toast.error('Failed to fetch orders')
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
      toast.error('Failed to fetch orders')
    } finally {
      setLoading(false)
    }
  }

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.shippingAddress.name.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
  const pendingOrders = orders.filter(o => o.status === "pending").length
  const completedOrders = orders.filter(o => o.status === "completed").length

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "processing":
        return <Package className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "processing":
        return "default"
      case "shipped":
        return "default"
      case "completed":
        return "default"
      case "cancelled":
        return "danger"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <p className="text-muted-foreground">Monitor and manage customer orders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export Orders</Button>
          <Button variant="outline">Print Labels</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">All time orders</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Order Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total order value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders}</div>
            <p className="text-xs text-muted-foreground">Awaiting processing</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOrders}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              Delivered successfully
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Order Management</CardTitle>
          <CardDescription>Track and manage all customer orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search orders by number, customer name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-md"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select 
                value={selectedStatus} 
                onChange={setSelectedStatus}
                options={orderStatusOptions}
                className="w-[140px]"
              />
              <Select 
                value={selectedPaymentStatus} 
                onChange={setSelectedPaymentStatus}
                options={paymentStatusOptions}
                className="w-[140px]"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                  No orders found
                </TableCell>
              </TableRow>
            ) : (
              filteredOrders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.orderNumber}</p>
                      <p className="text-sm text-muted-foreground">#{order._id.slice(-8)}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.shippingAddress.name}</p>
                      <p className="text-sm text-muted-foreground">{order.shippingAddress.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                      <p className="text-sm text-muted-foreground">{order.items[0]?.name || 'N/A'}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{formatPrice(order.total, settings.currencySymbol)}</p>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(order.status)} className="flex items-center w-fit">
                      {getStatusIcon(order.status)}
                      <span className="ml-1 capitalize">{order.status}</span>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={order.paymentStatus === "paid" ? "default" : "secondary"}>
                      {order.paymentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        setSelectedOrder(order)
                        setIsDialogOpen(true)
                      }}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Order Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        {selectedOrder && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Order Details</h3>
              <p className="text-sm text-muted-foreground">Complete information for order {selectedOrder.orderNumber}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium">Customer</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.shippingAddress.name}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.shippingAddress.phone}</p>
              </div>
              <div>
                <p className="text-sm font-medium">Order Info</p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  Status: <Badge variant={getStatusColor(selectedOrder.status)}>{selectedOrder.status}</Badge>
                </p>
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  Payment: <Badge variant={selectedOrder.paymentStatus === "paid" ? "default" : "secondary"}>{selectedOrder.paymentStatus}</Badge>
                </p>
              </div>
            </div>
            
              <div>
              <p className="text-sm font-medium mb-2">Items</p>
              <div className="border rounded-lg p-3">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-sm">{item.name} x{item.quantity}</span>
                    <span className="text-sm font-medium">{formatPrice(item.price, settings.currencySymbol)}</span>
                  </div>
                ))}
                <hr className="my-2" />
                <div className="flex justify-between">
                  <span className="text-sm">Subtotal</span>
                  <span className="text-sm">{formatPrice(selectedOrder.subtotal, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Shipping</span>
                  <span className="text-sm">{formatPrice(selectedOrder.shipping, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">{settings.taxLabel || 'Tax'} ({settings.taxRate || 18}%)</span>
                  <span className="text-sm">{formatPrice(selectedOrder.tax, settings.currencySymbol)}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>{formatPrice(selectedOrder.total, settings.currencySymbol)}</span>
                </div>
              </div>
            </div>
            
            <div>
              <p className="text-sm font-medium">Shipping Address</p>
              <p className="text-sm text-muted-foreground">
                {selectedOrder.shippingAddress.street}<br />
                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}
              </p>
            </div>
            
            {selectedOrder.trackingNumber && (
              <div>
                <p className="text-sm font-medium">Tracking Number</p>
                <p className="text-sm font-mono text-muted-foreground">{selectedOrder.trackingNumber}</p>
              </div>
            )}
          </div>
        )}
      </Dialog>
    </div>
  )
}