"use client"

import { ReactNode, useState } from "react"

interface TabItem {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

interface TabsProps {
  tabs: TabItem[]
  activeTab: string
  onTabChange: (tabId: string) => void
  variant?: "default" | "pills"
  className?: string
}

export function Tabs({
  tabs,
  activeTab,
  onTabChange,
  variant = "default",
  className = "",
}: TabsProps) {
  const activeTabData = tabs.find((tab) => tab.id === activeTab)

  return (
    <div className={`w-full ${className}`}>
      {/* Tab List */}
      <div
        className={`
          flex gap-2 mb-6
          ${variant === "default" ? "border-b-2 border-gray-200" : ""}
        `}
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeTab}
            aria-disabled={tab.disabled}
            onClick={() => !tab.disabled && onTabChange(tab.id)}
            disabled={tab.disabled}
            className={`
              min-h-11 px-6 py-3 font-medium rounded-t-xl
              transition-all duration-200 touch-manipulation
              focus:outline-none focus:ring-4 focus:ring-blue-100
              ${
                tab.id === activeTab
                  ? variant === "default"
                    ? "text-blue-600 border-b-2 border-blue-600 -mb-0.5"
                    : "bg-blue-600 text-white shadow-lg"
                  : variant === "default"
                  ? "text-gray-600 hover:text-gray-900 active:bg-gray-100"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300"
              }
              ${tab.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div role="tabpanel" className="animate-fadeIn">
        {activeTabData?.content}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-in;
        }
      `}</style>
    </div>
  )
}

interface AccordionItem {
  id: string
  title: string
  content: ReactNode
  disabled?: boolean
}

interface AccordionProps {
  items: AccordionItem[]
  allowMultiple?: boolean
  defaultOpen?: string[]
  className?: string
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultOpen = [],
  className = "",
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen)

  const toggleItem = (itemId: string) => {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
      )
    } else {
      setOpenItems((prev) => (prev.includes(itemId) ? [] : [itemId]))
    }
  }

  return (
    <div className={`w-full space-y-3 ${className}`}>
      {items.map((item) => {
        const isOpen = openItems.includes(item.id)

        return (
          <div
            key={item.id}
            className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden"
          >
            {/* Accordion Header */}
            <button
              type="button"
              onClick={() => !item.disabled && toggleItem(item.id)}
              disabled={item.disabled}
              className={`
                w-full min-h-11 px-6 py-4 text-left
                flex items-center justify-between
                font-medium text-gray-900
                transition-colors duration-200 touch-manipulation
                focus:outline-none focus:ring-4 focus:ring-blue-100
                ${item.disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50 active:bg-gray-100"}
              `}
            >
              <span>{item.title}</span>
              <svg
                className={`w-5 h-5 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Accordion Content */}
            {isOpen && (
              <div className="px-6 py-4 border-t-2 border-gray-200 animate-slideDown">
                {item.content}
              </div>
            )}
          </div>
        )
      })}

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
