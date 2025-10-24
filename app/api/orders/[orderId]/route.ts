import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import { Order } from "@/lib/models"

export async function GET(
  req: NextRequest,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await connectDB()

    const order = await Order.findOne({
      _id: params.orderId,
      userId: session.user.id
    }).lean()

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json({ order })

  } catch (error) {
    console.error("Order fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { orderId: string } }
) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const updates = await req.json()

    await connectDB()

    // Only allow customers to cancel orders, admins can update anything
    const allowedUpdates = session.user.role === "admin" 
      ? updates 
      : { status: updates.status === "cancelled" ? "cancelled" : undefined }

    const order = await Order.findOneAndUpdate(
      {
        _id: params.orderId,
        userId: session.user.id
      },
      {
        ...allowedUpdates,
        updatedAt: new Date()
      },
      { new: true }
    ).lean()

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    return NextResponse.json({ order })

  } catch (error) {
    console.error("Order update error:", error)
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
  }
}