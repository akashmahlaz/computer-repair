"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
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
  TrendingUp
} from "lucide-react"

// Mock orders data
const orders = [
  {
    id: "ORD-001",
    orderNumber: "CSR-1705123456789",
    customer: {
      name: "John Smith",
      email: "john@example.com",
      phone: "+1234567890"
    },
    items: [
      { name: "Gaming Laptop RTX 4060", price: 1299, quantity: 1 }
    ],
    total: 1299,
    status: "processing",
    paymentStatus: "paid",
    shippingAddress: "123 Main St, City, State 12345",
    orderDate: "2024-01-15T10:30:00Z",
    deliveryMethod: "standard",
    trackingNumber: "TRK123456789"
  },
  {
    id: "ORD-002",
    orderNumber: "CSR-1705123456790", 
    customer: {
      name: "Sarah Johnson",
      email: "sarah@example.com",
      phone: "+1234567891"
    },
    items: [
      { name: "Custom PC Build", price: 2450, quantity: 1 }
    ],
    total: 2450,
    status: "completed",
    paymentStatus: "paid",
    shippingAddress: "456 Oak Ave, Town, State 67890",
    orderDate: "2024-01-14T14:20:00Z",
    deliveryMethod: "express",
    trackingNumber: "TRK123456790"
  },
  {
    id: "ORD-003",
    orderNumber: "CSR-1705123456791",
    customer: {
      name: "Mike Davis", 
      email: "mike@example.com",
      phone: "+1234567892"
    },
    items: [
      { name: "MacBook Pro 14\"", price: 1999, quantity: 1 }
    ],
    total: 1999,
    status: "pending",
    paymentStatus: "pending",
    shippingAddress: "789 Pine St, Village, State 13579",
    orderDate: "2024-01-14T09:15:00Z",
    deliveryMethod: "overnight",
    trackingNumber: null
  }
]

const orderStatuses = ["All", "pending", "processing", "shipped", "completed", "cancelled"]
const paymentStatuses = ["All", "pending", "paid", "failed", "refunded"]

export default function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState("All")
  const [selectedOrder, setSelectedOrder] = useState<typeof orders[0] | null>(null)

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "All" || order.status === selectedStatus
    const matchesPayment = selectedPaymentStatus === "All" || order.paymentStatus === selectedPaymentStatus
    
    return matchesSearch && matchesStatus && matchesPayment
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
        return "destructive"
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
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {orderStatuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedPaymentStatus} onValueChange={setSelectedPaymentStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {paymentStatuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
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
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.orderNumber}</p>
                    <p className="text-sm text-muted-foreground">#{order.id}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.customer.name}</p>
                    <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{order.items.length} item{order.items.length > 1 ? 's' : ''}</p>
                    <p className="text-sm text-muted-foreground">{order.items[0].name}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="font-medium">${order.total}</p>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(order.status) as any} className="flex items-center w-fit">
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
                    {new Date(order.orderDate).toLocaleDateString()}
                  </p>
                </TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Order Details</DialogTitle>
                        <DialogDescription>
                          Complete information for order {selectedOrder?.orderNumber}
                        </DialogDescription>
                      </DialogHeader>
                      {selectedOrder && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium">Customer</p>
                              <p className="text-sm text-muted-foreground">{selectedOrder.customer.name}</p>
                              <p className="text-sm text-muted-foreground">{selectedOrder.customer.email}</p>
                              <p className="text-sm text-muted-foreground">{selectedOrder.customer.phone}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium">Order Info</p>
                              <p className="text-sm text-muted-foreground">
                                Status: <Badge variant={getStatusColor(selectedOrder.status) as any}>{selectedOrder.status}</Badge>
                              </p>
                              <p className="text-sm text-muted-foreground">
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
                                  <span className="text-sm font-medium">${item.price}</span>
                                </div>
                              ))}
                              <hr className="my-2" />
                              <div className="flex justify-between font-medium">
                                <span>Total</span>
                                <span>${selectedOrder.total}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <p className="text-sm font-medium">Shipping Address</p>
                            <p className="text-sm text-muted-foreground">{selectedOrder.shippingAddress}</p>
                          </div>
                          
                          {selectedOrder.trackingNumber && (
                            <div>
                              <p className="text-sm font-medium">Tracking Number</p>
                              <p className="text-sm font-mono text-muted-foreground">{selectedOrder.trackingNumber}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}