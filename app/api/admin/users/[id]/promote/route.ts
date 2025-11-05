import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth.config'
import connectDB from '@/lib/mongodb'
import { User } from '@/lib/models'

// POST /api/admin/users/[id]/promote - Promote user to admin
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: request.headers })
    
    if (!session?.user || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    
    const { id } = await params
    const { role } = await request.json()
    
    if (!['customer', 'admin', 'technician'].includes(role)) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 })
    }
    
    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    ).select('phone profile role')
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    return NextResponse.json({
      success: true,
      user,
      message: `User role updated to ${role}`
    })

  } catch (error) {
    console.error('Promote user error:', error)
    return NextResponse.json(
      { error: 'Failed to update user role' },
      { status: 500 }
    )
  }
}
