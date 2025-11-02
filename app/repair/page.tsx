"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth.client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { 
  Wrench, 
  Upload, 
  AlertCircle, 
  CheckCircle, 
  Phone,
  Calendar,
  DollarSign,
  Timer
} from "lucide-react"
import { toast } from "react-hot-toast"
import Link from "next/link"

const deviceTypes = [
  "Laptop",
  "Desktop Computer", 
  "Gaming PC",
  "All-in-One PC",
  "Tablet",
  "Smartphone",
  "Monitor",
  "Printer",
  "Router/Networking",
  "External Hard Drive",
  "Other"
]

const commonBrands = [
  "Dell", "HP", "Lenovo", "ASUS", "Acer", "MSI", "Apple", "Microsoft",
  "Samsung", "LG", "Sony", "Toshiba", "Alienware", "Other"
]

const issueCategories = [
  "Won't turn on",
  "Blue screen/crashes",
  "Running slow",
  "Virus/malware",
  "Hardware replacement",
  "Screen issues",
  "Keyboard/touchpad",
  "Overheating",
  "No internet/WiFi", 
  "Data recovery",
  "Software installation",
  "Password reset",
  "Custom build/upgrade",
  "Other"
]

export default function RepairRequestPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    deviceType: "",
    brand: "",
    deviceModel: "",
    issueCategory: "",
    issueDescription: "",
    urgency: "medium",
    contactPhone: "",
    preferredContact: "phone",
    images: [] as File[]
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length + formData.images.length > 5) {
      toast.error("Maximum 5 images allowed")
      return
    }
    setFormData(prev => ({ ...prev, images: [...prev.images, ...files] }))
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!session) {
      toast.error("Please sign in to submit a repair request")
      router.push("/auth/sign-in")
      return
    }

    if (!formData.deviceType || !formData.brand || !formData.issueDescription) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)
    
    try {
      // Generate ticket number
      const ticketNumber = `SR${Date.now().toString().slice(-6)}`
      
      // In a real app, you'd upload images to Cloudinary and submit to your API
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success(`Repair request submitted! Ticket #${ticketNumber}`)
      router.push(`/repairs/${ticketNumber}`)
    } catch (error) {
      toast.error("Failed to submit repair request. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Wrench className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Sign In Required</h2>
            <p className="text-muted-foreground">
              Please sign in to submit a repair request and track your device.
            </p>
            <Button asChild className="w-full">
              <Link href="/auth/sign-in">
                Sign In
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Submit Repair Request</h1>
          <p className="text-muted-foreground">
            Tell us about your device and the issue you&apos;re experiencing. We&apos;ll get back to you within 2 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    Device Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="deviceType">Device Type *</Label>
                      <Select value={formData.deviceType} onValueChange={(value) => handleInputChange("deviceType", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select device type" />
                        </SelectTrigger>
                        <SelectContent>
                          {deviceTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="brand">Brand *</Label>
                      <Select value={formData.brand} onValueChange={(value) => handleInputChange("brand", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select brand" />
                        </SelectTrigger>
                        <SelectContent>
                          {commonBrands.map((brand) => (
                            <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="model">Model</Label>
                    <Input
                      id="model"
                      placeholder="e.g., Dell Inspiron 15 3000, MacBook Pro 13-inch"
                      value={formData.deviceModel}
                      onChange={(e) => handleInputChange("deviceModel", e.target.value)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Issue Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="issueCategory">Issue Category</Label>
                    <Select value={formData.issueCategory} onValueChange={(value) => handleInputChange("issueCategory", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select issue category" />
                      </SelectTrigger>
                      <SelectContent>
                        {issueCategories.map((category) => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="issueDescription">Detailed Description *</Label>
                    <Textarea
                      id="issueDescription"
                      placeholder="Please describe the issue in detail. Include any error messages, when it started, and what you were doing when it occurred."
                      value={formData.issueDescription}
                      onChange={(e) => handleInputChange("issueDescription", e.target.value)}
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="urgency">Urgency Level</Label>
                    <Select value={formData.urgency} onValueChange={(value) => handleInputChange("urgency", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low - Can wait a few days</SelectItem>
                        <SelectItem value="medium">Medium - Within 24-48 hours</SelectItem>
                        <SelectItem value="high">High - Same day preferred</SelectItem>
                        <SelectItem value="urgent">Urgent - ASAP (additional fees may apply)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    Photos (Optional)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Upload photos of your device, error screens, or damage (max 5 images, 10MB each)
                  </p>
                  <div>
                    <Input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="cursor-pointer"
                    />
                  </div>
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {formData.images.map((file, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center text-sm text-muted-foreground">
                            {file.name}
                          </div>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      placeholder="Your phone number"
                      value={formData.contactPhone}
                      onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                    <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange("preferredContact", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="sms">Text Message</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Timer className="w-4 h-4 mr-2 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Submit Repair Request
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>What to Expect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium">Quick Response</div>
                    <div className="text-sm text-muted-foreground">We&apos;ll contact you within 2 hours</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <DollarSign className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium">Free Diagnosis</div>
                    <div className="text-sm text-muted-foreground">No charge for initial assessment</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-medium">Fast Turnaround</div>
                    <div className="text-sm text-muted-foreground">Most repairs done same day</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Service Areas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Badge variant="outline">Hardware Repair</Badge>
                  <Badge variant="outline">Software Issues</Badge>
                  <Badge variant="outline">Virus Removal</Badge>
                  <Badge variant="outline">Data Recovery</Badge>
                  <Badge variant="outline">Performance Optimization</Badge>
                  <Badge variant="outline">Custom Builds</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="text-center space-y-2">
                  <Phone className="w-8 h-8 mx-auto text-primary" />
                  <div className="font-semibold">Need Immediate Help?</div>
                  <div className="text-sm text-muted-foreground">Call us directly</div>
                  <Button variant="outline" className="w-full">
                    (555) 123-TECH
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}