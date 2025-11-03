"use client"

import { ReactNode } from "react"

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hoverable?: boolean
  noPadding?: boolean
}

export function Card({
  children,
  className = "",
  onClick,
  hoverable = false,
  noPadding = false,
}: CardProps) {
  const baseStyles = "bg-white rounded-2xl shadow-md transition-all duration-200 touch-manipulation"
  const hoverStyles = hoverable
    ? "hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
    : ""
  const paddingStyles = noPadding ? "" : "p-4"
  const clickableStyles = onClick ? "cursor-pointer" : ""

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${paddingStyles} ${clickableStyles} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onClick()
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
}

export function CardHeader({ children, className = "" }: CardHeaderProps) {
  return <div className={`mb-4 ${className}`}>{children}</div>
}

interface CardTitleProps {
  children: ReactNode
  className?: string
}

export function CardTitle({ children, className = "" }: CardTitleProps) {
  return <h3 className={`text-xl font-bold text-gray-900 ${className}`}>{children}</h3>
}

interface CardDescriptionProps {
  children: ReactNode
  className?: string
}

export function CardDescription({ children, className = "" }: CardDescriptionProps) {
  return <p className={`text-sm text-gray-600 mt-1 ${className}`}>{children}</p>
}

interface CardContentProps {
  children: ReactNode
  className?: string
}

export function CardContent({ children, className = "" }: CardContentProps) {
  return <div className={className}>{children}</div>
}

interface CardFooterProps {
  children: ReactNode
  className?: string
}

export function CardFooter({ children, className = "" }: CardFooterProps) {
  return <div className={`mt-4 pt-4 border-t border-gray-100 ${className}`}>{children}</div>
}
