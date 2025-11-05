"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Loader2, Globe, Shield, Truck, CreditCard, Trash2, Plus } from "lucide-react"

interface PaymentGateway {
  name: string
  provider: "razorpay" | "stripe" | "paypal" | "phonepe" | "cod"
  keyId?: string
  keySecret?: string
  enabled: boolean
  status: "active" | "inactive"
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

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState<Settings>({
    currency: "INR",
    currencySymbol: "₹",
    timezone: "Asia/Kolkata",
    language: "en",
    taxRate: 18,
    taxLabel: "GST",
    freeShippingThreshold: 5000,
    paymentGateways: []
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data.settings)
      }
    } catch (error) {
      console.error('Fetch settings error:', error)
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })

      if (!response.ok) throw new Error('Failed to save')

      toast.success('Settings saved successfully!')
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const handleInputChange = (field: keyof Settings, value: string | number) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  const updatePaymentGateway = (index: number, field: keyof PaymentGateway, value: string | boolean) => {
    const updated = [...settings.paymentGateways]
    updated[index] = { ...updated[index], [field]: value }
    setSettings(prev => ({ ...prev, paymentGateways: updated }))
  }

  const addPaymentGateway = () => {
    const newGateway: PaymentGateway = {
      name: '',
      provider: 'razorpay',
      enabled: false,
      status: 'inactive'
    }
    setSettings(prev => ({
      ...prev,
      paymentGateways: [...prev.paymentGateways, newGateway]
    }))
  }

  const removePaymentGateway = (index: number) => {
    setSettings(prev => ({
      ...prev,
      paymentGateways: prev.paymentGateways.filter((_, i) => i !== index)
    }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Configure global settings for your e-commerce platform
        </p>
      </div>

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            General Settings
          </CardTitle>
          <CardDescription>
            Basic configuration for your store
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Input
                id="currency"
                value={settings.currency}
                onChange={(e) => handleInputChange('currency', e.target.value)}
                placeholder="INR"
              />
            </div>
            <div>
              <Label htmlFor="currencySymbol">Currency Symbol</Label>
              <Input
                id="currencySymbol"
                value={settings.currencySymbol}
                onChange={(e) => handleInputChange('currencySymbol', e.target.value)}
                placeholder="₹"
              />
            </div>
            <div>
              <Label htmlFor="timezone">Timezone</Label>
              <Input
                id="timezone"
                value={settings.timezone}
                onChange={(e) => handleInputChange('timezone', e.target.value)}
                placeholder="Asia/Kolkata"
              />
            </div>
            <div>
              <Label htmlFor="language">Language</Label>
              <Input
                id="language"
                value={settings.language}
                onChange={(e) => handleInputChange('language', e.target.value)}
                placeholder="en"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tax Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Tax Settings
          </CardTitle>
          <CardDescription>
            Configure tax rates and labels
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                value={settings.taxRate}
                onChange={(e) => handleInputChange('taxRate', parseFloat(e.target.value))}
                placeholder="18"
              />
            </div>
            <div>
              <Label htmlFor="taxLabel">Tax Label</Label>
              <Input
                id="taxLabel"
                value={settings.taxLabel}
                onChange={(e) => handleInputChange('taxLabel', e.target.value)}
                placeholder="GST"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipping Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Shipping Settings
          </CardTitle>
          <CardDescription>
            Configure shipping thresholds
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="freeShippingThreshold">Free Shipping Threshold ({settings.currencySymbol})</Label>
            <Input
              id="freeShippingThreshold"
              type="number"
              value={settings.freeShippingThreshold}
              onChange={(e) => handleInputChange('freeShippingThreshold', parseFloat(e.target.value))}
              placeholder="5000"
            />
            <p className="text-sm text-muted-foreground mt-1">
              Orders above this amount will have free shipping
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Gateways */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Gateways
          </CardTitle>
          <CardDescription>
            Manage payment gateway integrations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {settings.paymentGateways.map((gateway, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{gateway.name || 'New Gateway'}</h3>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`gateway-${index}-enabled`}>Enabled</Label>
                    <Switch
                      id={`gateway-${index}-enabled`}
                      checked={gateway.enabled}
                      onCheckedChange={(checked) => updatePaymentGateway(index, 'enabled', checked)}
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removePaymentGateway(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Gateway Name</Label>
                  <Input
                    value={gateway.name}
                    onChange={(e) => updatePaymentGateway(index, 'name', e.target.value)}
                    placeholder="Razorpay"
                  />
                </div>
                <div>
                  <Label>Provider</Label>
                  <select
                    className="w-full border rounded-md px-3 py-2"
                    value={gateway.provider}
                    onChange={(e) => updatePaymentGateway(index, 'provider', e.target.value)}
                  >
                    <option value="razorpay">Razorpay</option>
                    <option value="stripe">Stripe</option>
                    <option value="paypal">PayPal</option>
                    <option value="phonepe">PhonePe</option>
                    <option value="cod">Cash on Delivery</option>
                  </select>
                </div>

                {gateway.provider !== 'cod' && (
                  <>
                    <div>
                      <Label>API Key / Key ID</Label>
                      <Input
                        type="password"
                        value={gateway.keyId || ''}
                        onChange={(e) => updatePaymentGateway(index, 'keyId', e.target.value)}
                        placeholder="Enter API key"
                      />
                    </div>
                    <div>
                      <Label>API Secret</Label>
                      <Input
                        type="password"
                        value={gateway.keySecret || ''}
                        onChange={(e) => updatePaymentGateway(index, 'keySecret', e.target.value)}
                        placeholder="Enter API secret"
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <div className={`px-2 py-1 rounded text-xs ${
                  gateway.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {gateway.status}
                </div>
              </div>
            </div>
          ))}

          <Button
            variant="outline"
            onClick={addPaymentGateway}
            className="w-full"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Payment Gateway
          </Button>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-4">
        <Button
          variant="outline"
          onClick={fetchSettings}
          disabled={saving}
        >
          Reset
        </Button>
        <Button
          onClick={handleSave}
          disabled={saving}
        >
          {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          Save Settings
        </Button>
      </div>
    </div>
  )
}
