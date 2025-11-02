import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth.config"
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  Users, 
  BarChart3, 
  Settings,
  LogOut
} from "lucide-react"
import Link from "next/link"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({
    headers: await Promise.resolve(new Headers()),
  })
  
  // Check for admin role
  if (!session?.user) {
    redirect("/sign-in")
  }

  const user = session.user as any
  if (user.role !== "admin") {
    redirect("/")
  }

  const sidebarItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      url: "/admin",
    },
    {
      title: "Products",
      icon: Package,
      url: "/admin/products",
    },
    {
      title: "Orders",
      icon: ShoppingCart,
      url: "/admin/orders",
    },
    {
      title: "Repairs",
      icon: Wrench,
      url: "/admin/repairs",
    },
    {
      title: "Customers",
      icon: Users,
      url: "/admin/customers",
    },
    {
      title: "Analytics",
      icon: BarChart3,
      url: "/admin/analytics",
    },
    {
      title: "Settings",
      icon: Settings,
      url: "/admin/settings",
    },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <Sidebar className="border-r">
          <SidebarHeader className="border-b p-6">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">Sunny's CSR</h2>
                <Badge variant="secondary" className="text-xs">Admin Panel</Badge>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {sidebarItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
            <div className="mt-auto">
              <form action="/api/auth/signout" method="post">
                <Button variant="ghost" className="w-full justify-start" type="submit">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </form>
            </div>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  )
}