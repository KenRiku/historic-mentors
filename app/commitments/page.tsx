import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { CommitmentToggle } from '@/components/commitment-toggle'
import { format } from 'date-fns'

export default async function CommitmentsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const commitments = await prisma.commitment.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      mentor: true,
      session: { select: { id: true, title: true } },
    },
  })

  const pending = commitments.filter((c) => !c.completed)
  const completed = commitments.filter((c) => c.completed)

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-16 animate-fade-up">
          <p className="text-gold text-xs tracking-widest uppercase font-sans mb-3">Your Accountability</p>
          <h1 className="font-serif text-5xl text-cream mb-4">Commitments</h1>
          <p className="text-cream-dim text-base leading-relaxed">
            Action items extracted from your sessions. Your mentors are watching.
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-12" />

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-surface border border-border rounded-sm p-6 text-center">
            <p className="font-serif text-4xl text-gold mb-2">{pending.length}</p>
            <p className="text-cream-dim text-xs tracking-widest uppercase">Pending</p>
          </div>
          <div className="bg-surface border border-border rounded-sm p-6 text-center">
            <p className="font-serif text-4xl text-cream mb-2">{completed.length}</p>
            <p className="text-cream-dim text-xs tracking-widest uppercase">Completed</p>
          </div>
        </div>

        {commitments.length === 0 ? (
          <div className="bg-surface border border-border rounded-sm p-16 text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
              <span className="text-gold text-2xl">✓</span>
            </div>
            <h2 className="font-serif text-3xl text-cream mb-4">No commitments yet</h2>
            <p className="text-cream-dim text-sm mb-8 max-w-sm mx-auto leading-relaxed">
              Your mentors will challenge you with action items during your sessions. Start a conversation to receive your first commitment.
            </p>
            <Link
              href="/mentors"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-background font-medium px-6 py-3 rounded transition-colors text-sm"
            >
              Start a session
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Pending */}
            {pending.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl text-cream mb-6">
                  Pending{' '}
                  <span className="text-gold text-lg">({pending.length})</span>
                </h2>
                <div className="space-y-3">
                  {pending.map((commitment) => (
                    <div
                      key={commitment.id}
                      className="bg-surface border border-border rounded-sm p-6 flex items-start gap-5"
                    >
                      <CommitmentToggle
                        id={commitment.id}
                        completed={commitment.completed}
                        accentColor={commitment.mentor.accentColor}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-cream text-sm leading-relaxed mb-3">
                          {commitment.description}
                        </p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded-full text-xs flex items-center justify-center font-serif"
                              style={{
                                background: `${commitment.mentor.accentColor}20`,
                                border: `1px solid ${commitment.mentor.accentColor}40`,
                                color: commitment.mentor.accentColor,
                                fontSize: '8px',
                              }}
                            >
                              {commitment.mentor.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <span className="text-cream-dim text-xs">{commitment.mentor.name}</span>
                          </div>
                          <span className="text-cream-dim/60 text-xs">·</span>
                          <Link
                            href={`/session/${commitment.session.id}`}
                            className="text-cream-dim/60 text-xs hover:text-cream-dim transition-colors"
                          >
                            {commitment.session.title || 'View session'}
                          </Link>
                          <span className="text-cream-dim/60 text-xs">·</span>
                          <span className="text-cream-dim/60 text-xs">
                            {format(new Date(commitment.createdAt), 'MMM d')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completed */}
            {completed.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl text-cream mb-6">
                  Completed{' '}
                  <span className="text-cream-dim text-lg">({completed.length})</span>
                </h2>
                <div className="space-y-3">
                  {completed.map((commitment) => (
                    <div
                      key={commitment.id}
                      className="bg-surface border border-border rounded-sm p-6 flex items-start gap-5 opacity-60"
                    >
                      <CommitmentToggle
                        id={commitment.id}
                        completed={commitment.completed}
                        accentColor={commitment.mentor.accentColor}
                      />
                      <div className="flex-1">
                        <p className="text-cream-dim text-sm leading-relaxed line-through mb-3">
                          {commitment.description}
                        </p>
                        <p className="text-cream-dim/60 text-xs">{commitment.mentor.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
