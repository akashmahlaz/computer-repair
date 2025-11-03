"use client"

import { useSession } from "@/lib/auth.client"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { 
  Package, 
  Wrench, 
  Clock, 
  CheckCircle, 
  ShoppingCart,
  User,
  Phone,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

// Mock user data - in production, fetch from API
const userStats = {
  orders: {
    total: 3,
    pending: 1,
    completed: 2
  },
  repairs: {
    total: 2,
    pending: 1,
    inProgress: 0,
    completed: 1
  }
}

const recentOrders = [
  {
    id: "ORD-001",
    orderNumber: "CSR-1705123456789",
    items: "Gaming Laptop RTX 4060",
    total: 1299,
    status: "processing",
    date: "2024-01-15"
  },
  {
    id: "ORD-002",
    orderNumber: "CSR-1705123456790", 
    items: "Custom PC Build",
    total: 2450,
    status: "completed",
    date: "2024-01-14"
  }
]

const recentRepairs = [
  {
    id: "RPR-001",
    repairNumber: "CSR-RPR-1705123456789",
    device: "iPhone 13",
    issue: "Screen replacement",
    status: "completed",
    date: "2024-01-15"
  },
  {
    id: "RPR-002",
    repairNumber: "CSR-RPR-1705123456790",
    device: "Dell Laptop", 
    issue: "Hard drive replacement",
    status: "in-progress",
    date: "2024-01-14"
  }
]

export default function DashboardPage() {
  const { data: session, isPending } = useSession()

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!session?.user) {
    redirect("/sign-in")
  }

  const getStatusColor = (status: string): "default" | "secondary" | "outline" | "primary" | "danger" | "success" | "warning" => {
    switch (status) {
      case "completed":
        return "success"
      case "processing":
      case "in-progress":
        return "warning"
      case "pending":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      case "processing":
      case "in-progress":
        return <Clock className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">
                Welcome back, {session.user.name || session.user.email}
              </p>
            </div>
            <Button>
              <Link href="/" className="flex items-center">
                <ArrowRight className="mr-2 h-4 w-4" />
                Back to Store
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* User Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Account Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Phone Number</p>
                  <p className="font-medium flex items-center">
                    <Phone className="mr-2 h-4 w-4" />
                    {session.user.email}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Account Type</p>
                  <Badge variant="secondary">Customer</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userStats.orders.total}</div>
                <p className="text-xs text-muted-foreground">
                  {userStats.orders.pending} pending • {userStats.orders.completed} completed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Repair Requests</CardTitle>
                <Wrench className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{userStats.repairs.total}</div>
                <p className="text-xs text-muted-foreground">
                  {userStats.repairs.pending} pending • {userStats.repairs.completed} completed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quick Actions</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button size="sm" className="w-full">
                    <Link href="/products" className="flex items-center justify-center">Browse Products</Link>
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    <Link href="/repair" className="flex items-center justify-center">Request Repair</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">View History</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button size="sm" variant="outline" className="w-full">
                    <Link href="/orders" className="flex items-center justify-center">Order History</Link>
                  </Button>
                  <Button size="sm" variant="outline" className="w-full">
                    <Link href="/repairs" className="flex items-center justify-center">Repair History</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Orders */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Your latest purchases</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Link href="/orders" className="flex items-center">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{order.orderNumber}</p>
                        <p className="text-sm text-gray-600">{order.items}</p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-medium">${order.total}</p>
                        <Badge variant={getStatusColor(order.status)} className="text-xs">
                          {getStatusIcon(order.status)}
                          <span className="ml-1 capitalize">{order.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {recentOrders.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <ShoppingCart className="mx-auto h-12 w-12 mb-4 opacity-50" />
                      <p>No orders yet</p>
                      <Button className="mt-4">
                        <Link href="/products" className="flex items-center">Start Shopping</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Repairs */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Repairs</CardTitle>
                  <CardDescription>Your repair requests</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Link href="/repairs" className="flex items-center">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentRepairs.map((repair) => (
                    <div key={repair.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{repair.repairNumber}</p>
                        <p className="text-sm text-gray-600">{repair.device}</p>
                        <p className="text-xs text-gray-500">{repair.issue}</p>
                        <p className="text-xs text-gray-500">{repair.date}</p>
                      </div>
                      <div>
                        <Badge variant={getStatusColor(repair.status)} className="text-xs">
                          {getStatusIcon(repair.status)}
                          <span className="ml-1 capitalize">{repair.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                  {recentRepairs.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      <Wrench className="mx-auto h-12 w-12 mb-4 opacity-50" />
                      <p>No repair requests yet</p>
                      <Button className="mt-4">
                        <Link href="/repair" className="flex items-center">Request Repair</Link>
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
