import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import { betterAuthUserService } from '@/lib/better-auth-user'

// POST /api/admin/users/[id]/promote - Update user role
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const { role } = await request.json()
    
    if (!['customer', 'admin', 'technician'].includes(role)) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 })
    }
    
    const result = await betterAuthUserService.updateUserRole(
      id,
      role as 'customer' | 'admin' | 'technician'
    )
    
    await betterAuthUserService.disconnect()
    
    if (!result) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    return NextResponse.json({
      success: true,
      user: {
        _id: result._id.toString(),
        phone: result.phone,
        name: result.name,
        role: result.role
      },
      message: `User role updated to ${role}`
    })

  } catch (error) {
    console.error('Promote user error:', error)
    await betterAuthUserService.disconnect()
    return NextResponse.json(
      { error: 'Failed to update user role' },
      { status: 500 }
    )
  }
}
