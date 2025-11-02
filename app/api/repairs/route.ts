import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth.config"
import connectDB from "@/lib/mongodb"
import { RepairRequest } from "@/lib/models"

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    })
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const repairData = await req.json()

    // Validate required fields
    if (!repairData.deviceType || !repairData.issueDescription) {
      return NextResponse.json({ error: "Device type and issue description are required" }, { status: 400 })
    }

    await connectDB()

    // Generate repair ticket number
    const repairNumber = `RPR-${Date.now()}`

    // Create repair request
    const repair = new RepairRequest({
      ...repairData,
      repairNumber,
      userId: session.user.id,
      status: "pending",
      technician: null,
      estimatedCost: null,
      actualCost: null,
      estimatedCompletion: null,
      actualCompletion: null,
      diagnosis: "",
      repairNotes: "",
      partsUsed: [],
      laborHours: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    })

    await repair.save()

    // Here you would typically:
    // 1. Send confirmation email/SMS to customer
    // 2. Notify repair technicians
    // 3. Create initial repair log entry

    return NextResponse.json({
      success: true,
      repairId: repair._id.toString(),
      repairNumber: repair.repairNumber,
      message: "Repair request submitted successfully"
    })

  } catch (error) {
    console.error("Repair request error:", error)
    return NextResponse.json({ error: "Failed to submit repair request" }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    })
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")
    const status = searchParams.get("status")

    await connectDB()

    const query: Record<string, string> = { userId: session.user.id }
    if (status) {
      query.status = status
    }

    const repairs = await RepairRequest.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    const total = await RepairRequest.countDocuments(query)

    return NextResponse.json({
      repairs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error("Repairs fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch repairs" }, { status: 500 })
  }
}