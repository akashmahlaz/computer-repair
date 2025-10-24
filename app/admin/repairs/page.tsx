"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Wrench, 
  User, 
  Clock,
  CheckCircle,
  AlertTriangle,
  DollarSign,
  Calendar,
  Phone
} from "lucide-react"

// Mock repairs data
const repairs = [
  {
    id: "RPR-001",
    repairNumber: "CSR-RPR-1705123456789",
    customer: {
      name: "Alice Brown",
      email: "alice@example.com", 
      phone: "+1234567893"
    },
    device: {
      type: "iPhone 13",
      brand: "Apple",
      model: "A2482",
      serialNumber: "ABC123DEF456"
    },
    issue: "Screen replacement",
    description: "Cracked screen, touch not working properly",
    status: "completed",
    priority: "medium",
    technician: "Tech A",
    estimatedCost: 200,
    actualCost: 180,
    estimatedCompletion: "2024-01-15T17:00:00Z",
    actualCompletion: "2024-01-15T16:30:00Z",
    createdAt: "2024-01-15T09:00:00Z",
    diagnosis: "Screen assembly needs replacement",
    partsUsed: ["iPhone 13 Screen Assembly", "Adhesive Strips"],
    laborHours: 1.5
  },
  {
    id: "RPR-002", 
    repairNumber: "CSR-RPR-1705123456790",
    customer: {
      name: "Bob Wilson",
      email: "bob@example.com",
      phone: "+1234567894"
    },
    device: {
      type: "Dell Laptop",
      brand: "Dell",
      model: "Inspiron 15 3000",
      serialNumber: "XYZ789GHI012"
    },
    issue: "Hard drive replacement",
    description: "Computer not booting, clicking sounds from hard drive",
    status: "in-progress",
    priority: "high",
    technician: "Tech B", 
    estimatedCost: 150,
    actualCost: null,
    estimatedCompletion: "2024-01-16T14:00:00Z",
    actualCompletion: null,
    createdAt: "2024-01-14T11:30:00Z",
    diagnosis: "Hard drive failure detected, needs replacement with SSD upgrade",
    partsUsed: ["1TB SSD", "SATA Cable"],
    laborHours: 2.0
  },
  {
    id: "RPR-003",
    repairNumber: "CSR-RPR-1705123456791",
    customer: {
      name: "Carol White",
      email: "carol@example.com",
      phone: "+1234567895"
    },
    device: {
      type: "Custom PC",
      brand: "Custom Build", 
      model: "Gaming Rig",
      serialNumber: "CUSTOM001"
    },
    issue: "GPU troubleshooting",
    description: "Random crashes during gaming, blue screen errors",
    status: "pending",
    priority: "medium",
    technician: null,
    estimatedCost: null,
    actualCost: null, 
    estimatedCompletion: null,
    actualCompletion: null,
    createdAt: "2024-01-13T15:45:00Z",
    diagnosis: "",
    partsUsed: [],
    laborHours: 0
  }
]

const repairStatuses = ["All", "pending", "in-progress", "completed", "cancelled"]
const priorities = ["All", "low", "medium", "high", "urgent"]
const technicians = ["Unassigned", "Tech A", "Tech B", "Tech C"]

export default function AdminRepairs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [selectedPriority, setSelectedPriority] = useState("All")
  const [selectedRepair, setSelectedRepair] = useState<typeof repairs[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  const filteredRepairs = repairs.filter(repair => {
    const matchesSearch = 
      repair.repairNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.device.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      repair.issue.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "All" || repair.status === selectedStatus
    const matchesPriority = selectedPriority === "All" || repair.priority === selectedPriority
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const totalRepairs = repairs.length
  const pendingRepairs = repairs.filter(r => r.status === "pending").length
  const inProgressRepairs = repairs.filter(r => r.status === "in-progress").length
  const completedRepairs = repairs.filter(r => r.status === "completed").length

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "in-progress":
        return <Wrench className="h-4 w-4" />
      case "completed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "in-progress":
        return "default"
      case "completed":
        return "default"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "outline"
      case "medium":
        return "secondary"
      case "high":
        return "default"
      case "urgent":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Repairs</h1>
          <p className="text-muted-foreground">Manage repair requests and track progress</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Generate Report</Button>
          <Button variant="outline">Schedule Repairs</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Repairs</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRepairs}</div>
            <p className="text-xs text-muted-foreground">All repair requests</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingRepairs}</div>
            <p className="text-xs text-muted-foreground">Awaiting assignment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Wrench className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressRepairs}</div>
            <p className="text-xs text-muted-foreground">Being worked on</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedRepairs}</div>
            <p className="text-xs text-muted-foreground">Successfully repaired</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Repair Management</CardTitle>
          <CardDescription>Track and manage all repair requests</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-1 items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search repairs by number, customer, device, or issue..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-md"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {repairStatuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map(priority => (
                    <SelectItem key={priority} value={priority}>{priority}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Repairs Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Repair</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Device</TableHead>
              <TableHead>Issue</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Cost</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRepairs.map((repair) => (
              <TableRow key={repair.id}>
                <TableCell>
                  <div>
                    <p className="font-medium">{repair.repairNumber}</p>
                    <p className="text-sm text-muted-foreground">#{repair.id}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{repair.customer.name}</p>
                    <p className="text-sm text-muted-foreground">{repair.customer.phone}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="font-medium">{repair.device.type}</p>
                    <p className="text-sm text-muted-foreground">{repair.device.brand} {repair.device.model}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{repair.issue}</p>
                </TableCell>
                <TableCell>
                  <Badge variant={getPriorityColor(repair.priority) as any}>
                    {repair.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(repair.status) as any} className="flex items-center w-fit">
                    {getStatusIcon(repair.status)}
                    <span className="ml-1 capitalize">{repair.status}</span>
                  </Badge>
                </TableCell>
                <TableCell>
                  {repair.technician ? (
                    <div className="flex items-center">
                      <User className="mr-1 h-4 w-4" />
                      <span>{repair.technician}</span>
                    </div>
                  ) : (
                    <Badge variant="outline">Unassigned</Badge>
                  )}
                </TableCell>
                <TableCell>
                  {repair.actualCost ? (
                    <span className="font-medium">${repair.actualCost}</span>
                  ) : repair.estimatedCost ? (
                    <span className="text-muted-foreground">~${repair.estimatedCost}</span>
                  ) : (
                    <span className="text-muted-foreground">TBD</span>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedRepair(repair)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[600px]">
                        <DialogHeader>
                          <DialogTitle>Repair Details</DialogTitle>
                          <DialogDescription>
                            Complete information for repair {selectedRepair?.repairNumber}
                          </DialogDescription>
                        </DialogHeader>
                        {selectedRepair && (
                          <div className="space-y-4 max-h-[400px] overflow-y-auto">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium">Customer Information</p>
                                <div className="space-y-1">
                                  <p className="text-sm">{selectedRepair.customer.name}</p>
                                  <p className="text-sm text-muted-foreground">{selectedRepair.customer.email}</p>
                                  <p className="text-sm text-muted-foreground flex items-center">
                                    <Phone className="mr-1 h-3 w-3" />
                                    {selectedRepair.customer.phone}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium">Device Information</p>
                                <div className="space-y-1">
                                  <p className="text-sm">{selectedRepair.device.type}</p>
                                  <p className="text-sm text-muted-foreground">{selectedRepair.device.brand} {selectedRepair.device.model}</p>
                                  <p className="text-sm text-muted-foreground">S/N: {selectedRepair.device.serialNumber}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div>
                              <p className="text-sm font-medium mb-2">Issue & Description</p>
                              <div className="border rounded-lg p-3">
                                <p className="font-medium">{selectedRepair.issue}</p>
                                <p className="text-sm text-muted-foreground mt-1">{selectedRepair.description}</p>
                              </div>
                            </div>

                            {selectedRepair.diagnosis && (
                              <div>
                                <p className="text-sm font-medium mb-2">Diagnosis</p>
                                <div className="border rounded-lg p-3">
                                  <p className="text-sm">{selectedRepair.diagnosis}</p>
                                </div>
                              </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium">Status & Priority</p>
                                <div className="space-y-2">
                                  <div className="flex items-center space-x-2">
                                    <Badge variant={getStatusColor(selectedRepair.status) as any}>
                                      {selectedRepair.status}
                                    </Badge>
                                    <Badge variant={getPriorityColor(selectedRepair.priority) as any}>
                                      {selectedRepair.priority}
                                    </Badge>
                                  </div>
                                  {selectedRepair.technician && (
                                    <p className="text-sm text-muted-foreground">Assigned to: {selectedRepair.technician}</p>
                                  )}
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium">Cost & Timeline</p>
                                <div className="space-y-1">
                                  <p className="text-sm">
                                    Cost: {selectedRepair.actualCost ? `$${selectedRepair.actualCost}` : selectedRepair.estimatedCost ? `~$${selectedRepair.estimatedCost}` : 'TBD'}
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    Labor: {selectedRepair.laborHours}h
                                  </p>
                                  <p className="text-sm text-muted-foreground">
                                    Created: {new Date(selectedRepair.createdAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {selectedRepair.partsUsed.length > 0 && (
                              <div>
                                <p className="text-sm font-medium mb-2">Parts Used</p>
                                <div className="border rounded-lg p-3">
                                  <ul className="space-y-1">
                                    {selectedRepair.partsUsed.map((part, index) => (
                                      <li key={index} className="text-sm flex items-center">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary mr-2" />
                                        {part}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    
                    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedRepair(repair)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Edit Repair</DialogTitle>
                          <DialogDescription>
                            Update repair details and status
                          </DialogDescription>
                        </DialogHeader>
                        {selectedRepair && (
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid gap-2">
                                <Label htmlFor="status">Status</Label>
                                <Select defaultValue={selectedRepair.status}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="in-progress">In Progress</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="cancelled">Cancelled</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="priority">Priority</Label>
                                <Select defaultValue={selectedRepair.priority}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="low">Low</SelectItem>
                                    <SelectItem value="medium">Medium</SelectItem>
                                    <SelectItem value="high">High</SelectItem>
                                    <SelectItem value="urgent">Urgent</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="technician">Technician</Label>
                              <Select defaultValue={selectedRepair.technician || "Unassigned"}>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {technicians.map(tech => (
                                    <SelectItem key={tech} value={tech}>{tech}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid gap-2">
                                <Label htmlFor="estimated-cost">Estimated Cost ($)</Label>
                                <Input 
                                  id="estimated-cost" 
                                  type="number" 
                                  defaultValue={selectedRepair.estimatedCost || ""} 
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="actual-cost">Actual Cost ($)</Label>
                                <Input 
                                  id="actual-cost" 
                                  type="number" 
                                  defaultValue={selectedRepair.actualCost || ""} 
                                />
                              </div>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="diagnosis">Diagnosis</Label>
                              <Textarea 
                                id="diagnosis" 
                                placeholder="Enter diagnosis details..."
                                defaultValue={selectedRepair.diagnosis}
                              />
                            </div>
                          </div>
                        )}
                        <DialogFooter>
                          <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit" onClick={() => setIsEditDialogOpen(false)}>
                            Save Changes
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}