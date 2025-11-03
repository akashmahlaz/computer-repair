"use client"

import React, { useState, useRef, useEffect } from "react"

export interface DropdownMenuProps {
  children: React.ReactNode
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ children }) => {
  const [open, setOpen] = useState(false)
  
  return (
    <DropdownMenuContext.Provider value={{ open, setOpen }}>
      <div className="relative inline-block">
        {children}
      </div>
    </DropdownMenuContext.Provider>
  )
}

const DropdownMenuContext = React.createContext<{
  open: boolean
  setOpen: (open: boolean) => void
}>({ open: false, setOpen: () => {} })

export interface DropdownMenuTriggerProps {
  children: React.ReactNode
  asChild?: boolean
  className?: string
}

export const DropdownMenuTrigger: React.FC<DropdownMenuTriggerProps> = ({ children, className = "" }) => {
  const { open, setOpen } = React.useContext(DropdownMenuContext)
  
  return (
    <button
      onClick={() => setOpen(!open)}
      className={`touch-manipulation active:scale-95 transition-transform ${className}`}
      aria-expanded={open}
    >
      {children}
    </button>
  )
}

export interface DropdownMenuContentProps {
  children: React.ReactNode
  className?: string
  align?: "start" | "center" | "end"
}

export const DropdownMenuContent: React.FC<DropdownMenuContentProps> = ({ 
  children, 
  className = "",
  align = "end" 
}) => {
  const { open, setOpen } = React.useContext(DropdownMenuContext)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [open, setOpen])

  if (!open) return null

  const alignmentClasses = {
    start: "left-0",
    center: "left-1/2 -translate-x-1/2",
    end: "right-0"
  }

  return (
    <div
      ref={ref}
      className={`absolute top-full mt-2 z-50 min-w-48 rounded-2xl bg-white shadow-2xl border border-gray-200 py-2 animate-in fade-in-0 zoom-in-95 ${alignmentClasses[align]} ${className}`}
    >
      {children}
    </div>
  )
}

export interface DropdownMenuItemProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
}

export const DropdownMenuItem: React.FC<DropdownMenuItemProps> = ({ 
  children, 
  onClick,
  className = "",
  disabled = false
}) => {
  const { setOpen } = React.useContext(DropdownMenuContext)

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick()
      setOpen(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-100 transition-colors touch-manipulation active:scale-[0.98] flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  )
}

export interface DropdownMenuSeparatorProps {
  className?: string
}

export const DropdownMenuSeparator: React.FC<DropdownMenuSeparatorProps> = ({ className = "" }) => {
  return <div className={`my-1 h-px bg-gray-200 ${className}`} />
}

export interface DropdownMenuLabelProps {
  children: React.ReactNode
  className?: string
}

export const DropdownMenuLabel: React.FC<DropdownMenuLabelProps> = ({ children, className = "" }) => {
  return (
    <div className={`px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wide ${className}`}>
      {children}
    </div>
  )
}
