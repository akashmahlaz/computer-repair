"use client"

import { forwardRef, ButtonHTMLAttributes } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"
  size?: "sm" | "md" | "lg" | "icon"
  fullWidth?: boolean
  isLoading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = "",
      variant = "primary",
      size = "md",
      fullWidth = false,
      isLoading = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none touch-manipulation outline-none focus-visible:ring-2 focus-visible:ring-offset-2"

    const variants = {
      primary:
        "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 focus-visible:ring-blue-500",
      secondary:
        "bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-lg hover:shadow-xl focus-visible:ring-gray-500",
      outline:
        "border-2 border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus-visible:ring-gray-400",
      ghost:
        "text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-400",
      danger:
        "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 focus-visible:ring-red-500",
    }

    const sizes = {
      sm: "text-sm px-3 py-2 rounded-lg min-h-[36px]",
      md: "text-base px-4 py-3 rounded-xl min-h-[44px]",
      lg: "text-lg px-6 py-4 rounded-xl min-h-[52px]",
      icon: "p-3 rounded-xl min-h-[44px] min-w-[44px]",
    }

    const widthClass = fullWidth ? "w-full" : ""

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : (
          children
        )}
      </button>
    )
  }
)

Button.displayName = "Button"
