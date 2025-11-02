"use client"

import { useState } from "react"
import { useSession, signOut } from "@/lib/auth.client"
import Link from "next/link"
import { 
  Menu, 
  X, 
  ShoppingCart, 
  User, 
  Settings, 
  Package, 
  Wrench, 
  LogOut,
  LogIn,
  Phone,
  LayoutDashboard,
  Users,
  BarChart3,
  Tags,
  FolderTree,
  ShieldCheck
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { useCartStore } from "@/store/cart"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { data: session, isPending } = useSession()
  const { itemCount } = useCartStore()

  // Type-safe role check
  const user = session?.user as { role?: string } | undefined
  const isAdmin = user?.role === "admin"

  return (
    <header className="fixed rounded-4xl mt-4 border border-gray-300 top-0 w-full z-50 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">🔧</span>
            </div>
            <span className="font-bold text-sm text-foreground hidden sm:inline">
              Sunny&apos;s Computer Repair
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-foreground hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition-colors">
              Services
            </Link>
            <Link href="/repair" className="text-foreground hover:text-primary transition-colors">
              Repair Request
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <Link href="/cart" className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                  {itemCount}
                </Badge>
              )}
            </Link>

            {/* User Menu or Auth Button */}
            {session?.user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline">
                      {session.user.name || session.user.email}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="flex items-center gap-2">
                      <Package className="w-4 h-4" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/repairs" className="flex items-center gap-2">
                      <Wrench className="w-4 h-4" />
                      My Repairs
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" />
                        Admin Functions
                      </DropdownMenuLabel>
                      <DropdownMenuItem asChild>
                        <Link href="/admin" className="flex items-center gap-2">
                          <LayoutDashboard className="w-4 h-4" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/products" className="flex items-center gap-2">
                          <Package className="w-4 h-4" />
                          Manage Products
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/brands" className="flex items-center gap-2">
                          <Tags className="w-4 h-4" />
                          Manage Brands
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/categories" className="flex items-center gap-2">
                          <FolderTree className="w-4 h-4" />
                          Manage Categories
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/repairs" className="flex items-center gap-2">
                          <Wrench className="w-4 h-4" />
                          Manage Repairs
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/customers" className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          Manage Customers
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/analytics" className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4" />
                          Analytics
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()} className="flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild className="hidden sm:inline-flex">
                <Link href="/sign-in" className="gap-2">
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Link>
              </Button>
            )}

            {/* Emergency Repair Button */}
            <Button asChild className="hidden lg:inline-flex bg-red-600 rounded-4xl p-6 text-white hover:bg-red-700">
              <Link href="tel:+919915478886" className="gap-2">
                <Phone className="w-4 h-4" />
                Emergency Repair
              </Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/products" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Products
            </Link>
            <Link href="/services" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Services
            </Link>
            <Link href="/repair" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Repair Request
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-muted rounded-lg">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Contact
            </Link>
            {!session?.user && (
              <Button asChild className="w-full">
                <Link href="/sign-in" className="gap-2">
                  <LogIn className="w-4 h-4" />
                  Sign In
                </Link>
              </Button>
            )}
            <Button asChild className="w-1/2 p-6 rounded-4xl bg-red-600 hover:bg-red-700">
              <Link href="tel:+919915478886" className="gap-2">
                <Phone className="w-4 h-4" />
                Emergency Repair
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
