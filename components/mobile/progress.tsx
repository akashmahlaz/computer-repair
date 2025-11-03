import React from "react"

export interface ProgressProps {
  value?: number
  max?: number
  className?: string
  indicatorClassName?: string
  showLabel?: boolean
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, max = 100, className = "", indicatorClassName = "", showLabel = false }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={`relative h-4 w-full overflow-hidden rounded-full bg-gray-200 ${className}`}
      >
        <div
          className={`h-full bg-linear-to-r from-blue-500 to-blue-600 transition-all duration-500 ease-out ${indicatorClassName}`}
          style={{ width: `${percentage}%` }}
        >
          {showLabel && (
            <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      </div>
    )
  }
)

Progress.displayName = "Progress"
