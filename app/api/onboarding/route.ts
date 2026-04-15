import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { primaryGoal, currentChallenge, domainStage, communicationPreference } =
      await req.json()

    if (!primaryGoal || !currentChallenge || !domainStage || !communicationPreference) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    await prisma.profile.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        primaryGoal,
        currentChallenge,
        domainStage,
        communicationPreference,
        onboardingCompleted: true,
      },
      update: {
        primaryGoal,
        currentChallenge,
        domainStage,
        communicationPreference,
        onboardingCompleted: true,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Onboarding error:', error)
    return NextResponse.json(
      { error: 'Failed to save profile.' },
      { status: 500 }
    )
  }
}
