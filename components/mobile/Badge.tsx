"use client"

import { ReactNode } from "react"

interface BadgeProps {
  children: ReactNode
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | "outline"
  size?: "sm" | "md" | "lg"
  className?: string
}

export function Badge({
  children,
  variant = "default",
  size = "md",
  className = "",
}: BadgeProps) {
  const variantClasses = {
    default: "bg-gray-100 text-gray-900",
    primary: "bg-blue-100 text-blue-900",
    secondary: "bg-purple-100 text-purple-900",
    success: "bg-green-100 text-green-900",
    warning: "bg-yellow-100 text-yellow-900",
    danger: "bg-red-100 text-red-900",
    outline: "bg-transparent border-2 border-gray-300 text-gray-700",
  }

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  }

  return (
    <span
      className={`
        inline-flex items-center justify-center
        font-semibold rounded-full
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}

interface StatusBadgeProps {
  status: "available" | "low-stock" | "out-of-stock" | "new" | "featured" | "sale"
  className?: string
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const statusConfig = {
    available: { text: "In Stock", variant: "success" as const },
    "low-stock": { text: "Low Stock", variant: "warning" as const },
    "out-of-stock": { text: "Out of Stock", variant: "danger" as const },
    new: { text: "New", variant: "primary" as const },
    featured: { text: "Featured", variant: "secondary" as const },
    sale: { text: "Sale", variant: "danger" as const },
  }

  const config = statusConfig[status]

  return (
    <Badge variant={config.variant} className={className}>
      {config.text}
    </Badge>
  )
}

interface CountBadgeProps {
  count: number
  max?: number
  variant?: "default" | "primary" | "danger"
  className?: string
}

export function CountBadge({
  count,
  max = 99,
  variant = "primary",
  className = "",
}: CountBadgeProps) {
  const displayCount = count > max ? `${max}+` : count

  if (count === 0) return null

  return (
    <Badge variant={variant} size="sm" className={`min-w-5 ${className}`}>
      {displayCount}
    </Badge>
  )
}
