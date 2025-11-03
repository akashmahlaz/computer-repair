"use client"

import { ReactNode } from "react"

interface LabelProps {
  children: ReactNode
  htmlFor?: string
  required?: boolean
  className?: string
}

export function Label({ children, htmlFor, required, className = "" }: LabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-sm font-medium text-gray-900 mb-2 ${className}`}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  )
}

interface RadioGroupProps {
  value?: string
  onValueChange?: (value: string) => void
  children: ReactNode
  className?: string
  name?: string
}

export function RadioGroup({ children, className = "" }: RadioGroupProps) {
  return (
    <div className={`space-y-3 ${className}`} role="radiogroup">
      {children}
    </div>
  )
}

interface RadioGroupItemProps {
  value: string
  id: string
  label: string
  description?: string
  disabled?: boolean
  checked?: boolean
  onChange?: (value: string) => void
  className?: string
}

export function RadioGroupItem({
  value: itemValue,
  id,
  label,
  description,
  disabled = false,
  checked = false,
  onChange,
  className = "",
}: RadioGroupItemProps) {
  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-200 touch-manipulation
        ${checked ? "border-blue-600 bg-blue-50" : "border-gray-300"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-blue-300 active:scale-[0.99]"}
        ${className}
      `}
      onClick={() => !disabled && onChange?.(itemValue)}
    >
      <input
        type="radio"
        id={id}
        value={itemValue}
        checked={checked}
        disabled={disabled}
        onChange={() => onChange?.(itemValue)}
        className="mt-1 w-5 h-5 accent-blue-600 cursor-pointer touch-manipulation"
      />
      <label htmlFor={id} className="flex-1 cursor-pointer">
        <div className="font-medium text-gray-900">{label}</div>
        {description && <div className="text-sm text-gray-600 mt-1">{description}</div>}
      </label>
    </div>
  )
}

interface CheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  className?: string
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  className = "",
}: CheckboxProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        disabled={disabled}
        className="w-5 h-5 rounded accent-blue-600 cursor-pointer touch-manipulation disabled:opacity-50"
      />
      {label && (
        <label
          className={`text-sm font-medium text-gray-900 ${
            disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
          onClick={() => !disabled && onCheckedChange(!checked)}
        >
          {label}
        </label>
      )}
    </div>
  )
}
