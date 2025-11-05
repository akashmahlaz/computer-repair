"use client"

import { useState } from "react"
import { Badge } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Wrench, 
  Users, 
  BarChart3, 
  Settings,
  Tags,
  FolderTree,
  Menu,
  X,
  UserCircle,
  ChevronLeft
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Image from "next/image"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false)
  const pathname = usePathname()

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
      title: "Brands",
      icon: Tags,
      url: "/admin/brands",
    },
    {
      title: "Categories",
      icon: FolderTree,
      url: "/admin/categories",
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
      title: "Users",
      icon: Users,
      url: "/admin/users",
    },
    {
      title: "Team",
      icon: UserCircle,
      url: "/admin/team",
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
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-gray-950">
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Image 
              src="/sunny.jpg" 
              alt="Logo" 
              width={32} 
              height={32} 
              className="w-8 h-8 object-contain rounded-full"
            />
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">Sunny Computers</h2>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">Admin</Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-9 w-9 p-0"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Desktop Sidebar - Expandable on Hover */}
      <aside 
        className={`hidden lg:flex flex-col fixed left-0 top-0 bottom-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ease-in-out z-30 ${
          isSidebarExpanded ? 'w-64' : 'w-16'
        }`}
        onMouseEnter={() => setIsSidebarExpanded(true)}
        onMouseLeave={() => setIsSidebarExpanded(false)}
      >
        {/* Sidebar Header */}
        <div className="border-b border-gray-200 dark:border-gray-800 p-4">
          <div className="flex items-center gap-3">
            <Image 
              src="/sunny.jpg" 
              alt="Logo" 
              width={32} 
              height={32} 
              className="w-8 h-8 object-contain shrink-0 rounded-full"
            />
            {isSidebarExpanded && (
              <div className="overflow-hidden">
                <h2 className="text-sm font-bold text-gray-900 dark:text-white whitespace-nowrap">Sunny Computers</h2>
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0 mt-0.5">Admin Panel</Badge>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => {
            const isActive = pathname === item.url
            return (
              <Link
                key={item.url}
                href={item.url}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
                title={!isSidebarExpanded ? item.title : undefined}
              >
                <item.icon className={`shrink-0 ${isSidebarExpanded ? 'h-5 w-5' : 'h-5 w-5 mx-auto'}`} />
                {isSidebarExpanded && <span className="text-sm whitespace-nowrap">{item.title}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Collapse Indicator */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-2">
          <div className={`flex items-center justify-center text-gray-400 dark:text-gray-600 text-xs py-2 ${isSidebarExpanded ? 'gap-2' : ''}`}>
            <ChevronLeft className={`h-4 w-4 transition-transform ${isSidebarExpanded ? 'rotate-180' : ''}`} />
            {isSidebarExpanded && <span>Hover to expand</span>}
          </div>
        </div>
      </aside>

      {/* Mobile Menu - Slide in from left */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div 
            className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl z-50 lg:hidden overflow-y-auto animate-slide-in-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <Image 
                  src="/sunny.jpg" 
                  alt="Logo" 
                  width={40} 
                  height={40} 
                  className="w-10 h-10 object-contain rounded-full"
                />
                <div>
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white">Sunny Computers</h2>
                  <Badge variant="secondary" className="text-xs">Admin Panel</Badge>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(false)}
                className="h-9 w-9 p-0"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Mobile Navigation */}
            <nav className="p-4 space-y-1">
              {sidebarItems.map((item) => {
                const isActive = pathname === item.url
                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-medium shadow-sm"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span className="text-sm font-medium">{item.title}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </>
      )}
      
      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 pt-14 lg:pt-0 ${isSidebarExpanded ? 'lg:ml-64' : 'lg:ml-16'}`}>
        <div className="container mx-auto px-3 py-4 sm:px-4 sm:py-6 lg:px-6 lg:py-8 max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  )
}
