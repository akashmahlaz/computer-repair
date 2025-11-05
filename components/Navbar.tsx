"use client"

import { useState } from "react"
import { useSession, signOut } from "@/lib/auth.client"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Menu, MenuItem, HoveredLink } from "@/components/ui/navbar-menu"
import { 
  ShoppingCart, 
  User, 
  LogOut,
  Phone,
  Menu as MenuIcon,
  X,
  Home,
  Package,
  Wrench,
  Info,
  Mail,
  ChevronDown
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
  const [active, setActive] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const { data: session } = useSession()
  const { itemCount } = useCartStore()

  const user = session?.user as { role?: string } | undefined
  const isAdmin = user?.role === "admin"

  return (
    <div className={cn("fixed top-2 inset-x-0 max-w-7xl mx-auto z-50 px-2 sm:px-4")}>
      <div className="flex items-center justify-between bg-white dark:bg-black rounded-full border border-gray-200 dark:border-white/20 shadow-lg px-3 sm:px-6 py-2">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 shrink-0">
          <Image 
            src="/sunny.jpg" 
            alt="Sunny Computers Logo" 
            width={40} 
            height={40} 
            className="w-7 h-7 sm:w-10 sm:h-10 object-contain rounded-full"
          />
          <span className="font-bold text-sm sm:text-lg text-black dark:text-white hidden sm:block">
            Sunny Computers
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
            
            <Link href="/repairs">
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
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden h-8 w-8 p-0 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Professional Mobile Menu Overlay */}
      {mobileOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          
          {/* Slide-in Menu */}
          <div className="fixed top-0 right-0 h-full w-[85vw] max-w-[400px] bg-white dark:bg-gray-900 shadow-2xl z-50 lg:hidden overflow-y-auto animate-slide-in">
            {/* Menu Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-3">
                <Image 
                  src="/sunny.jpg" 
                  alt="Sunny Computers" 
                  width={40} 
                  height={40} 
                  className="w-10 h-10 object-contain rounded-full"
                />
                <div>
                  <h2 className="font-bold text-lg text-gray-900 dark:text-white">Sunny Computers</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Computer Repair & Services</p>
                </div>
              </div>
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {/* User Info Section */}
            {session?.user && (
              <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate">{session.user.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{session.user.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Links */}
            <nav className="p-6 space-y-1">
              <Link 
                href="/" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                onClick={() => setMobileOpen(false)}
              >
                <Home className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                <span className="font-medium text-gray-900 dark:text-white">Home</span>
              </Link>

              <Link 
                href="/products" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                onClick={() => setMobileOpen(false)}
              >
                <Package className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                <span className="font-medium text-gray-900 dark:text-white">Products</span>
              </Link>

              {/* Services Section */}
              <div className="space-y-1">
                <button 
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <Wrench className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                    <span className="font-medium text-gray-900 dark:text-white">Services</span>
                  </div>
                  <ChevronDown className={cn(
                    "w-4 h-4 text-gray-600 dark:text-gray-400 transition-transform",
                    servicesOpen && "rotate-180"
                  )} />
                </button>
                
                {servicesOpen && (
                  <div className="ml-12 space-y-1 py-2">
                    <Link 
                      href="/services/cctv" 
                      className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      CCTV Camera Setup
                    </Link>
                    <Link 
                      href="/services/csc" 
                      className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      CSC Services
                    </Link>
                    <Link 
                      href="/services/money-transfer" 
                      className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      Western Union - MoneyGram
                    </Link>
                    <Link 
                      href="/services/vehicle-insurance" 
                      className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      Vehicle Insurance
                    </Link>
                  </div>
                )}
              </div>

              <Link 
                href="/repairs" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                onClick={() => setMobileOpen(false)}
              >
                <Wrench className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                <span className="font-medium text-gray-900 dark:text-white">Repairs</span>
              </Link>

              <Link 
                href="/about" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                onClick={() => setMobileOpen(false)}
              >
                <Info className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                <span className="font-medium text-gray-900 dark:text-white">About</span>
              </Link>

              <Link 
                href="/contact" 
                className="flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                onClick={() => setMobileOpen(false)}
              >
                <Mail className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-blue-600" />
                <span className="font-medium text-gray-900 dark:text-white">Contact</span>
              </Link>
            </nav>

            {/* User Actions */}
            {session?.user && (
              <div className="p-6 space-y-2 border-t border-gray-200 dark:border-gray-800">
                <Link 
                  href="/dashboard" 
                  className="block px-4 py-3 text-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  href="/orders" 
                  className="block px-4 py-3 text-center bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  My Orders
                </Link>
                {isAdmin && (
                  <Link 
                    href="/admin" 
                    className="block px-4 py-3 text-center bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Admin Panel
                  </Link>
                )}
                <button 
                  onClick={() => {
                    signOut()
                    setMobileOpen(false)
                  }}
                  className="w-full px-4 py-3 text-center bg-red-50 dark:bg-red-950 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}

            {!session?.user && (
              <div className="p-6 border-t border-gray-200 dark:border-gray-800">
                <Link 
                  href="/sign-in" 
                  className="block px-4 py-3 text-center bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
              </div>
            )}

            {/* Emergency Call Button */}
            <div className="p-6 pt-0">
              <a 
                href="tel:+919915478886"
                className="flex items-center justify-center space-x-2 px-4 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-xl font-bold shadow-lg transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>Emergency Call</span>
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
