"use client"

import { useState, useEffect } from "react"
import { useSession } from "@/lib/auth.client"
import { Card, CardContent, CardHeader } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { Input } from "@/components/mobile"
import { Select } from "@/components/mobile"
import type { SelectOption } from "@/components/mobile"
import { Progress } from "@/components/mobile"
import { toast } from "react-hot-toast"
import { formatPrice } from "@/lib/currency"
import { useSettings } from "@/lib/settings-context"
import { 
  Search, 
  Plus, 
  Clock, 
  Wrench, 
  CheckCircle, 
  XCircle, 
  Truck,
  Eye,
  Calendar,
  DollarSign,
  Phone
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Repair {
  _id: string
  repairNumber: string
  deviceType: string
  brand: string
  deviceModel: string
  status: string
  urgency: string
  estimatedCost: number | null
  actualCost: number | null
  estimatedCompletion: string | null
  createdAt: string
  updatedAt: string
  issueDescription: string
  diagnosis?: string
}

const statusConfig = {
  pending: { label: "Pending Review", color: "bg-yellow-500", icon: Clock },
  diagnosed: { label: "Diagnosed", color: "bg-blue-500", icon: Search },
  approved: { label: "Approved", color: "bg-green-500", icon: CheckCircle },
  in_progress: { label: "In Progress", color: "bg-purple-500", icon: Wrench },
  completed: { label: "Completed", color: "bg-green-600", icon: CheckCircle },
  ready_pickup: { label: "Ready for Pickup", color: "bg-emerald-500", icon: Truck },
  delivered: { label: "Delivered", color: "bg-green-700", icon: CheckCircle },
  cancelled: { label: "Cancelled", color: "bg-red-500", icon: XCircle }
}

const urgencyColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800", 
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-red-100 text-red-800"
}

const statusFilterOptions: SelectOption[] = [
  { value: "", label: "All Statuses" },
  { value: "pending", label: "Pending Review" },
  { value: "diagnosed", label: "Diagnosed" },
  { value: "approved", label: "Approved" },
  { value: "in_progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "ready_pickup", label: "Ready for Pickup" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" }
]

export default function RepairsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { settings } = useSettings()
  
  const [repairs, setRepairs] = useState<Repair[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("")
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchRepairs = async () => {
      if (!session) return

      try {
        const params = new URLSearchParams({
          page: page.toString(),
          ...(statusFilter && { status: statusFilter })
        })

        const response = await fetch(`/api/repairs?${params}`)
        if (!response.ok) {
          throw new Error("Failed to fetch repairs")
        }
        
        const data = await response.json()
        setRepairs(data.repairs)
      } catch (error) {
        console.error("Error fetching repairs:", error)
        toast.error("Failed to load repairs")
      } finally {
        setLoading(false)
      }
    }

    fetchRepairs()
  }, [session, page, statusFilter])

  const getProgressPercentage = (status: string) => {
    const statusOrder = ["pending", "diagnosed", "approved", "in_progress", "completed", "ready_pickup", "delivered"]
    const currentIndex = statusOrder.indexOf(status)
    return ((currentIndex + 1) / statusOrder.length) * 100
  }

  const filteredRepairs = repairs.filter(repair =>
    repair.repairNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repair.deviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repair.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repair.deviceModel.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Repairs</h1>
          <p className="text-muted-foreground">
            Track your device repairs and service history
          </p>
        </div>
        <Button onClick={() => router.push("/repairs/request")}>
          <Plus className="h-4 w-4 mr-2" />
          New Repair Request
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by repair number, device type, brand..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select 
              value={statusFilter} 
              onChange={(value) => setStatusFilter(value)}
              options={statusFilterOptions}
              placeholder="Filter by status"
              className="w-full md:w-48"
            />
          </div>
        </CardContent>
      </Card>

      {/* Repairs List */}
      {filteredRepairs.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center">
            <Wrench className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">No repairs found</h2>
            <p className="text-muted-foreground mb-4">
              {repairs.length === 0 
                ? "You haven't submitted any repair requests yet." 
                : "No repairs match your search criteria."
              }
            </p>
            <Button onClick={() => router.push("/repairs/request")}>
              <Plus className="h-4 w-4 mr-2" />
              Submit Your First Repair Request
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredRepairs.map((repair) => {
            const statusInfo = statusConfig[repair.status as keyof typeof statusConfig]
            const StatusIcon = statusInfo?.icon || Clock
            const progressPercentage = getProgressPercentage(repair.status)

            return (
              <Card key={repair._id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold">{repair.repairNumber}</h3>
                        <Badge className={`${statusInfo?.color || 'bg-gray-500'} text-white`}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusInfo?.label || repair.status}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={urgencyColors[repair.urgency as keyof typeof urgencyColors]}
                        >
                          {repair.urgency.toUpperCase()} PRIORITY
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">
                        {repair.brand} {repair.deviceModel} ({repair.deviceType})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Created {new Date(repair.createdAt).toLocaleDateString()}
                      </p>
                      {repair.estimatedCost && (
                        <p className="font-semibold">
                          Est. {formatPrice(repair.estimatedCost, settings.currencySymbol)}
                        </p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Issue Description:</p>
                    <p className="text-sm">{repair.issueDescription}</p>
                  </div>

                  {repair.diagnosis && (
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Diagnosis:</p>
                      <p className="text-sm">{repair.diagnosis}</p>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Repair Progress</span>
                      <span className="text-sm text-muted-foreground">
                        {Math.round(progressPercentage)}%
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  {repair.estimatedCompletion && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Est. completion: {new Date(repair.estimatedCompletion).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  <div className="border-t-2 border-gray-200 my-4"></div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {repair.actualCost ? (
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          <span>Final: {formatPrice(repair.actualCost, settings.currencySymbol)}</span>
                        </div>
                      ) : repair.estimatedCost ? (
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          <span>Est: {formatPrice(repair.estimatedCost, settings.currencySymbol)}</span>
                        </div>
                      ) : (
                        <span>Cost TBD</span>
                      )}
                      
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>Updated {new Date(repair.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Link href={`/repairs/${repair._id}`} className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          View Details
                        </Link>
                      </Button>
                      {(repair.status === "ready_pickup" || repair.status === "completed") && (
                        <Button size="sm" variant="outline">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact Shop
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}