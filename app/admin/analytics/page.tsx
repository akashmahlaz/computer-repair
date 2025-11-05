"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  ShoppingCart, 
  Package,
  Users,
  Wrench,
  Calendar,
  BarChart3,
  Loader2
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"

interface AnalyticsData {
  revenue: {
    total: number
    thisMonth: number
    lastMonth: number
    growth: number
  }
  orders: {
    total: number
    thisMonth: number
    lastMonth: number
    growth: number
    byStatus: {
      pending: number
      processing: number
      shipped: number
      delivered: number
      cancelled: number
    }
  }
  products: {
    total: number
    active: number
    outOfStock: number
  }
  customers: {
    total: number
    newThisMonth: number
    growth: number
  }
  repairs: {
    total: number
    thisMonth: number
    byStatus: {
      pending: number
      'in-progress': number
      completed: number
      cancelled: number
    }
  }
}

export default function AdminAnalyticsPage() {
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState("30d")
  const [analytics, setAnalytics] = useState<AnalyticsData>({
    revenue: {
      total: 0,
      thisMonth: 0,
      lastMonth: 0,
      growth: 0
    },
    orders: {
      total: 0,
      thisMonth: 0,
      lastMonth: 0,
      growth: 0,
      byStatus: {
        pending: 0,
        processing: 0,
        shipped: 0,
        delivered: 0,
        cancelled: 0
      }
    },
    products: {
      total: 0,
      active: 0,
      outOfStock: 0
    },
    customers: {
      total: 0,
      newThisMonth: 0,
      growth: 0
    },
    repairs: {
      total: 0,
      thisMonth: 0,
      byStatus: {
        pending: 0,
        'in-progress': 0,
        completed: 0,
        cancelled: 0
      }
    }
  })

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  async function fetchAnalytics() {
    try {
      setLoading(true)
      
      // Fetch orders for revenue and order analytics
      const ordersRes = await fetch('/api/admin/orders')
      const ordersData = await ordersRes.json()
      const orders = ordersData.orders || []

      // Fetch products
      const productsRes = await fetch('/api/products')
      const productsData = await productsRes.json()
      const products = productsData.products || []

      // Fetch users
      const usersRes = await fetch('/api/users')
      const usersData = await usersRes.json()
      const users = usersData.users || []

      // Fetch repairs
      const repairsRes = await fetch('/api/admin/repairs')
      const repairsData = await repairsRes.json()
      const repairs = repairsData.repairs || []

      // Calculate analytics
      const now = new Date()
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0)

      // Revenue calculations
      const totalRevenue = orders
        .filter((o: any) => o.paymentStatus === 'paid')
        .reduce((sum: number, o: any) => sum + o.total, 0)
      
      const thisMonthRevenue = orders
        .filter((o: any) => 
          o.paymentStatus === 'paid' && 
          new Date(o.createdAt) >= thisMonthStart
        )
        .reduce((sum: number, o: any) => sum + o.total, 0)
      
      const lastMonthRevenue = orders
        .filter((o: any) => 
          o.paymentStatus === 'paid' && 
          new Date(o.createdAt) >= lastMonthStart && 
          new Date(o.createdAt) <= lastMonthEnd
        )
        .reduce((sum: number, o: any) => sum + o.total, 0)
      
      const revenueGrowth = lastMonthRevenue > 0 
        ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100
        : 0

      // Order calculations
      const thisMonthOrders = orders.filter((o: any) => 
        new Date(o.createdAt) >= thisMonthStart
      ).length
      
      const lastMonthOrders = orders.filter((o: any) => 
        new Date(o.createdAt) >= lastMonthStart && 
        new Date(o.createdAt) <= lastMonthEnd
      ).length
      
      const ordersGrowth = lastMonthOrders > 0 
        ? ((thisMonthOrders - lastMonthOrders) / lastMonthOrders) * 100
        : 0

      const ordersByStatus = {
        pending: orders.filter((o: any) => o.status === 'pending').length,
        processing: orders.filter((o: any) => o.status === 'processing').length,
        shipped: orders.filter((o: any) => o.status === 'shipped').length,
        delivered: orders.filter((o: any) => o.status === 'delivered').length,
        cancelled: orders.filter((o: any) => o.status === 'cancelled').length,
      }

      // Product calculations
      const activeProducts = products.filter((p: any) => p.status === 'active').length
      const outOfStock = products.filter((p: any) => p.stock === 0).length

      // Customer calculations
      const newCustomersThisMonth = users.filter((u: any) => 
        new Date(u.createdAt) >= thisMonthStart
      ).length
      
      const customersLastMonth = users.filter((u: any) => 
        new Date(u.createdAt) >= lastMonthStart && 
        new Date(u.createdAt) <= lastMonthEnd
      ).length
      
      const customersGrowth = customersLastMonth > 0 
        ? ((newCustomersThisMonth - customersLastMonth) / customersLastMonth) * 100
        : 0

      // Repair calculations
      const thisMonthRepairs = repairs.filter((r: any) => 
        new Date(r.createdAt) >= thisMonthStart
      ).length

      const repairsByStatus = {
        pending: repairs.filter((r: any) => r.status === 'pending').length,
        'in-progress': repairs.filter((r: any) => r.status === 'in-progress').length,
        completed: repairs.filter((r: any) => r.status === 'completed').length,
        cancelled: repairs.filter((r: any) => r.status === 'cancelled').length,
      }

      setAnalytics({
        revenue: {
          total: totalRevenue,
          thisMonth: thisMonthRevenue,
          lastMonth: lastMonthRevenue,
          growth: revenueGrowth
        },
        orders: {
          total: orders.length,
          thisMonth: thisMonthOrders,
          lastMonth: lastMonthOrders,
          growth: ordersGrowth,
          byStatus: ordersByStatus
        },
        products: {
          total: products.length,
          active: activeProducts,
          outOfStock
        },
        customers: {
          total: users.length,
          newThisMonth: newCustomersThisMonth,
          growth: customersGrowth
        },
        repairs: {
          total: repairs.length,
          thisMonth: thisMonthRepairs,
          byStatus: repairsByStatus
        }
      })
    } catch (error) {
      console.error('Error fetching analytics:', error)
      toast.error('Failed to fetch analytics')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Business insights and performance metrics</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${analytics.revenue.total.toLocaleString()}</div>
                  <div className="flex items-center text-xs">
                    {analytics.revenue.growth >= 0 ? (
                      <>
                        <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                        <span className="text-green-500">+{analytics.revenue.growth.toFixed(1)}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                        <span className="text-red-500">{analytics.revenue.growth.toFixed(1)}%</span>
                      </>
                    )}
                    <span className="ml-1 text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.orders.total}</div>
                  <div className="flex items-center text-xs">
                    {analytics.orders.growth >= 0 ? (
                      <>
                        <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                        <span className="text-green-500">+{analytics.orders.growth.toFixed(1)}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                        <span className="text-red-500">{analytics.orders.growth.toFixed(1)}%</span>
                      </>
                    )}
                    <span className="ml-1 text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.products.total}</div>
                  <p className="text-xs text-muted-foreground">
                    {analytics.products.active} active • {analytics.products.outOfStock} out of stock
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analytics.customers.total}</div>
                  <div className="flex items-center text-xs">
                    {analytics.customers.growth >= 0 ? (
                      <>
                        <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                        <span className="text-green-500">+{analytics.customers.growth.toFixed(1)}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                        <span className="text-red-500">{analytics.customers.growth.toFixed(1)}%</span>
                      </>
                    )}
                    <span className="ml-1 text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Status Breakdown */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Orders by Status</CardTitle>
                  <CardDescription>Current order distribution</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(analytics.orders.byStatus).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{status}</Badge>
                      </div>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Repairs by Status</CardTitle>
                  <CardDescription>Current repair distribution</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(analytics.repairs.byStatus).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{status}</Badge>
                      </div>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="sales" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>This Month</CardTitle>
                  <CardDescription>Revenue this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${analytics.revenue.thisMonth.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">{analytics.orders.thisMonth} orders</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Last Month</CardTitle>
                  <CardDescription>Revenue last month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${analytics.revenue.lastMonth.toLocaleString()}</div>
                  <p className="text-sm text-muted-foreground">{analytics.orders.lastMonth} orders</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Growth</CardTitle>
                  <CardDescription>Month over month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold flex items-center">
                    {analytics.revenue.growth >= 0 ? (
                      <>
                        <TrendingUp className="mr-2 h-6 w-6 text-green-500" />
                        <span className="text-green-500">+{analytics.revenue.growth.toFixed(1)}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="mr-2 h-6 w-6 text-red-500" />
                        <span className="text-red-500">{analytics.revenue.growth.toFixed(1)}%</span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Total Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analytics.products.total}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Active Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{analytics.products.active}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Out of Stock</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-red-600">{analytics.products.outOfStock}</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Total Customers</CardTitle>
                  <CardDescription>All registered users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analytics.customers.total}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>New This Month</CardTitle>
                  <CardDescription>Customer growth</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{analytics.customers.newThisMonth}</div>
                  <div className="flex items-center text-sm mt-2">
                    {analytics.customers.growth >= 0 ? (
                      <>
                        <TrendingUp className="mr-1 h-4 w-4 text-green-500" />
                        <span className="text-green-500">+{analytics.customers.growth.toFixed(1)}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="mr-1 h-4 w-4 text-red-500" />
                        <span className="text-red-500">{analytics.customers.growth.toFixed(1)}%</span>
                      </>
                    )}
                    <span className="ml-1 text-muted-foreground">from last month</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
