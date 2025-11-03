"use client"

import { useRef } from "react"

interface SwitchProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  size?: "sm" | "md" | "lg"
  className?: string
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  size = "md",
  className = "",
}: SwitchProps) {
  const switchRef = useRef<HTMLButtonElement>(null)

  const sizeConfig = {
    sm: {
      container: "w-10 h-6",
      thumb: "w-4 h-4",
      translate: checked ? "translate-x-4" : "translate-x-1",
    },
    md: {
      container: "w-12 h-7",
      thumb: "w-5 h-5",
      translate: checked ? "translate-x-5" : "translate-x-1",
    },
    lg: {
      container: "w-14 h-8",
      thumb: "w-6 h-6",
      translate: checked ? "translate-x-6" : "translate-x-1",
    },
  }

  const config = sizeConfig[size]

  const handleToggle = () => {
    if (!disabled) {
      onCheckedChange(!checked)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleToggle()
    }
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        ref={switchRef}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className={`
          ${config.container}
          relative inline-flex items-center rounded-full
          transition-all duration-200 touch-manipulation
          focus:outline-none focus:ring-4 focus:ring-blue-100
          ${
            checked
              ? "bg-linear-to-r from-blue-500 to-blue-600"
              : "bg-gray-300"
          }
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer active:scale-95"}
        `}
      >
        <span
          className={`
            ${config.thumb}
            ${config.translate}
            inline-block rounded-full bg-white
            shadow-lg transition-transform duration-200
          `}
        />
      </button>

      {label && (
        <label
          onClick={!disabled ? handleToggle : undefined}
          className={`
            text-sm font-medium text-gray-900
            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          {label}
        </label>
      )}
    </div>
  )
}

interface SwitchGroupProps {
  items: Array<{
    id: string
    label: string
    checked: boolean
    disabled?: boolean
  }>
  onChange: (id: string, checked: boolean) => void
  className?: string
}

export function SwitchGroup({ items, onChange, className = "" }: SwitchGroupProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
        >
          <span className="text-sm font-medium text-gray-900">{item.label}</span>
          <Switch
            checked={item.checked}
            onCheckedChange={(checked) => onChange(item.id, checked)}
            disabled={item.disabled}
          />
        </div>
      ))}
    </div>
  )
}
