import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { mentorId } = await req.json()

    if (!mentorId) {
      return NextResponse.json({ error: 'mentorId is required' }, { status: 400 })
    }

    const mentor = await prisma.mentor.findUnique({ where: { id: mentorId } })
    if (!mentor) {
      return NextResponse.json({ error: 'Mentor not found' }, { status: 404 })
    }

    const newSession = await prisma.session.create({
      data: {
        userId: session.user.id,
        mentorId,
      },
    })

    return NextResponse.json(newSession)
  } catch (error) {
    console.error('Create session error:', error)
    return NextResponse.json({ error: 'Failed to create session' }, { status: 500 })
  }
}
