import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth.config"
import connectDB from "@/lib/mongodb"
import { RepairRequest } from "@/lib/models"

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    })
    
    // Check if user is admin
    if (!session?.user || (session.user as { role?: string }).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    const status = searchParams.get("status")

    await connectDB()

    const query: Record<string, unknown> = {}
    if (status) query.status = status

    const repairs = await RepairRequest.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean({ virtuals: true })

    const total = await RepairRequest.countDocuments(query)

    return NextResponse.json({
      repairs,
      total,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error("Admin repairs fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch repairs" }, { status: 500 })
  }
}
