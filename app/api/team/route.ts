import { NextResponse } from "next/server"
import connectToDatabase from "@/lib/mongodb"
import TeamMember from "@/models/Team"

// GET - Fetch all active team members (public)
export async function GET() {
  try {
    await connectToDatabase()
    
    const teamMembers = await TeamMember.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .select('-__v')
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
