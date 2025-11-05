import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'

// Check if Razorpay credentials are available
const isRazorpayConfigured = Boolean(
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && 
  process.env.RAZORPAY_KEY_SECRET
)

// Initialize Razorpay lazily
async function getRazorpayInstance() {
  if (!isRazorpayConfigured) {
    return null
  }
  
  const Razorpay = (await import('razorpay')).default
  return new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  })
}

export async function POST(request: NextRequest) {
  try {
    // Check if Razorpay is configured
    if (!isRazorpayConfigured) {
      return NextResponse.json(
        { error: 'Payment gateway not configured' },
        { status: 503 }
      )
    }

    const razorpay = await getRazorpayInstance()
    if (!razorpay) {
      return NextResponse.json(
        { error: 'Payment gateway not available' },
        { status: 503 }
      )
    }

    // Check authentication
    const session = await auth.api.getSession({
      headers: request.headers
    })

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { amount, currency = 'INR', orderId, receipt } = await request.json()

    if (!amount) {
      return NextResponse.json(
        { error: 'Amount is required' },
        { status: 400 }
      )
    }

    // Create Razorpay order
    const options = {
      amount: Math.round(amount * 100), // Amount in paise (smallest currency unit)
      currency,
      receipt: receipt || `order_${Date.now()}`,
      notes: {
        orderId: orderId || '',
        userId: session.user.id
      }
    }

    const razorpayOrder = await razorpay.orders.create(options)

    return NextResponse.json({
      success: true,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID
    })
  } catch (error) {
    console.error('Razorpay order creation error:', error)
    return NextResponse.json(
      { error: 'Failed to create payment order' },
      { status: 500 }
    )
  }
}
