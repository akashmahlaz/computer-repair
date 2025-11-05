import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import connectDB from '@/lib/mongodb'
import { Order } from '@/lib/models'
import { betterAuthUserService, BetterAuthUser } from '@/lib/better-auth-user'
import { Filter } from 'mongodb'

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
    const limit = parseInt(searchParams.get('limit') || '50')
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''
    
    const skip = (page - 1) * limit
    
    // Build query using Better Auth user service
    const query: Filter<BetterAuthUser> = {}
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }
    if (role && (role === 'customer' || role === 'admin' || role === 'technician')) {
      query.role = role
    }
    
    const users = await betterAuthUserService.findUsers(query, { skip, limit })
    const total = await betterAuthUserService.countUsers(query)
    
    // Get analytics for each user
    const usersWithAnalytics = await Promise.all(
      users.map(async (user) => {
        const orders = await Order.find({ userId: user._id.toString() })
        const totalOrders = orders.length
        const totalSpent = orders.reduce((sum, order) => sum + (order.total || 0), 0)
        const lastOrder = orders.length > 0 ? orders[0].createdAt : null
        
        return {
          _id: user._id.toString(),
          phone: user.phone || '',
          profile: {
            name: user.name || 'Unknown User',
            email: user.email || '',
            avatar: user.image || ''
          },
          role: user.role || 'customer',
          createdAt: user.createdAt || new Date(),
          analytics: {
            totalOrders,
            totalSpent,
            lastOrder
          }
        }
      })
    )
    
    await betterAuthUserService.disconnect()
    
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
    await betterAuthUserService.disconnect()
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}
