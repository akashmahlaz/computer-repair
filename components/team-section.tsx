"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/mobile"
import { Badge } from "@/components/mobile"
import { User, Loader2 } from "lucide-react"

interface TeamMember {
  _id: string
  name: string
  role: string
  experience: string
  specialties: string[]
  image: string
  order: number
}

interface TeamSectionProps {
  layout?: "grid" | "list"
  columns?: 2 | 3 | 4
  showAll?: boolean
  limit?: number
  className?: string
  cardClassName?: string
  showExperience?: boolean
  showSpecialties?: boolean
}

export default function TeamSection({
  layout = "grid",
  columns = 3,
  showAll = true,
  limit,
  className = "",
  cardClassName = "",
  showExperience = true,
  showSpecialties = true
}: TeamSectionProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTeamMembers()
  }, [])

  const fetchTeamMembers = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/team")
      const data = await response.json()
      
      if (data.success) {
        const members = showAll ? data.teamMembers : data.teamMembers.slice(0, limit || 3)
        setTeamMembers(members)
      }
    } catch (error) {
      console.error("Failed to fetch team members:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (teamMembers.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No team members to display</p>
      </div>
    )
  }

  const gridColsClass = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4"
  }[columns]

  return (
    <div className={`${layout === "grid" ? `grid ${gridColsClass} gap-8` : "space-y-4"} ${className}`}>
      {teamMembers.map((member) => (
        <Card key={member._id} className={`text-center border-0 shadow-lg ${cardClassName}`}>
          <CardHeader>
            <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto mb-4 flex items-center justify-center overflow-hidden">
              {member.image && member.image !== "/placeholder-avatar.jpg" ? (
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="h-12 w-12 text-gray-400" />
              )}
            </div>
            <CardTitle className="text-xl">{member.name}</CardTitle>
            <CardDescription>{member.role}</CardDescription>
            {showExperience && (
              <Badge variant="outline" className="w-fit mx-auto">
                {member.experience}
              </Badge>
            )}
          </CardHeader>
          {showSpecialties && member.specialties.length > 0 && (
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium text-sm">Specialties:</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  )
}
