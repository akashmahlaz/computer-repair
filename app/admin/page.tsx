"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Progress } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Tabs } from "@/components/mobile"
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart, 
  Wrench, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Loader2
} from "lucide-react"
import { formatPrice } from "@/lib/currency"
import { useSettings } from "@/lib/settings-context"
import Link from "next/link"
import { toast } from "sonner"

interface DashboardStats {
  revenue: {
    total: number
    growth: number
    trend: string
  }
  orders: {
    total: number
    pending: number
    completed: number
    growth: number
  }
  repairs: {
    total: number
    pending: number
    inProgress: number
    completed: number
    growth: number
  }
  customers: {
    total: number
    new: number
    growth: number
  }
}

interface Order {
  _id: string
  orderNumber: string
  items: Array<{ name: string; price: number; quantity: number }>
  total: number
  status: string
  createdAt: string
  shippingInfo?: { firstName: string; lastName: string }
}

interface Repair {
  _id: string
  ticketNumber: string
  customerName?: string
  deviceType: string
  brand: string
  deviceModel: string
  issueDescription: string
  status: string
  assignedTechnician?: string
  createdAt: string
}

const initialStats: DashboardStats = {
  revenue: {
    total: 0,
    growth: 0,
    trend: "up"
  },
  orders: {
    total: 0,
    pending: 0,
    completed: 0,
    growth: 0
  },
  repairs: {
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    growth: 0
  },
  customers: {
    total: 0,
    new: 0,
    growth: 0
  }
}

export default function AdminDashboard() {
  const { settings } = useSettings()
  const [activeTab, setActiveTab] = useState("overview")
  const [stats, setStats] = useState<DashboardStats>(initialStats)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [recentRepairs, setRecentRepairs] = useState<Repair[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  async function fetchDashboardData() {
    try {
      setLoading(true)
      
      // Fetch orders
      const ordersRes = await fetch('/api/admin/orders?limit=5')
      if (ordersRes.ok) {
        const ordersData = await ordersRes.json()
        const orders = ordersData.orders || []
        setRecentOrders(orders)
        
        // Calculate order stats
        const totalOrders = ordersData.total || 0
        const pendingOrders = orders.filter((o: Order) => o.status === 'pending').length
        const completedOrders = orders.filter((o: Order) => o.status === 'completed').length
        const totalRevenue = orders.reduce((sum: number, o: Order) => sum + o.total, 0)
        
        setStats(prev => ({
          ...prev,
          revenue: { ...prev.revenue, total: totalRevenue },
          orders: { ...prev.orders, total: totalOrders, pending: pendingOrders, completed: completedOrders }
        }))
      }
      
      // Fetch repairs
      const repairsRes = await fetch('/api/admin/repairs?limit=5')
      if (repairsRes.ok) {
        const repairsData = await repairsRes.json()
        const repairs = repairsData.repairs || []
        setRecentRepairs(repairs)
        
        const totalRepairs = repairsData.total || 0
        const pendingRepairs = repairs.filter((r: Repair) => r.status === 'pending').length
        const inProgressRepairs = repairs.filter((r: Repair) => r.status === 'in-progress').length
        const completedRepairs = repairs.filter((r: Repair) => r.status === 'completed').length
        
        setStats(prev => ({
          ...prev,
          repairs: { ...prev.repairs, total: totalRepairs, pending: pendingRepairs, inProgress: inProgressRepairs, completed: completedRepairs }
        }))
      }
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  const dashboardStats = stats

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here&apos;s what&apos;s happening at your store.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export Report</Button>
          <Button>View Analytics</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${dashboardStats.revenue.total.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              +{dashboardStats.revenue.growth}% from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.orders.total}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              +{dashboardStats.orders.growth}% from last month
            </div>
            <div className="mt-2 text-xs">
              {dashboardStats.orders.pending} pending • {dashboardStats.orders.completed} completed
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Repairs</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.repairs.total}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              +{dashboardStats.repairs.growth}% from last month
            </div>
            <div className="mt-2 text-xs">
              {dashboardStats.repairs.pending} pending • {dashboardStats.repairs.inProgress} in progress
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.customers.total}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
              +{dashboardStats.customers.growth}% from last month
            </div>
            <div className="mt-2 text-xs">
              {dashboardStats.customers.new} new this month
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Revenue Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] flex items-center justify-center border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="text-center">
                <BarChart3 className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Revenue Chart</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Status */}
        <Card>
          <CardHeader>
            <CardTitle>Service Status</CardTitle>
            <CardDescription>Current repair workload distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span>Completed Repairs</span>
                <span>{dashboardStats.repairs.completed}/{dashboardStats.repairs.total}</span>
              </div>
              <Progress value={(dashboardStats.repairs.completed / dashboardStats.repairs.total) * 100} className="mt-2" />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span>In Progress</span>
                <span>{dashboardStats.repairs.inProgress}/{dashboardStats.repairs.total}</span>
              </div>
              <Progress value={(dashboardStats.repairs.inProgress / dashboardStats.repairs.total) * 100} className="mt-2" />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span>Pending</span>
                <span>{dashboardStats.repairs.pending}/{dashboardStats.repairs.total}</span>
              </div>
              <Progress value={(dashboardStats.repairs.pending / dashboardStats.repairs.total) * 100} className="mt-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Tabs
        tabs={[
          {
            id: "orders",
            label: "Recent Orders",
            content: (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest customer orders and their status</CardDescription>
                  </div>
                  <Link href="/admin/orders">
                    <Button variant="outline">
                      View All <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.length === 0 ? (
                      <p className="text-center text-muted-foreground py-4">No recent orders</p>
                    ) : (
                      recentOrders.map((order) => (
                        <div key={order._id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="space-y-1">
                            <p className="font-medium">{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">
                              {order.shippingInfo?.firstName} {order.shippingInfo?.lastName}
                            </p>
                            <p className="text-sm">
                              {order.items[0]?.name}
                              {order.items.length > 1 && ` +${order.items.length - 1} more`}
                            </p>
                          </div>
                          <div className="text-right space-y-1">
                            <p className="font-medium">{formatPrice(order.total, settings.currencySymbol)}</p>
                            <Badge variant={
                              order.status === "completed" ? "default" : 
                              order.status === "processing" ? "secondary" : "outline"
                            }>
                              {order.status}
                            </Badge>
                            <p className="text-xs text-muted-foreground">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            ),
          },
          {
            id: "repairs",
            label: "Recent Repairs",
            content: (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Recent Repairs</CardTitle>
                    <CardDescription>Latest repair requests and their progress</CardDescription>
                  </div>
                  <Link href="/admin/repairs">
                    <Button variant="outline">
                      View All <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentRepairs.length === 0 ? (
                      <p className="text-center text-muted-foreground py-4">No recent repairs</p>
                    ) : (
                      recentRepairs.map((repair) => (
                        <div key={repair._id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="space-y-1">
                            <p className="font-medium">{repair.ticketNumber}</p>
                            <p className="text-sm text-muted-foreground">{repair.customerName || 'Unknown'}</p>
                            <p className="text-sm">{repair.deviceType} ({repair.brand}) - {repair.issueDescription}</p>
                            {repair.assignedTechnician && (
                              <p className="text-xs text-muted-foreground">Assigned to: {repair.assignedTechnician}</p>
                            )}
                          </div>
                          <div className="text-right space-y-1">
                            <Badge variant={
                              repair.status === "completed" ? "default" : 
                              repair.status === "in-progress" ? "secondary" : "outline"
                            }>
                              {repair.status === "in-progress" ? (
                                <><Clock className="mr-1 h-3 w-3" />In Progress</>
                              ) : repair.status === "completed" ? (
                                <><CheckCircle className="mr-1 h-3 w-3" />Completed</>
                              ) : (
                                <><AlertTriangle className="mr-1 h-3 w-3" />Pending</>
                              )}
                            </Badge>
                            <p className="text-xs text-muted-foreground">
                              {new Date(repair.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
            ),
          },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        className="space-y-4"
      />
    </div>
  )
}