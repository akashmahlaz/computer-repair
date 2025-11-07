import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import connectDB from '@/lib/mongodb'
import { Settings } from '@/lib/models'

// GET /api/admin/settings - Get current settings
export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    
    if (!session?.user || (session.user as { role?: string }).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    
    let settings = await Settings.findOne()
    
    // Create default settings if none exist
    if (!settings) {
      settings = await Settings.create({
        currency: 'INR',
        currencySymbol: '₹',
        timezone: 'Asia/Kolkata',
        language: 'en',
        taxRate: 18,
        taxLabel: 'GST',
        freeShippingThreshold: 5000,
        paymentGateways: [
          {
            name: 'Razorpay',
            provider: 'razorpay',
            enabled: true,
            status: 'active'
          },
          {
            name: 'Cash on Delivery',
            provider: 'cod',
            enabled: true,
            status: 'active'
          }
        ],
        shippingProviders: []
      })
    }

    return NextResponse.json({ settings })

  } catch (error) {
    console.error('Get settings error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

// PUT /api/admin/settings - Update settings
export async function PUT(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    
    if (!session?.user || (session.user as { role?: string }).role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    
    const body = await request.json()
    
    let settings = await Settings.findOne()
    
    if (!settings) {
      settings = await Settings.create(body)
    } else {
      settings = await Settings.findOneAndUpdate(
        {},
        { $set: body },
        { new: true, runValidators: true }
      )
    }

    return NextResponse.json({ 
      success: true,
      settings,
      message: 'Settings updated successfully' 
    })

  } catch (error) {
    console.error('Update settings error:', error)
    return NextResponse.json(
      { error: 'Failed to update settings' },
      { status: 500 }
    )
  }
}
