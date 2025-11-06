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
    const ticketNumber = `RPR-${Date.now()}`

    // Extract customer info if provided
    const customerInfo = repairData.customerInfo || {}

    // Prepare repair data
    const repairPayload = {
      ticketNumber,
      userId: session.user.id,
      deviceType: repairData.deviceType,
      brand: repairData.brand,
      deviceModel: repairData.deviceModel || "Not specified",
      issueDescription: repairData.issueDescription,
      status: "pending", // Valid enum value
      urgency: repairData.urgency || "medium",
      priority: repairData.urgency || "medium", // Map urgency to priority
      customerNotes: customerInfo.phone ? `Phone: ${customerInfo.phone}${customerInfo.address ? '\nAddress: ' + customerInfo.address : ''}` : undefined,
      dateReceived: new Date()
    }

    console.log('Creating repair with data:', repairPayload)

    // Create repair request
    const repair = new RepairRequest(repairPayload)

    await repair.save()
    
    console.log('Repair saved successfully:', repair._id)

    // Here you would typically:
    // 1. Send confirmation email/SMS to customer
    // 2. Notify repair technicians
    // 3. Create initial repair log entry

    return NextResponse.json({
      success: true,
      repairId: repair._id.toString(),
      repairNumber: ticketNumber,
      message: "Repair request submitted successfully"
    })

  } catch (error: unknown) {
    console.error("Repair request error:", error)
    
    // Return detailed validation errors
    if (error && typeof error === 'object' && 'name' in error && error.name === 'ValidationError') {
      const mongooseError = error as unknown as { errors: Record<string, { message: string }>, message: string }
      const validationErrors = Object.values(mongooseError.errors).map((err) => err.message)
      return NextResponse.json({ 
        error: "Validation failed", 
        details: validationErrors,
        rawError: mongooseError.message 
      }, { status: 400 })
    }
    
    const errorMessage = error instanceof Error ? error.message : "Failed to submit repair request"
    return NextResponse.json({ 
      error: errorMessage 
    }, { status: 500 })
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
      .lean({ virtuals: true })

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