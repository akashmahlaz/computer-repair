"use client"

import { useState } from "react"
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
  ArrowUpRight
} from "lucide-react"
import Link from "next/link"

// Mock data - in production, this would come from API calls
const dashboardStats = {
  revenue: {
    total: 45230,
    growth: 12.5,
    trend: "up"
  },
  orders: {
    total: 156,
    pending: 23,
    completed: 133,
    growth: 8.2
  },
  repairs: {
    total: 89,
    pending: 12,
    inProgress: 8,
    completed: 69,
    growth: 15.3
  },
  customers: {
    total: 234,
    new: 18,
    growth: 6.7
  }
}

const recentOrders = [
  {
    id: "ORD-001",
    customer: "John Smith",
    product: "Gaming Laptop RTX 4060",
    amount: 1299,
    status: "processing",
    date: "2024-01-15"
  },
  {
    id: "ORD-002", 
    customer: "Sarah Johnson",
    product: "Custom PC Build",
    amount: 2450,
    status: "completed",
    date: "2024-01-14"
  },
  {
    id: "ORD-003",
    customer: "Mike Davis",
    product: "MacBook Pro Repair",
    amount: 450,
    status: "pending",
    date: "2024-01-14"
  }
]

const recentRepairs = [
  {
    id: "RPR-001",
    customer: "Alice Brown", 
    device: "iPhone 13",
    issue: "Screen replacement",
    status: "completed",
    technician: "Tech A",
    date: "2024-01-15"
  },
  {
    id: "RPR-002",
    customer: "Bob Wilson",
    device: "Dell Laptop",
    issue: "Hard drive replacement", 
    status: "in-progress",
    technician: "Tech B",
    date: "2024-01-14"
  },
  {
    id: "RPR-003",
    customer: "Carol White",
    device: "Custom PC",
    issue: "GPU troubleshooting",
    status: "pending",
    technician: null,
    date: "2024-01-13"
  }
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("orders")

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
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="font-medium">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.customer}</p>
                          <p className="text-sm">{order.product}</p>
                        </div>
                        <div className="text-right space-y-1">
                          <p className="font-medium">${order.amount}</p>
                          <Badge variant={
                            order.status === "completed" ? "default" : 
                            order.status === "processing" ? "secondary" : "outline"
                          }>
                            {order.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground">{order.date}</p>
                        </div>
                      </div>
                    ))}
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
                    {recentRepairs.map((repair) => (
                      <div key={repair.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-1">
                          <p className="font-medium">{repair.id}</p>
                          <p className="text-sm text-muted-foreground">{repair.customer}</p>
                          <p className="text-sm">{repair.device} - {repair.issue}</p>
                          {repair.technician && (
                            <p className="text-xs text-muted-foreground">Assigned to: {repair.technician}</p>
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
                          <p className="text-xs text-muted-foreground">{repair.date}</p>
                        </div>
                      </div>
                    ))}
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