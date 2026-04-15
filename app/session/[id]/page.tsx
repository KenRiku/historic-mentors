import { auth } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import { ChatInterface } from '@/components/chat-interface'
import Link from 'next/link'

export default async function SessionPage({ params }: { params: { id: string } }) {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const chatSession = await prisma.session.findUnique({
    where: { id: params.id },
    include: {
      mentor: true,
      messages: {
        orderBy: { createdAt: 'asc' },
      },
    },
  })

  if (!chatSession) notFound()
  if (chatSession.userId !== session.user.id) redirect('/dashboard')

  const initialMessages = chatSession.messages.map((m) => ({
    id: m.id,
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }))

  return (
    <ChatInterface
      sessionId={chatSession.id}
      mentor={chatSession.mentor}
      initialMessages={initialMessages}
      userName={session.user.name || 'Friend'}
    />
  )
}
