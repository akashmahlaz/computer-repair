"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface PaymentGateway {
  name: string
  provider: string
  status: string
}

interface Settings {
  currency: string
  currencySymbol: string
  timezone: string
  language: string
  taxRate: number
  taxLabel: string
  freeShippingThreshold: number
  paymentGateways: PaymentGateway[]
}

interface SettingsContextType {
  settings: Settings
  loading: boolean
  refresh: () => Promise<void>
}

const defaultSettings: Settings = {
  currency: 'INR',
  currencySymbol: '₹',
  timezone: 'Asia/Kolkata',
  language: 'en',
  taxRate: 18,
  taxLabel: 'GST',
  freeShippingThreshold: 5000,
  paymentGateways: []
}

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  loading: true,
  refresh: async () => {}
})

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings)
  const [loading, setLoading] = useState(true)

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data.settings)
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSettings()
  }, [])

  return (
    <SettingsContext.Provider value={{ settings, loading, refresh: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return context
}
