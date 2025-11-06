"use client"

import { useState, useEffect } from "react"
import { useSession } from "@/lib/auth.client"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { 
  Package, 
  Wrench, 
  ShoppingCart,
  User,
  Mail,
  ArrowRight,
  Loader2
} from "lucide-react"
import Link from "next/link"
import { formatPrice } from "@/lib/currency"
import { useSettings } from "@/lib/settings-context"
import { format } from "date-fns"

interface Order {
  _id: string
  orderNumber: string
  items: Array<{ name: string; quantity: number }>
  total: number
  status: string
  createdAt: string
}

interface Repair {
  _id: string
  repairNumber?: string
  ticketNumber?: string
  deviceType: string
  issueDescription: string
  status: string
  estimatedCost: number | null
  createdAt: string
}

export default function DashboardPage() {
  const { data: session, isPending } = useSession()
  const { settings } = useSettings()
  const [orders, setOrders] = useState<Order[]>([])
  const [repairs, setRepairs] = useState<Repair[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user) {
      fetchUserData()
    }
  }, [session])

  const fetchUserData = async () => {
    try {
      setLoading(true)
      const [ordersRes, repairsRes] = await Promise.all([
        fetch("/api/orders"),
        fetch("/api/repairs")
      ])

      if (ordersRes.ok) {
        const ordersData = await ordersRes.json()
        setOrders(ordersData.orders || [])
      }

      if (repairsRes.ok) {
        const repairsData = await repairsRes.json()
        setRepairs(repairsData.repairs || [])
      }
    } catch (error) {
      console.error("Failed to fetch user data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (!session?.user) {
    redirect("/sign-in")
  }

  const orderStats = {
    total: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    completed: orders.filter(o => o.status === "completed" || o.status === "delivered").length
  }

  const repairStats = {
    total: repairs.length,
    pending: repairs.filter(r => r.status === "pending").length,
    inProgress: repairs.filter(r => r.status === "in-progress").length,
    completed: repairs.filter(r => r.status === "completed").length
  }

  const recentOrders = orders.slice(0, 2)
  const recentRepairs = repairs.slice(0, 2)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
      case "delivered":
        return "success"
      case "processing":
      case "in-progress":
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
      <div className="border-b bg-card">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg sm:text-2xl font-bold">Dashboard</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">Welcome back, {session.user.name || "User"}!</p>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-primary/10 p-2 text-primary" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        <Card className="mb-4 sm:mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base sm:text-lg">Account Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{session.user.name || "Not set"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium text-xs sm:text-sm break-all">{session.user.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground flex items-center gap-1 sm:gap-2">
                <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4" />
                Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="text-xl sm:text-2xl font-bold">{orderStats.total}</div>
                <div className="flex gap-2 sm:gap-3 text-xs">
                  <span className="text-yellow-600">{orderStats.pending} pending</span>
                  <span className="text-green-600">{orderStats.completed} done</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground flex items-center gap-1 sm:gap-2">
                <Wrench className="h-3 w-3 sm:h-4 sm:w-4" />
                Repairs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="text-xl sm:text-2xl font-bold">{repairStats.total}</div>
                <div className="flex gap-2 sm:gap-3 text-xs">
                  <span className="text-blue-600">{repairStats.inProgress} active</span>
                  <span className="text-green-600">{repairStats.completed} done</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-4 sm:mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base sm:text-lg">Recent Orders</CardTitle>
              <Link href="/orders">
                <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
                  View All
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentOrders.length === 0 ? (
              <div className="text-center py-6 sm:py-8 text-muted-foreground">
                <Package className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No orders yet</p>
                <Link href="/products">
                  <Button size="sm" className="mt-3 h-8 text-xs sm:text-sm">
                    Start Shopping
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order._id} className="border rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{order.orderNumber}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.items.length} item{order.items.length > 1 ? "s" : ""}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(order.status)} className="ml-2 text-xs">
                        {order.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">
                        {format(new Date(order.createdAt), "MMM dd, yyyy")}
                      </span>
                      <span className="font-bold">{formatPrice(order.total, settings.currencySymbol)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base sm:text-lg">Recent Repairs</CardTitle>
              <Link href="/repairs">
                <Button variant="outline" size="sm" className="h-7 sm:h-8 text-xs sm:text-sm">
                  View All
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentRepairs.length === 0 ? (
              <div className="text-center py-6 sm:py-8 text-muted-foreground">
                <Wrench className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No repair requests yet</p>
                <Link href="/repairs/request">
                  <Button size="sm" className="mt-3 h-8 text-xs sm:text-sm">
                    Request Repair
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {recentRepairs.map((repair) => (
                  <div key={repair._id} className="border rounded-lg p-3">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{repair.repairNumber || repair.ticketNumber}</p>
                        <p className="text-xs text-muted-foreground truncate">{repair.deviceType}</p>
                      </div>
                      <Badge variant={getStatusColor(repair.status)} className="ml-2 text-xs">
                        {repair.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                      {repair.issueDescription}
                    </p>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">
                        {format(new Date(repair.createdAt), "MMM dd, yyyy")}
                      </span>
                      {repair.estimatedCost && (
                        <span className="font-bold">{formatPrice(repair.estimatedCost, settings.currencySymbol)}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
          <Link href="/products" className="block">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2" size="sm">
              <ShoppingCart className="h-5 w-5" />
              <span className="text-xs sm:text-sm">Shop Products</span>
            </Button>
          </Link>
          <Link href="/repairs/request" className="block">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2" size="sm">
              <Wrench className="h-5 w-5" />
              <span className="text-xs sm:text-sm">Request Repair</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
