"use client"

import { useState, useEffect } from "react"
import { useSession } from "@/lib/auth.client"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/mobile"
import { Button } from "@/components/mobile"
import { Input } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { 
  Plus, 
  Pencil, 
  Trash2, 
  User,
  Loader2,
  X,
  Save,
  GripVertical
} from "lucide-react"
import { toast } from "react-hot-toast"

interface TeamMember {
  _id: string
  name: string
  role: string
  experience: string
  specialties: string[]
  image: string
  order: number
  isActive: boolean
}

interface TeamFormData {
  name: string
  role: string
  experience: string
  specialties: string
  image: string
}

export default function AdminTeamPage() {
  const { data: session, isPending } = useSession()
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [formData, setFormData] = useState<TeamFormData>({
    name: "",
    role: "",
    experience: "",
    specialties: "",
    image: ""
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (session?.user) {
      if (session.user.role !== "admin") {
        redirect("/")
      }
      fetchTeamMembers()
    }
  }, [session])

  const fetchTeamMembers = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/admin/team")
      const data = await response.json()
      
      if (data.success) {
        setTeamMembers(data.teamMembers)
      }
    } catch (error) {
      console.error("Failed to fetch team members:", error)
      toast.error("Failed to load team members")
    } finally {
      setLoading(false)
    }
  }

  const handleOpenModal = (member?: TeamMember) => {
    if (member) {
      setEditingMember(member)
      setFormData({
        name: member.name,
        role: member.role,
        experience: member.experience,
        specialties: member.specialties.join(", "),
        image: member.image
      })
    } else {
      setEditingMember(null)
      setFormData({
        name: "",
        role: "",
        experience: "",
        specialties: "",
        image: ""
      })
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingMember(null)
    setFormData({
      name: "",
      role: "",
      experience: "",
      specialties: "",
      image: ""
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.role || !formData.experience) {
      toast.error("Please fill in all required fields")
      return
    }

    setSaving(true)

    try {
      const specialtiesArray = formData.specialties
        .split(",")
        .map(s => s.trim())
        .filter(s => s.length > 0)

      const payload = {
        name: formData.name,
        role: formData.role,
        experience: formData.experience,
        specialties: specialtiesArray,
        image: formData.image || "/placeholder-avatar.jpg"
      }

      const url = "/api/admin/team"
      const method = editingMember ? "PUT" : "POST"
      const body = editingMember 
        ? { ...payload, id: editingMember._id }
        : payload

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (data.success) {
        toast.success(editingMember ? "Team member updated!" : "Team member added!")
        handleCloseModal()
        fetchTeamMembers()
      } else {
        toast.error(data.error || "Failed to save team member")
      }
    } catch (error) {
      console.error("Error saving team member:", error)
      toast.error("Failed to save team member")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this team member?")) {
      return
    }

    try {
      const response = await fetch(`/api/admin/team?id=${id}`, {
        method: "DELETE"
      })

      const data = await response.json()

      if (data.success) {
        toast.success("Team member deleted!")
        fetchTeamMembers()
      } else {
        toast.error(data.error || "Failed to delete team member")
      }
    } catch (error) {
      console.error("Error deleting team member:", error)
      toast.error("Failed to delete team member")
    }
  }

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Team Management</h1>
            <p className="text-muted-foreground mt-2">
              Manage your team members displayed on the About page
            </p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="mr-2 h-4 w-4" />
            Add Team Member
          </Button>
        </div>

        {teamMembers.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground mb-4">No team members yet</p>
              <Button onClick={() => handleOpenModal()}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Team Member
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {teamMembers.map((member) => (
              <Card key={member._id}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex items-center gap-3 flex-1">
                      <GripVertical className="h-5 w-5 text-muted-foreground cursor-move" />
                      <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                        {member.image && member.image !== "/placeholder-avatar.jpg" ? (
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <User className="h-8 w-8 text-gray-400" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline">{member.experience}</Badge>
                          {member.specialties.map((specialty, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleOpenModal(member)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(member._id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>
                    {editingMember ? "Edit Team Member" : "Add Team Member"}
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCloseModal}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Name *
                    </label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Role *
                    </label>
                    <Input
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      placeholder="Lead Technician"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Experience *
                    </label>
                    <Input
                      value={formData.experience}
                      onChange={(e) =>
                        setFormData({ ...formData, experience: e.target.value })
                      }
                      placeholder="5+ years"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Specialties (comma-separated)
                    </label>
                    <Input
                      value={formData.specialties}
                      onChange={(e) =>
                        setFormData({ ...formData, specialties: e.target.value })
                      }
                      placeholder="Laptop Repair, Data Recovery, Custom PC Builds"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Separate multiple specialties with commas
                    </p>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Image URL
                    </label>
                    <Input
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      placeholder="https://example.com/image.jpg or leave empty for default"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Leave empty to use default avatar
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      disabled={saving}
                      className="flex-1"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="mr-2 h-4 w-4" />
                          {editingMember ? "Update" : "Create"}
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCloseModal}
                      disabled={saving}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
