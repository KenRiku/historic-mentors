import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { createAnthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'

const anthropic = createAnthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
})

function extractCommitments(text: string): string[] {
  const commitments: string[] = []
  const patterns = [
    /I challenge you to ([^.!?\n]+[.!?]?)/gi,
    /commit to ([^.!?\n]+[.!?]?)/gi,
    /your (homework|assignment|task|challenge) (?:is|:) ([^.!?\n]+[.!?]?)/gi,
    /action item[s]?[:\s]+([^.!?\n]+[.!?]?)/gi,
    /try this[:\s]+([^.!?\n]+[.!?]?)/gi,
    /I want you to ([^.!?\n]+[.!?]?)/gi,
    /you should ([^.!?\n]+[.!?]?) this week/gi,
    /before (?:our )?next session[,\s]+([^.!?\n]+[.!?]?)/gi,
  ]

  for (const pattern of patterns) {
    let match
    pattern.lastIndex = 0
    while ((match = pattern.exec(text)) !== null) {
      const captured = match[match.length - 1]?.trim()
      if (captured && captured.length > 10 && captured.length < 300) {
        commitments.push(captured)
      }
    }
  }

  return [...new Set(commitments)].slice(0, 3)
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { messages, sessionId } = body

    if (!sessionId || !messages?.length) {
      return NextResponse.json({ error: 'sessionId and messages are required' }, { status: 400 })
    }

    // Load session with mentor and user profile
    const chatSession = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        mentor: true,
        user: {
          include: { profile: true },
        },
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    if (!chatSession) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    if (chatSession.userId !== session.user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { mentor, user } = chatSession
    const profile = user.profile

    // Build system prompt with user profile context
    let systemPrompt = mentor.systemPrompt

    if (profile) {
      systemPrompt += `\n\n---\n\nCONTEXT ABOUT THE PERSON YOU'RE MENTORING:\n`
      systemPrompt += `Name: ${user.name}\n`
      systemPrompt += `Primary Goal: ${profile.primaryGoal}\n`
      systemPrompt += `Current Challenge: ${profile.currentChallenge}\n`
      systemPrompt += `Stage: ${profile.domainStage}\n`
      systemPrompt += `Preferred Communication Style: ${profile.communicationPreference}\n`
      systemPrompt += `\nTailor your mentorship specifically to this person's situation and goals.`
    }

    // Set session title from first message
    const lastUserMessage = messages[messages.length - 1]
    if (!chatSession.title && lastUserMessage?.role === 'user') {
      const title = lastUserMessage.content.slice(0, 80)
      await prisma.session.update({
        where: { id: sessionId },
        data: { title },
      })
    }

    // Build message history (exclude the last message which we'll pass separately)
    const historyMessages = messages.slice(0, -1).map((m: any) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content,
    }))

    const allMessages = [
      ...historyMessages,
      {
        role: 'user' as const,
        content: lastUserMessage.content,
      },
    ]

    const result = await streamText({
      model: anthropic('claude-3-5-sonnet-20241022'),
      system: systemPrompt,
      messages: allMessages,
      maxTokens: 1024,
      onFinish: async ({ text }) => {
        try {
          // Save user message
          await prisma.message.create({
            data: {
              sessionId,
              role: 'user',
              content: lastUserMessage.content,
            },
          })

          // Save assistant message
          await prisma.message.create({
            data: {
              sessionId,
              role: 'assistant',
              content: text,
            },
          })

          // Update session timestamp
          await prisma.session.update({
            where: { id: sessionId },
            data: { updatedAt: new Date() },
          })

          // Extract and save commitments asynchronously
          const commitmentTexts = extractCommitments(text)
          if (commitmentTexts.length > 0) {
            await Promise.all(
              commitmentTexts.map((description) =>
                prisma.commitment.create({
                  data: {
                    userId: session.user.id,
                    sessionId,
                    mentorId: mentor.id,
                    description,
                  },
                })
              )
            )
          }
        } catch (err) {
          console.error('Error saving messages:', err)
        }
      },
    })

    return result.toDataStreamResponse()
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 })
  }
}
