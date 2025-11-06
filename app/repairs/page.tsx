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
  repairNumber?: string
  ticketNumber?: string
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

  const filteredRepairs = repairs.filter(repair => {
    const searchLower = searchTerm.toLowerCase()
    const repairId = (repair.repairNumber || repair.ticketNumber || '').toLowerCase()
    const deviceType = (repair.deviceType || '').toLowerCase()
    const brand = (repair.brand || '').toLowerCase()
    const model = (repair.deviceModel || '').toLowerCase()
    
    return repairId.includes(searchLower) ||
      deviceType.includes(searchLower) ||
      brand.includes(searchLower) ||
      model.includes(searchLower)
  })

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
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold truncate">My Repairs</h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Track your device repairs
              </p>
            </div>
            <Button onClick={() => router.push("/repairs/request")} size="sm" className="h-8 sm:h-9 text-xs sm:text-sm flex-shrink-0">
              <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">New Repair</span>
              <span className="sm:hidden">New</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Filters */}
        <Card className="mb-4 sm:mb-6">
          <CardContent className="pt-4 sm:pt-6">
            <div className="flex flex-col gap-3 sm:gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search repairs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 sm:pl-10 h-9 sm:h-10 text-sm"
                  />
                </div>
              </div>
              <Select 
                value={statusFilter} 
                onChange={(value) => setStatusFilter(value)}
                options={statusFilterOptions}
                placeholder="Filter by status"
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Repairs List */}
        {filteredRepairs.length === 0 ? (
          <Card>
            <CardContent className="pt-6 sm:pt-8 text-center py-8 sm:py-12">
              <Wrench className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h2 className="text-base sm:text-xl font-semibold mb-2">No repairs found</h2>
              <p className="text-sm text-muted-foreground mb-4 sm:mb-6">
                {repairs.length === 0 
                  ? "You haven't submitted any repair requests yet." 
                  : "No repairs match your search criteria."
                }
              </p>
              <Button onClick={() => router.push("/repairs/request")} size="sm" className="h-8 sm:h-9 text-xs sm:text-sm">
                <Plus className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                New Repair Request
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {filteredRepairs.map((repair) => {
              const statusInfo = statusConfig[repair.status as keyof typeof statusConfig]
              const StatusIcon = statusInfo?.icon || Clock
              const progressPercentage = getProgressPercentage(repair.status)

              return (
                <Card key={repair._id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3 sm:pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <h3 className="text-sm sm:text-lg font-semibold truncate">
                            {repair.repairNumber || repair.ticketNumber}
                          </h3>
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge className={`${statusInfo?.color || 'bg-gray-500'} text-white text-xs`}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {statusInfo?.label || repair.status}
                            </Badge>
                            <Badge 
                              variant="outline" 
                              className={`${urgencyColors[repair.urgency as keyof typeof urgencyColors]} text-xs`}
                            >
                              {repair.urgency.toUpperCase()}
                            </Badge>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate">
                          {repair.brand} {repair.deviceModel} ({repair.deviceType})
                        </p>
                      </div>
                      <div className="text-left sm:text-right flex-shrink-0">
                        <p className="text-xs text-muted-foreground">
                          {new Date(repair.createdAt).toLocaleDateString()}
                        </p>
                        {repair.estimatedCost && (
                          <p className="font-semibold text-sm sm:text-base">
                            {formatPrice(repair.estimatedCost, settings.currencySymbol)}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-3 sm:space-y-4">
                    <div>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-1">Issue:</p>
                      <p className="text-xs sm:text-sm line-clamp-2">{repair.issueDescription}</p>
                    </div>

                    {repair.diagnosis && (
                      <div>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-1">Diagnosis:</p>
                        <p className="text-xs sm:text-sm line-clamp-2">{repair.diagnosis}</p>
                      </div>
                    )}

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs sm:text-sm font-medium">Progress</span>
                        <span className="text-xs sm:text-sm text-muted-foreground">
                          {Math.round(progressPercentage)}%
                        </span>
                      </div>
                      <Progress value={progressPercentage} className="h-1.5 sm:h-2" />
                  </div>

                  {repair.estimatedCompletion && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Est. completion: {new Date(repair.estimatedCompletion).toLocaleDateString()}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-gray-200 my-3 sm:my-4"></div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                      {repair.actualCost ? (
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>Final: {formatPrice(repair.actualCost, settings.currencySymbol)}</span>
                        </div>
                      ) : repair.estimatedCost ? (
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>Est: {formatPrice(repair.estimatedCost, settings.currencySymbol)}</span>
                        </div>
                      ) : (
                        <span>Cost TBD</span>
                      )}
                      
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="text-xs">{new Date(repair.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Link href={`/repairs/${repair._id}`} className="flex-1 sm:flex-initial">
                        <Button variant="outline" size="sm" className="w-full h-7 sm:h-8 text-xs sm:text-sm">
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          View
                        </Button>
                      </Link>
                      {(repair.status === "ready_pickup" || repair.status === "completed") && (
                        <Button size="sm" variant="outline" className="flex-1 sm:flex-initial h-7 sm:h-8 text-xs sm:text-sm">
                          <Phone className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          <span className="hidden sm:inline">Contact</span>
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
    </div>
  )
}