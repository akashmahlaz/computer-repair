"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "sonner"
import { Loader2, Search, UserCog, TrendingUp, ShoppingCart, Calendar, Shield, Wrench, User } from "lucide-react"
import { formatPrice } from "@/lib/currency"

interface User {
  _id: string
  phone: string
  profile: {
    name: string
    email?: string
  }
  role: "customer" | "admin" | "technician"
  createdAt: string
  analytics: {
    totalOrders: number
    totalSpent: number
    lastOrder: string | null
  }
}

export default function UsersPage() {
  const [loading, setLoading] = useState(true)
  const [users, setUsers] = useState<User[]>([])
  const [search, setSearch] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [newRole, setNewRole] = useState<string>("")
  const [showPromoteDialog, setShowPromoteDialog] = useState(false)
  const [promoting, setPromoting] = useState(false)

  // Initial load and filter changes
  useEffect(() => {
    fetchUsers()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, roleFilter])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (searchQuery) params.append('search', searchQuery)
      if (roleFilter && roleFilter !== 'all') params.append('role', roleFilter)
      
      console.log('Fetching users with params:', params.toString())
      const response = await fetch(`/api/admin/users?${params}`)
      console.log('Response status:', response.status)
      
      if (response.ok) {
        const data = await response.json()
        console.log('Users data:', data)
        setUsers(data.users || [])
      } else {
        const error = await response.json()
        console.error('Error response:', error)
        toast.error(error.error || 'Failed to load users')
      }
    } catch (error) {
      console.error('Fetch users error:', error)
      toast.error('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    setSearchQuery(search)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handlePromoteUser = (user: User) => {
    setSelectedUser(user)
    setNewRole(user.role)
    setShowPromoteDialog(true)
  }

  const confirmPromotion = async () => {
    if (!selectedUser || !newRole) return
    
    setPromoting(true)
    try {
      console.log('Promoting user:', selectedUser._id, 'to role:', newRole)
      const response = await fetch(`/api/admin/users/${selectedUser._id}/promote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole })
      })

      const data = await response.json()
      console.log('Promotion response:', data)

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update role')
      }

      toast.success(`User role updated to ${newRole}`)
      setShowPromoteDialog(false)
      fetchUsers()
    } catch (error) {
      console.error('Promotion error:', error)
      const errorMessage = error instanceof Error ? error.message : 'Failed to update user role'
      toast.error(errorMessage)
    } finally {
      setPromoting(false)
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'technician':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Shield className="h-3 w-3 mr-1" />
      case 'technician':
        return <Wrench className="h-3 w-3 mr-1" />
      default:
        return <User className="h-3 w-3 mr-1" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">User Management</h1>
        <p className="text-muted-foreground mt-1 sm:mt-2 text-sm sm:text-base">
          Manage user accounts, roles, and view analytics
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg sm:text-xl">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <div className="flex-1 flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, phone, or email..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="pl-10"
                />
              </div>
              <Button onClick={handleSearch} variant="default" size="default" className="shrink-0">
                <Search className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="customer">Customer</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="technician">Technician</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg sm:text-xl">Users ({users.length})</CardTitle>
          <CardDescription className="text-sm">
            All registered users with their analytics
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 sm:p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <User className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm sm:text-base">No users found</p>
              {(search || roleFilter !== 'all') && (
                <p className="text-xs sm:text-sm mt-2">Try adjusting your filters</p>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="min-w-[200px]">User</TableHead>
                    <TableHead className="min-w-[100px]">Role</TableHead>
                    <TableHead className="min-w-[100px] hidden md:table-cell">Orders</TableHead>
                    <TableHead className="min-w-[120px] hidden lg:table-cell">Total Spent</TableHead>
                    <TableHead className="min-w-[120px] hidden xl:table-cell">Last Order</TableHead>
                    <TableHead className="min-w-[100px] hidden sm:table-cell">Joined</TableHead>
                    <TableHead className="min-w-[120px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user._id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-sm sm:text-base">{user.profile.name}</div>
                          <div className="text-xs sm:text-sm text-muted-foreground">{user.phone}</div>
                          {user.profile.email && (
                            <div className="text-xs text-muted-foreground hidden sm:block">{user.profile.email}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getRoleBadgeColor(user.role)} text-xs flex items-center w-fit`}>
                          {getRoleIcon(user.role)}
                          <span className="capitalize">{user.role}</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-2">
                          <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{user.analytics.totalOrders}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{formatPrice(user.analytics.totalSpent)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        {user.analytics.lastOrder ? (
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{new Date(user.analytics.lastOrder).toLocaleDateString()}</span>
                          </div>
                        ) : (
                          <span className="text-muted-foreground text-sm">No orders</span>
                        )}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <span className="text-sm">{new Date(user.createdAt).toLocaleDateString()}</span>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePromoteUser(user)}
                          className="text-xs sm:text-sm"
                        >
                          <UserCog className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-2" />
                          <span className="hidden sm:inline">Change Role</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Promote Dialog */}
      <AlertDialog open={showPromoteDialog} onOpenChange={setShowPromoteDialog}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg sm:text-xl">Change User Role</AlertDialogTitle>
            <AlertDialogDescription className="text-sm">
              {selectedUser && (
                <>
                  <p className="mb-4">
                    Change role for <strong>{selectedUser.profile.name}</strong> ({selectedUser.phone})
                  </p>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Select New Role</label>
                    <Select value={newRole} onValueChange={setNewRole}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select new role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="customer">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Customer - Regular user</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="technician">
                          <div className="flex items-center gap-2">
                            <Wrench className="h-4 w-4" />
                            <span>Technician - Can handle repairs</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="admin">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            <span>Admin - Full access</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {newRole === 'admin' && (
                    <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg">
                      <p className="text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                        <Shield className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>Admin users have full access to the system including user management, products, orders, and settings.</span>
                      </p>
                    </div>
                  )}
                </>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel disabled={promoting} className="w-full sm:w-auto">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmPromotion} 
              disabled={promoting || !newRole}
              className="w-full sm:w-auto"
            >
              {promoting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {promoting ? 'Updating...' : 'Confirm Change'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
