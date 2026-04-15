import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function PATCH(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id, completed } = await req.json()

    if (!id || typeof completed !== 'boolean') {
      return NextResponse.json({ error: 'id and completed are required' }, { status: 400 })
    }

    const commitment = await prisma.commitment.findUnique({ where: { id } })
    if (!commitment || commitment.userId !== session.user.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const updated = await prisma.commitment.update({
      where: { id },
      data: { completed },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Commitment update error:', error)
    return NextResponse.json({ error: 'Failed to update commitment' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const commitments = await prisma.commitment.findMany({
      where: { userId: session.user.id },
      include: { mentor: true },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(commitments)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch commitments' }, { status: 500 })
  }
}
