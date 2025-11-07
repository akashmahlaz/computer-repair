import { NextResponse } from "next/server"
import connectToDatabase from "@/lib/mongodb"
import TeamMember from "@/models/Team"
import { auth } from "@/lib/auth.config"
import { headers } from "next/headers"

// GET - Fetch all team members (public)
export async function GET() {
  try {
    await connectToDatabase()
    
    const teamMembers = await TeamMember.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean()

    return NextResponse.json({ 
      success: true,
      teamMembers 
    })
  } catch (error) {
    console.error("Error fetching team members:", error)
    return NextResponse.json(
      { success: false, error: "Failed to fetch team members" },
      { status: 500 }
    )
  }
}

// POST - Create new team member (admin only)
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    })

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    await connectToDatabase()

    const body = await request.json()
    const { name, role, experience, specialties, image, order } = body

    // Validate required fields
    if (!name || !role || !experience) {
      return NextResponse.json(
        { error: "Name, role, and experience are required" },
        { status: 400 }
      )
    }

    // Get the highest order value
    const maxOrderMember = await TeamMember.findOne().sort({ order: -1 })
    const newOrder = order !== undefined ? order : (maxOrderMember?.order || 0) + 1

    const teamMember = await TeamMember.create({
      name,
      role,
      experience,
      specialties: specialties || [],
      image: image || '/placeholder-avatar.jpg',
      order: newOrder,
      isActive: true
    })

    return NextResponse.json({ 
      success: true,
      teamMember 
    }, { status: 201 })
  } catch (error) {
    console.error("Error creating team member:", error)
    return NextResponse.json(
      { success: false, error: "Failed to create team member" },
      { status: 500 }
    )
  }
}

// PUT - Update team member (admin only)
export async function PUT(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    })

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    await connectToDatabase()

    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { error: "Team member ID is required" },
        { status: 400 }
      )
    }

    const teamMember = await TeamMember.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    )

    if (!teamMember) {
      return NextResponse.json(
        { error: "Team member not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ 
      success: true,
      teamMember 
    })
  } catch (error) {
    console.error("Error updating team member:", error)
    return NextResponse.json(
      { success: false, error: "Failed to update team member" },
      { status: 500 }
    )
  }
}

// DELETE - Delete team member (admin only)
export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    })

    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    await connectToDatabase()

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { error: "Team member ID is required" },
        { status: 400 }
      )
    }

    const teamMember = await TeamMember.findByIdAndDelete(id)

    if (!teamMember) {
      return NextResponse.json(
        { error: "Team member not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ 
      success: true,
      message: "Team member deleted successfully" 
    })
  } catch (error) {
    console.error("Error deleting team member:", error)
    return NextResponse.json(
      { success: false, error: "Failed to delete team member" },
      { status: 500 }
    )
  }
}
