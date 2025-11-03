import React from "react"

export interface SeparatorProps {
  className?: string
  orientation?: "horizontal" | "vertical"
}

export const Separator: React.FC<SeparatorProps> = ({ 
  className = "", 
  orientation = "horizontal" 
}) => {
  const baseClasses = orientation === "horizontal" 
    ? "h-px w-full" 
    : "w-px h-full"
  
  return (
    <div 
      role="separator"
      aria-orientation={orientation}
      className={`bg-border ${baseClasses} ${className}`}
    />
  )
}
