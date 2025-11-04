"use client"

import { useState } from "react"
import { useSession, signOut } from "@/lib/auth.client"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Menu, MenuItem, HoveredLink } from "@/components/ui/navbar-menu"
import { 
  ShoppingCart, 
  User, 
  LogOut,
  Phone,
  Wrench,
  Menu as MenuIcon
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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Navbar() {
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: session } = useSession()
  const { itemCount } = useCartStore()

  const user = session?.user as { role?: string } | undefined
  const isAdmin = user?.role === "admin"

  return (
    <div className={cn("fixed top-2 inset-x-0 max-w-7xl mx-auto z-50 px-2 sm:px-4")}>
      <div className="flex items-center justify-between bg-white dark:bg-black rounded-full border border-gray-200 dark:border-white/20 shadow-lg px-3 sm:px-6 py-2">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-linear-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
            <Wrench className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
          </div>
          <span className="font-bold text-sm sm:text-lg text-black dark:text-white hidden sm:block">
            Sunny&apos;s Tech
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden lg:block">
          <Menu setActive={setActive}>
            <Link href="/products">
              <MenuItem setActive={setActive} active={active} item="Products" />
            </Link>
            
            <MenuItem setActive={setActive} active={active} item="Services">
              <div className="flex flex-col space-y-4 text-sm">
                <HoveredLink href="/services/cctv">CCTV Camera Setup</HoveredLink>
                <HoveredLink href="/services/csc">CSC Services</HoveredLink>
                <HoveredLink href="/services/money-transfer">Western Union - MoneyGram</HoveredLink>
                <HoveredLink href="/services/vehicle-insurance">Vehicle Insurance</HoveredLink>
              </div>
            </MenuItem>
            
            <Link href="/repair">
              <MenuItem setActive={setActive} active={active} item="Repairs" />
            </Link>
            
            <Link href="/about">
              <MenuItem setActive={setActive} active={active} item="About" />
            </Link>
            
            <Link href="/contact">
              <MenuItem setActive={setActive} active={active} item="Contact" />
            </Link>
          </Menu>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          {/* Cart */}
          <Link href="/cart" className="relative p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-gray-300" />
            {itemCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center p-0 text-[9px] sm:text-[10px] bg-blue-600">
                {itemCount}
              </Badge>
            )}
          </Link>

          {/* User Menu */}
          {session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center space-x-2 h-8 w-8 sm:h-9 sm:w-9 p-0">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">{session.user.name}</p>
                    <p className="text-xs text-gray-500">{session.user.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/orders">Orders</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/repairs">Repairs</Link>
                </DropdownMenuItem>
                {isAdmin && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin">Admin Panel</Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild size="sm" className="h-8 text-xs px-3 sm:h-9 sm:text-sm sm:px-4">
              <Link href="/sign-in">Sign In</Link>
            </Button>
          )}

          {/* Emergency CTA */}
          <Button asChild size="sm" className="hidden sm:flex h-9 bg-red-600 hover:bg-red-700 text-xs sm:text-sm px-3 sm:px-4">
            <Link href="tel:+919915478886">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              <span className="hidden md:inline">Emergency</span>
              <span className="md:hidden">Call</span>
            </Link>
          </Button>

          {/* Mobile Menu Toggle */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="lg:hidden h-8 w-8 p-0">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col space-y-4 mt-8">
                <Link 
                  href="/products" 
                  className="text-lg font-medium hover:text-blue-600 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Products
                </Link>
                <div className="space-y-2">
                  <p className="text-lg font-medium">Services</p>
                  <div className="flex flex-col space-y-2 pl-4">
                    <Link 
                      href="/services/cctv" 
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      CCTV Camera Setup
                    </Link>
                    <Link 
                      href="/services/csc" 
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      CSC Services
                    </Link>
                    <Link 
                      href="/services/money-transfer" 
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      Western Union - MoneyGram
                    </Link>
                    <Link 
                      href="/services/vehicle-insurance" 
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      Vehicle Insurance
                    </Link>
                  </div>
                </div>
                <Link 
                  href="/repair" 
                  className="text-lg font-medium hover:text-blue-600 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Repairs
                </Link>
                <Link 
                  href="/about" 
                  className="text-lg font-medium hover:text-blue-600 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  About
                </Link>
                <Link 
                  href="/contact" 
                  className="text-lg font-medium hover:text-blue-600 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>
                <Button asChild className="mt-4 bg-red-600 hover:bg-red-700">
                  <Link href="tel:+919915478886">
                    <Phone className="w-4 h-4 mr-2" />
                    Emergency Call
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  )
}
