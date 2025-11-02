"use client"

import { useState } from "react"
import { useSession } from "@/lib/auth.client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { toast } from "react-hot-toast"
import { Upload, X, Plus, Minus, Wrench, Smartphone, Monitor, Printer } from "lucide-react"

const deviceTypes = [
  { value: "laptop", label: "Laptop", icon: Monitor },
  { value: "desktop", label: "Desktop Computer", icon: Monitor },
  { value: "smartphone", label: "Smartphone", icon: Smartphone },
  { value: "tablet", label: "Tablet", icon: Smartphone },
  { value: "printer", label: "Printer", icon: Printer },
  { value: "other", label: "Other", icon: Wrench }
]

const commonIssues = [
  "Screen not working",
  "Won't turn on",
  "Slow performance",
  "Overheating",
  "Battery issues",
  "Keyboard/mouse problems",
  "Software issues",
  "Virus/malware",
  "Data recovery",
  "Hardware upgrade",
  "Water damage",
  "Broken screen",
  "Charging problems",
  "Network connectivity issues"
]

const urgencyLevels = [
  { value: "low", label: "Low - Within 1 week", color: "bg-green-500" },
  { value: "medium", label: "Medium - Within 3 days", color: "bg-yellow-500" },
  { value: "high", label: "High - Within 24 hours", color: "bg-orange-500" },
  { value: "urgent", label: "Urgent - ASAP", color: "bg-red-500" }
]

export default function RepairRequestPage() {
  const { data: session } = useSession()
  const router = useRouter()
  
  const [formData, setFormData] = useState({
    deviceType: "",
    brand: "",
    deviceModel: "",
    serialNumber: "",
    issueDescription: "",
    selectedIssues: [] as string[],
    urgency: "",
    contactPreference: "phone",
    pickupAddress: "",
    dropoffPreferred: false,
    warrantyStatus: "unknown",
    previousRepairs: "",
    estimatedValue: "",
    backupNeeded: false,
    dataRecovery: false,
    customerNotes: ""
  })

  const [uploadedImages, setUploadedImages] = useState<File[]>([])
  const [loading, setLoading] = useState(false)

  const handleInputChange = (field: string, value: string | boolean | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleIssueToggle = (issue: string) => {
    setFormData(prev => ({
      ...prev,
      selectedIssues: prev.selectedIssues.includes(issue)
        ? prev.selectedIssues.filter(i => i !== issue)
        : [...prev.selectedIssues, issue]
    }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length + uploadedImages.length > 5) {
      toast.error("Maximum 5 images allowed")
      return
    }
    setUploadedImages(prev => [...prev, ...files])
  }

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!session) {
      toast.error("Please sign in to submit a repair request")
      router.push("/auth/sign-in")
      return
    }

    if (!formData.deviceType || !formData.issueDescription) {
      toast.error("Please fill in all required fields")
      return
    }

    setLoading(true)

    try {
      // Upload images to Cloudinary first (if any)
      let imageUrls: string[] = []
      
      if (uploadedImages.length > 0) {
        const imageFormData = new FormData()
        uploadedImages.forEach(file => {
          imageFormData.append("files", file)
        })

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: imageFormData
        })

        if (uploadResponse.ok) {
          const uploadResult = await uploadResponse.json()
          imageUrls = uploadResult.urls
        }
      }

      // Create repair request
      const repairData = {
        ...formData,
        userId: session.user!.id,
        customerInfo: {
          name: session.user!.name || "",
          phone: "",
          email: session.user!.email || ""
        },
        images: imageUrls,
        status: "pending",
        createdAt: new Date().toISOString()
      }

      const response = await fetch("/api/repairs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(repairData)
      })

      if (!response.ok) {
        throw new Error("Failed to submit repair request")
      }

      const result = await response.json()
      
      toast.success("Repair request submitted successfully!")
      router.push(`/repairs/${result.repairId}`)

    } catch (error) {
      console.error("Repair request error:", error)
      toast.error("Failed to submit repair request. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Request Computer Repair</h1>
          <p className="text-muted-foreground">
            Get your device fixed by Sunny&apos;s expert technicians. Fill out the form below for a quick diagnosis.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Device Information */}
          <Card>
            <CardHeader>
              <CardTitle>Device Information</CardTitle>
              <CardDescription>Tell us about the device you need repaired</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Device Type *</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                  {deviceTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <div
                        key={type.value}
                        className={`
                          p-4 border rounded-lg cursor-pointer transition-all
                          ${formData.deviceType === type.value 
                            ? "border-primary bg-primary/5" 
                            : "border-border hover:border-primary/50"
                          }
                        `}
                        onClick={() => handleInputChange("deviceType", type.value)}
                      >
                        <Icon className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-center font-medium">{type.label}</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    placeholder="e.g., Dell, Apple, HP"
                    value={formData.brand}
                    onChange={(e) => handleInputChange("brand", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="model">Model</Label>
                  <Input
                    id="model"
                    placeholder="e.g., MacBook Pro, Inspiron 15"
                    value={formData.deviceModel}
                    onChange={(e) => handleInputChange("deviceModel", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="serialNumber">Serial Number (if available)</Label>
                <Input
                  id="serialNumber"
                  placeholder="Device serial number"
                  value={formData.serialNumber}
                  onChange={(e) => handleInputChange("serialNumber", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Issue Description */}
          <Card>
            <CardHeader>
              <CardTitle>What&apos;s the problem?</CardTitle>
              <CardDescription>Select common issues or describe the problem in detail</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="mb-3 block">Common Issues (select all that apply)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {commonIssues.map((issue) => (
                    <Badge
                      key={issue}
                      variant={formData.selectedIssues.includes(issue) ? "default" : "outline"}
                      className="cursor-pointer justify-center py-2 px-3"
                      onClick={() => handleIssueToggle(issue)}
                    >
                      {issue}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="issueDescription">Detailed Description *</Label>
                <Textarea
                  id="issueDescription"
                  placeholder="Please describe the issue in detail. When did it start? What were you doing when it happened? Any error messages?"
                  rows={4}
                  value={formData.issueDescription}
                  onChange={(e) => handleInputChange("issueDescription", e.target.value)}
                  required
                />
              </div>

              <div>
                <Label>Urgency Level</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                  {urgencyLevels.map((level) => (
                    <div
                      key={level.value}
                      className={`
                        p-3 border rounded-lg cursor-pointer transition-all
                        ${formData.urgency === level.value 
                          ? "border-primary bg-primary/5" 
                          : "border-border hover:border-primary/50"
                        }
                      `}
                      onClick={() => handleInputChange("urgency", level.value)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${level.color}`}></div>
                        <span className="font-medium">{level.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Images Upload */}
          <Card>
            <CardHeader>
              <CardTitle>Photos of the Issue (Optional)</CardTitle>
              <CardDescription>Upload photos to help us better understand the problem (max 5 images)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {uploadedImages.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {uploadedImages.map((file, index) => (
                      <div key={index} className="relative">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Upload ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                {uploadedImages.length < 5 && (
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <p className="text-xs text-muted-foreground">PNG, JPG up to 10MB each</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="warrantyStatus">Warranty Status</Label>
                  <Select value={formData.warrantyStatus} onValueChange={(value) => handleInputChange("warrantyStatus", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select warranty status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active Warranty</SelectItem>
                      <SelectItem value="expired">Expired Warranty</SelectItem>
                      <SelectItem value="unknown">Unknown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="estimatedValue">Estimated Device Value</Label>
                  <Input
                    id="estimatedValue"
                    placeholder="e.g., $500"
                    value={formData.estimatedValue}
                    onChange={(e) => handleInputChange("estimatedValue", e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="previousRepairs">Previous Repairs (if any)</Label>
                <Textarea
                  id="previousRepairs"
                  placeholder="Describe any previous repairs or modifications"
                  value={formData.previousRepairs}
                  onChange={(e) => handleInputChange("previousRepairs", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="backupNeeded"
                    checked={formData.backupNeeded}
                    onCheckedChange={(checked) => handleInputChange("backupNeeded", checked)}
                  />
                  <Label htmlFor="backupNeeded">I need my data backed up before repair</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="dataRecovery"
                    checked={formData.dataRecovery}
                    onCheckedChange={(checked) => handleInputChange("dataRecovery", checked)}
                  />
                  <Label htmlFor="dataRecovery">I need data recovery services</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="dropoffPreferred"
                    checked={formData.dropoffPreferred}
                    onCheckedChange={(checked) => handleInputChange("dropoffPreferred", checked)}
                  />
                  <Label htmlFor="dropoffPreferred">I prefer to drop off the device at your location</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="customerNotes">Additional Notes</Label>
                <Textarea
                  id="customerNotes"
                  placeholder="Any other information you'd like us to know"
                  value={formData.customerNotes}
                  onChange={(e) => handleInputChange("customerNotes", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Repair Request"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}