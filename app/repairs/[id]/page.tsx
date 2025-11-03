"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "@/lib/auth.client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Progress } from "@/components/mobile"
import { Tabs } from "@/components/mobile"
import { 
  ArrowLeft,
  Wrench,
  Clock,
  CheckCircle,
  AlertTriangle,
  Phone,
  MessageSquare,
  Calendar,
  DollarSign,
  User,
  Camera,
  Download,
  Star,
  MapPin
} from "lucide-react"
import Link from "next/link"

// Sample detailed repair data
const sampleRepairDetail = {
  id: "1",
  ticketNumber: "SR123456",
  deviceType: "Laptop",
  brand: "Dell",
  deviceModel: "XPS 13 9310",
  serialNumber: "DL123456789",
  issueDescription: "Screen flickering and won't turn on sometimes. Started happening after a Windows update last week. Also noticed the battery doesn't hold charge as well as before.",
  status: "in-progress",
  priority: "medium",
  dateReceived: "2024-01-15T09:00:00",
  estimatedCompletion: "2024-01-17T17:00:00",
  assignedTechnician: {
    name: "Mike Rodriguez",
    phone: "(555) 123-4567",
    email: "mike@sunnyrepair.com",
    experience: "8 years"
  },
  estimatedCost: 150,
  actualCost: null,
  diagnosis: "After thorough inspection, found faulty display cable connection causing intermittent screen issues. The battery is also showing signs of degradation (only holding 65% of original capacity). Recommend replacing both the display cable and battery for optimal performance.",
  workPerformed: null, // Will be filled when work starts
  partsUsed: [
    { name: "Dell XPS 13 Display Cable", partNumber: "DP001", cost: 45, quantity: 1, status: "ordered" },
    { name: "Dell XPS 13 Battery", partNumber: "BT001", cost: 85, quantity: 1, status: "in-stock" }
  ],
  customerInfo: {
    name: "John Doe",
    phone: "+1234567890",
    email: "john@example.com",
    address: "123 Main St, City, State 12345"
  },
  customerNotes: "Laptop is used for work, please prioritize if possible. I need it back by Friday for an important presentation.",
  technicianNotes: "Customer informed about additional battery issue. Approved both repairs. Will complete by Thursday evening.",
  images: [
    { id: 1, url: "/api/placeholder/300/200", description: "Screen flickering issue", uploadedAt: "2024-01-15T09:30:00" },
    { id: 2, url: "/api/placeholder/300/200", description: "Battery health report", uploadedAt: "2024-01-15T14:00:00" },
    { id: 3, url: "/api/placeholder/300/200", description: "Internal cable inspection", uploadedAt: "2024-01-15T14:30:00" }
  ],
  statusHistory: [
    { 
      status: "received", 
      date: "2024-01-15T09:00:00", 
      note: "Device received and initial inspection completed. Customer reported screen flickering issues.",
      technician: "Reception Team" 
    },
    { 
      status: "diagnosed", 
      date: "2024-01-15T14:30:00", 
      note: "Comprehensive diagnostic completed. Found faulty display cable and degraded battery. Customer contacted for approval.",
      technician: "Mike Rodriguez" 
    },
    { 
      status: "waiting-approval", 
      date: "2024-01-15T15:00:00", 
      note: "Waiting for customer approval for additional battery replacement. Estimated total cost updated to $150.",
      technician: "Mike Rodriguez" 
    },
    { 
      status: "in-progress", 
      date: "2024-01-16T10:00:00", 
      note: "Customer approved both repairs. Parts ordered. Display cable replacement in progress.",
      technician: "Mike Rodriguez" 
    }
  ],
  invoice: {
    subtotal: 150,
    tax: 12,
    total: 162,
    paymentStatus: "pending"
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "received":
      return "bg-blue-500"
    case "diagnosed":
      return "bg-yellow-500"
    case "waiting-approval":
      return "bg-orange-500"
    case "in-progress":
      return "bg-purple-500"
    case "completed":
      return "bg-green-500"
    case "delivered":
      return "bg-teal-500"
    case "cancelled":
      return "bg-red-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusProgress = (status: string) => {
  switch (status) {
    case "received":
      return 15
    case "diagnosed":
      return 30
    case "waiting-approval":
      return 40
    case "in-progress":
      return 70
    case "completed":
      return 90
    case "delivered":
      return 100
    case "cancelled":
      return 0
    default:
      return 0
  }
}

const formatStatusText = (status: string) => {
  return status.split("-").map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(" ")
}

export default function RepairDetailPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [repair] = useState(sampleRepairDetail)
  const [activeTab, setActiveTab] = useState("overview")

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Wrench className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold">Access Denied</h2>
            <p className="text-muted-foreground">
              Please sign in to view repair details.
            </p>
            <Link href="/auth/sign-in">
              <Button className="w-full">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Repairs
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">Ticket #{repair.ticketNumber}</h1>
              <Badge className={`${getStatusColor(repair.status)} text-white`}>
                {formatStatusText(repair.status)}
              </Badge>
              {repair.priority === "urgent" && (
                <Badge variant="danger">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Urgent
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground">
              {repair.brand} {repair.deviceModel} • Received {new Date(repair.dateReceived).toLocaleDateString()}
            </p>
          </div>
        </div>

        {/* Progress Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Repair Progress</h3>
              <span className="text-lg font-bold text-primary">
                {getStatusProgress(repair.status)}%
              </span>
            </div>
            <Progress value={getStatusProgress(repair.status)} className="mb-4" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="w-8 h-8 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="font-medium">Received</div>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                  getStatusProgress(repair.status) >= 30 ? 'bg-yellow-500' : 'bg-gray-200'
                }`}>
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="font-medium">Diagnosed</div>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                  getStatusProgress(repair.status) >= 70 ? 'bg-purple-500' : 'bg-gray-200'
                }`}>
                  <Wrench className="w-4 h-4 text-white" />
                </div>
                <div className="font-medium">In Progress</div>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center ${
                  getStatusProgress(repair.status) >= 100 ? 'bg-green-500' : 'bg-gray-200'
                }`}>
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="font-medium">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs
              tabs={[
                {
                  id: "overview",
                  label: "Overview",
                  content: (
                    <div className="space-y-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Device Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-sm font-medium text-muted-foreground">Device Type</span>
                              <p>{repair.deviceType}</p>
                            </div>
                            <div>
                              <span className="text-sm font-medium text-muted-foreground">Brand & Model</span>
                              <p>{repair.brand} {repair.deviceModel}</p>
                            </div>
                            <div>
                              <span className="text-sm font-medium text-muted-foreground">Serial Number</span>
                              <p>{repair.serialNumber}</p>
                            </div>
                            <div>
                              <span className="text-sm font-medium text-muted-foreground">Priority</span>
                              <Badge className={repair.priority === 'urgent' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                                {repair.priority.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Issue Description</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{repair.issueDescription}</p>
                        </CardContent>
                      </Card>

                      {repair.diagnosis && (
                        <Card>
                          <CardHeader>
                            <CardTitle>Diagnosis</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                              <p className="text-sm">{repair.diagnosis}</p>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {repair.workPerformed && (
                        <Card>
                          <CardHeader>
                            <CardTitle>Work Performed</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                              <p className="text-sm">{repair.workPerformed}</p>
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      <Card>
                        <CardHeader>
                          <CardTitle>Notes</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          {repair.customerNotes && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Customer Notes</h4>
                              <div className="bg-muted p-3 rounded-lg">
                                <p className="text-sm">{repair.customerNotes}</p>
                              </div>
                            </div>
                          )}
                          {repair.technicianNotes && (
                            <div>
                              <h4 className="font-medium text-sm mb-2">Technician Notes</h4>
                              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                <p className="text-sm">{repair.technicianNotes}</p>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  ),
                },
                {
                  id: "timeline",
                  label: "Timeline",
                  content: (
                    <Card>
                      <CardHeader>
                        <CardTitle>Status Timeline</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {repair.statusHistory.map((status, index) => (
                            <div key={index} className="flex gap-4">
                              <div className={`w-4 h-4 rounded-full mt-1 shrink-0 ${getStatusColor(status.status)}`} />
                              <div className="flex-1 space-y-1">
                                <div className="flex justify-between items-center">
                                  <h4 className="font-medium">{formatStatusText(status.status)}</h4>
                                  <span className="text-sm text-muted-foreground">
                                    {new Date(status.date).toLocaleString()}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground">{status.note}</p>
                                <p className="text-xs text-muted-foreground">By: {status.technician}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ),
                },
                {
                  id: "parts",
                  label: "Parts & Labor",
                  content: (
                    <Card>
                      <CardHeader>
                        <CardTitle>Parts & Labor</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {repair.partsUsed.map((part, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                              <div>
                                <p className="font-medium">{part.name}</p>
                                <p className="text-sm text-muted-foreground">
                                  Part #: {part.partNumber} | Qty: {part.quantity}
                                </p>
                                <Badge 
                                  variant={part.status === 'in-stock' ? 'default' : 'secondary'}
                                  className="text-xs mt-1"
                                >
                                  {part.status}
                                </Badge>
                              </div>
                              <div className="text-right">
                                <p className="font-bold">${part.cost}</p>
                              </div>
                            </div>
                          ))}
                          <div className="border-t my-4" />
                          <div className="flex justify-between items-center font-bold">
                            <span>Total Parts & Labor</span>
                            <span>${repair.partsUsed.reduce((sum, part) => sum + part.cost * part.quantity, 0)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ),
                },
                {
                  id: "photos",
                  label: "Photos",
                  content: (
                    <Card>
                      <CardHeader>
                        <CardTitle>Photos</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {repair.images.length === 0 ? (
                          <div className="text-center py-8 text-muted-foreground">
                            <Camera className="w-12 h-12 mx-auto mb-4" />
                            <p>No photos available for this repair</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {repair.images.map((image) => (
                              <div key={image.id} className="space-y-2">
                                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                                  <Camera className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <div>
                                  <p className="font-medium text-sm">{image.description}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {new Date(image.uploadedAt).toLocaleString()}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ),
                },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              className="space-y-6"
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Key Information */}
            <Card>
              <CardHeader>
                <CardTitle>Key Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">Date Received</div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(repair.dateReceived).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                {repair.estimatedCompletion && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm font-medium">Estimated Completion</div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(repair.estimatedCompletion).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">
                      {repair.status === "completed" ? "Final Cost" : "Estimated Cost"}
                    </div>
                    <div className="text-lg font-bold text-primary">
                      ${repair.actualCost || repair.estimatedCost}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technician Info */}
            <Card>
              <CardHeader>
                <CardTitle>Assigned Technician</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium">{repair.assignedTechnician.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {repair.assignedTechnician.experience} experience
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    Call Technician
                  </Button>
                  <Button variant="outline" size="sm" className="w-full gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Download className="w-4 h-4" />
                  Download Invoice
                </Button>
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <Star className="w-4 h-4" />
                  Rate Service
                </Button>
                <Button variant="outline" size="sm" className="w-full gap-2">
                  <MapPin className="w-4 h-4" />
                  Shop Location
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}