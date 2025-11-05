import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import connectDB from '@/lib/mongodb'
import { User, Order } from '@/lib/models'

// GET /api/admin/users - Get all users with analytics
export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''
    
    const skip = (page - 1) * limit
    
    // Build query
    const query: any = {}
    if (search) {
      query.$or = [
        { 'profile.name': { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { 'profile.email': { $regex: search, $options: 'i' } }
      ]
    }
    if (role) {
      query.role = role
    }
    
    const users = await User.find(query)
      .select('phone profile role createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()
    
    const total = await User.countDocuments(query)
    
    // Get analytics for each user
    const usersWithAnalytics = await Promise.all(
      users.map(async (user) => {
        const orders = await Order.find({ userId: user._id })
        const totalOrders = orders.length
        const totalSpent = orders.reduce((sum, order) => sum + (order.total || 0), 0)
        const lastOrder = orders.length > 0 ? orders[0].createdAt : null
        
        return {
          ...user,
          analytics: {
            totalOrders,
            totalSpent,
            lastOrder
          }
        }
      })
    )
    
    return NextResponse.json({
      users: usersWithAnalytics,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })

  } catch (error) {
    console.error('Get users error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
