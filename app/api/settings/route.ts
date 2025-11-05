import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import { Settings } from '@/lib/models'

// GET /api/settings - Public endpoint to get settings
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    
    let settings = await Settings.findOne()
    
    // Return default settings if none exist
    if (!settings) {
      settings = {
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
        ]
      }
    }

    // Only return enabled payment gateways to public
    const publicSettings = {
      currency: settings.currency,
      currencySymbol: settings.currencySymbol,
      timezone: settings.timezone,
      language: settings.language,
      taxRate: settings.taxRate,
      taxLabel: settings.taxLabel,
      freeShippingThreshold: settings.freeShippingThreshold,
      paymentGateways: settings.paymentGateways
        ?.filter((gw: any) => gw.enabled)
        .map((gw: any) => ({
          name: gw.name,
          provider: gw.provider,
          status: gw.status
        })) || []
    }

    return NextResponse.json({ settings: publicSettings })

  } catch (error) {
    console.error('Get settings error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}
