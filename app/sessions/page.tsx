import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { format } from 'date-fns'

export default async function SessionsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const sessions = await prisma.session.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      mentor: true,
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
      _count: {
        select: { messages: true },
      },
    },
  })

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-16 animate-fade-up">
          <p className="text-gold text-xs tracking-widest uppercase font-sans mb-3">Your History</p>
          <h1 className="font-serif text-5xl text-cream mb-4">Session Archive</h1>
          <p className="text-cream-dim text-base leading-relaxed">
            Every conversation, preserved. Your journey through the ages.
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-12" />

        {sessions.length === 0 ? (
          <div className="bg-surface border border-border rounded-sm p-16 text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
              <span className="text-gold text-2xl font-serif">∅</span>
            </div>
            <h2 className="font-serif text-3xl text-cream mb-4">No sessions yet</h2>
            <p className="text-cream-dim text-sm mb-8 max-w-sm mx-auto">
              Begin your first conversation with one of history's greatest minds.
            </p>
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-background font-medium px-6 py-3 rounded transition-colors text-sm"
            >
              Browse mentors
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {sessions.map((s) => (
              <Link
                key={s.id}
                href={`/session/${s.id}`}
                className="block bg-surface border border-border rounded-sm p-6 hover:border-gold/30 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-serif"
                      style={{
                        background: `${s.mentor.accentColor}20`,
                        border: `1px solid ${s.mentor.accentColor}40`,
                        color: s.mentor.accentColor,
                      }}
                    >
                      {s.mentor.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="text-cream text-sm font-medium truncate">
                          {s.title || `Session with ${s.mentor.name}`}
                        </p>
                      </div>
                      <p className="text-cream-dim text-xs mb-3">{s.mentor.name} · {s.mentor.title}</p>
                      {s.messages[0] && (
                        <p className="text-cream-dim/70 text-xs line-clamp-1">
                          {s.messages[0].content.slice(0, 120)}...
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-cream-dim text-xs mb-2">
                      {format(new Date(s.createdAt), 'MMM d, yyyy')}
                    </p>
                    <p className="text-cream-dim/60 text-xs mb-3">
                      {s._count.messages} message{s._count.messages !== 1 ? 's' : ''}
                    </p>
                    <span className="text-gold text-xs group-hover:text-gold-light transition-colors">
                      Continue →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
