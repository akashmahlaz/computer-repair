"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-6 w-full rounded-4xl border border-blue-400 z-50 bg-background border-b ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">⚙</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Sunny Computer</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-primary transition-colors">
              Services
            </a>
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Why Us
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
            <Button className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              Book Repair
            </Button>
            <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="#services" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Services
            </a>
            <a href="#features" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Why Us
            </a>
            <a href="#contact" className="block px-4 py-2 hover:bg-muted rounded-lg">
              Contact
            </a>
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Book Repair</Button>
          </nav>
        )}
      </div>
    </header>
  )
}
