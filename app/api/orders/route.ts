import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth.config"
import connectDB from "@/lib/mongodb"
import { Order } from "@/lib/models"

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: req.headers,
    })
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const orderData = await req.json()

    // Validate required fields
    if (!orderData.items || orderData.items.length === 0) {
      return NextResponse.json({ error: "Order items are required" }, { status: 400 })
    }

    if (!orderData.shippingInfo || !orderData.shippingInfo.firstName) {
      return NextResponse.json({ error: "Shipping information is required" }, { status: 400 })
    }

    await connectDB()

    // Create order with additional metadata
    const order = new Order({
      ...orderData,
      userId: session.user.id,
      orderNumber: `CSR-${Date.now()}`,
      paymentStatus: "pending",
      fulfillmentStatus: "processing",
      trackingNumber: null,
      estimatedDelivery: new Date(Date.now() + (orderData.deliveryMethod === "overnight" ? 1 : orderData.deliveryMethod === "express" ? 3 : 7) * 24 * 60 * 60 * 1000),
      createdAt: new Date(),
      updatedAt: new Date()
    })

    await order.save()

    // Here you would typically:
    // 1. Process payment with Stripe/PayPal
    // 2. Send confirmation email
    // 3. Update inventory
    // 4. Create shipping label

    return NextResponse.json({
      success: true,
      orderId: order._id.toString(),
      orderNumber: order.orderNumber,
      message: "Order placed successfully"
    })

  } catch (error) {
    console.error("Order processing error:", error)
    return NextResponse.json({ error: "Failed to process order" }, { status: 500 })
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

    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    const total = await Order.countDocuments(query)

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error("Orders fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}