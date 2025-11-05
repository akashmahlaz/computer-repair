"use client"

import { useState } from "react"
import { useSession } from "@/lib/auth.client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import { Wrench, Phone, MapPin, Clock, CheckCircle2, Loader2 } from "lucide-react"

const deviceTypes = [
  { value: "laptop", label: "Laptop" },
  { value: "desktop", label: "Desktop Computer" },
  { value: "smartphone", label: "Smartphone" },
  { value: "tablet", label: "Tablet" },
  { value: "printer", label: "Printer" },
  { value: "other", label: "Other Device" }
]

const brands = [
  { value: "Dell", label: "Dell" },
  { value: "HP", label: "HP" },
  { value: "Lenovo", label: "Lenovo" },
  { value: "Apple", label: "Apple" },
  { value: "ASUS", label: "ASUS" },
  { value: "Acer", label: "Acer" },
  { value: "Samsung", label: "Samsung" },
  { value: "Other", label: "Other" }
]

const urgencyLevels = [
  { value: "low", label: "Low - Within 1 week" },
  { value: "medium", label: "Medium - Within 3 days" },
  { value: "high", label: "High - Within 24 hours" }
]

export default function RepairRequestPage() {
  const { data: session } = useSession()
  const router = useRouter()
  
  const [formData, setFormData] = useState({
    deviceType: "",
    brand: "",
    deviceModel: "",
    issueDescription: "",
    urgency: "medium",
    phone: "",
    pickupAddress: ""
  })

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      toast.error("Please sign in to submit a repair request")
      router.push("/auth/sign-in")
      return
    }

    if (!formData.deviceType || !formData.brand || !formData.issueDescription || !formData.phone) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)

    try {
      const repairData = {
        deviceType: formData.deviceType,
        brand: formData.brand,
        deviceModel: formData.deviceModel || "Not specified",
        issueDescription: formData.issueDescription,
        urgency: formData.urgency,
        customerInfo: {
          name: session.user?.name || "",
          phone: formData.phone,
          email: session.user?.email || "",
          address: formData.pickupAddress || ""
        }
      }

      const response = await fetch("/api/repairs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(repairData)
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to submit repair request")
      }

      const result = await response.json()
      
      setSubmitted(true)
      toast.success(`Repair request submitted! Ticket: ${result.repairNumber}`)
      
      setTimeout(() => {
        router.push("/repairs")
      }, 2000)

    } catch (error) {
      console.error("Repair request error:", error)
      toast.error(error instanceof Error ? error.message : "Failed to submit request")
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-8 pb-8">
            <Wrench className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-bold mb-2">Sign In Required</h2>
            <p className="text-muted-foreground mb-6">
              Please sign in to submit a repair request
            </p>
            <Button onClick={() => router.push("/auth/sign-in")} className="w-full">
              Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto text-center">
          <CardContent className="pt-8 pb-8">
            <CheckCircle2 className="h-16 w-16 mx-auto mb-4 text-green-500" />
            <h2 className="text-2xl font-bold mb-2">Request Submitted!</h2>
            <p className="text-muted-foreground mb-4">
              We have received your repair request. Our team will contact you shortly.
            </p>
            <p className="text-sm text-muted-foreground">
              Redirecting to your repairs...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900 py-6 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-3 sm:mb-4">
              <Wrench className="h-7 w-7 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Request Repair Service</h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              Fill out the form below and we will get back to you shortly
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Device Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="deviceType" className="required">Device Type</Label>
                  <Select
                    value={formData.deviceType}
                    onValueChange={(value) => handleInputChange("deviceType", value)}
                  >
                    <SelectTrigger id="deviceType">
                      <SelectValue placeholder="Select device type" />
                    </SelectTrigger>
                    <SelectContent>
                      {deviceTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="brand" className="required">Brand</Label>
                  <Select
                    value={formData.brand}
                    onValueChange={(value) => handleInputChange("brand", value)}
                  >
                    <SelectTrigger id="brand">
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((brand) => (
                        <SelectItem key={brand.value} value={brand.value}>
                          {brand.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="deviceModel">Model (Optional)</Label>
                  <Input
                    id="deviceModel"
                    value={formData.deviceModel}
                    onChange={(e) => handleInputChange("deviceModel", e.target.value)}
                    placeholder="e.g., ThinkPad X1, MacBook Pro"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">What is Wrong?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="issueDescription" className="required">Describe the Issue</Label>
                  <Textarea
                    id="issueDescription"
                    value={formData.issueDescription}
                    onChange={(e) => handleInputChange("issueDescription", e.target.value)}
                    placeholder="Please describe the problem in detail..."
                    rows={4}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Be as specific as possible for faster diagnosis
                  </p>
                </div>

                <div>
                  <Label htmlFor="urgency" className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Urgency Level
                  </Label>
                  <Select
                    value={formData.urgency}
                    onValueChange={(value) => handleInputChange("urgency", value)}
                  >
                    <SelectTrigger id="urgency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {urgencyLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Contact Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="phone" className="required flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <Label htmlFor="pickupAddress" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Pickup Address (Optional)
                  </Label>
                  <Textarea
                    id="pickupAddress"
                    value={formData.pickupAddress}
                    onChange={(e) => handleInputChange("pickupAddress", e.target.value)}
                    placeholder="Enter address if you need pickup service"
                    rows={2}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Leave blank if you will drop off the device
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.back()}
                className="flex-1 order-2 sm:order-1"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="flex-1 order-1 sm:order-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Wrench className="mr-2 h-4 w-4" />
                    Submit Request
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-center text-muted-foreground">
              * Required fields. We will contact you within 24 hours to confirm your repair request.
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
