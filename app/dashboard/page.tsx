import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { format } from 'date-fns'

export default async function DashboardPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      profile: true,
      sessions: {
        orderBy: { createdAt: 'desc' },
        take: 3,
        include: { mentor: true },
      },
      commitments: {
        where: { completed: false },
      },
    },
  })

  if (!user) redirect('/login')
  if (!user.profile?.onboardingCompleted) redirect('/onboarding')

  const recentSessions = user.sessions
  const pendingCommitments = user.commitments.length

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome header */}
        <div className="mb-16 animate-fade-up">
          <p className="text-gold text-xs tracking-widest uppercase font-sans mb-3">Your Dashboard</p>
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-4">
            Good day, <span className="italic">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-cream-dim text-base leading-relaxed max-w-xl">
            Your council of mentors awaits. Choose a mind to learn from, continue a session, or review your commitments.
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-16" />

        {/* Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-surface border border-border rounded-sm p-8 relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
            <p className="text-cream-dim text-xs tracking-widest uppercase mb-4">Total Sessions</p>
            <p className="font-serif text-5xl text-cream">{recentSessions.length > 0 ? user.sessions.length : 0}</p>
          </div>
          <div className="bg-surface border border-border rounded-sm p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
            <p className="text-cream-dim text-xs tracking-widest uppercase mb-4">Pending Commitments</p>
            <p className="font-serif text-5xl text-gold">{pendingCommitments}</p>
          </div>
          <div className="bg-surface border border-border rounded-sm p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
            <p className="text-cream-dim text-xs tracking-widest uppercase mb-4">Your Goal</p>
            <p className="text-cream text-sm leading-relaxed line-clamp-2">{user.profile?.primaryGoal}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Recent sessions */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl text-cream">Recent Sessions</h2>
              <Link href="/sessions" className="text-gold text-sm hover:text-gold-light transition-colors">
                View all →
              </Link>
            </div>

            {recentSessions.length === 0 ? (
              <div className="bg-surface border border-border rounded-sm p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
                  <span className="text-gold text-2xl font-serif">∞</span>
                </div>
                <h3 className="font-serif text-2xl text-cream mb-3">No sessions yet</h3>
                <p className="text-cream-dim text-sm mb-8 max-w-sm mx-auto leading-relaxed">
                  Your journey begins with a single conversation. Choose a mentor and start your first session.
                </p>
                <Link
                  href="/mentors"
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-background font-medium px-6 py-3 rounded transition-colors text-sm"
                >
                  Choose a mentor
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentSessions.map((s) => (
                  <Link
                    key={s.id}
                    href={`/session/${s.id}`}
                    className="block bg-surface border border-border rounded-sm p-6 hover:border-gold/30 transition-all duration-200 group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-serif font-semibold"
                          style={{
                            background: `${s.mentor.accentColor}20`,
                            border: `1px solid ${s.mentor.accentColor}40`,
                            color: s.mentor.accentColor,
                          }}
                        >
                          {s.mentor.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-cream text-sm font-medium mb-1">
                            {s.title || `Session with ${s.mentor.name}`}
                          </p>
                          <p className="text-cream-dim text-xs">{s.mentor.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-cream-dim text-xs">{format(new Date(s.createdAt), 'MMM d, yyyy')}</p>
                        <span className="text-gold text-xs group-hover:text-gold-light transition-colors">
                          Continue →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quick access */}
          <div>
            <h2 className="font-serif text-2xl text-cream mb-8">Quick Start</h2>
            <div className="bg-surface border border-border rounded-sm p-8 space-y-4">
              <Link
                href="/mentors"
                className="flex items-center gap-4 p-4 rounded border border-border hover:border-gold/30 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <span className="text-gold text-sm">⊕</span>
                </div>
                <div>
                  <p className="text-cream text-sm font-medium">New Session</p>
                  <p className="text-cream-dim text-xs">Browse mentors</p>
                </div>
              </Link>

              {pendingCommitments > 0 && (
                <Link
                  href="/commitments"
                  className="flex items-center gap-4 p-4 rounded border border-gold/20 bg-gold/5 hover:border-gold/40 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                    <span className="text-gold text-sm font-serif">{pendingCommitments}</span>
                  </div>
                  <div>
                    <p className="text-cream text-sm font-medium">Pending Commitments</p>
                    <p className="text-cream-dim text-xs">Review your action items</p>
                  </div>
                </Link>
              )}

              <Link
                href="/sessions"
                className="flex items-center gap-4 p-4 rounded border border-border hover:border-gold/30 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <span className="text-gold text-sm">≡</span>
                </div>
                <div>
                  <p className="text-cream text-sm font-medium">Session History</p>
                  <p className="text-cream-dim text-xs">All past conversations</p>
                </div>
              </Link>
            </div>

            {/* Profile summary */}
            <div className="mt-6 bg-surface border border-border rounded-sm p-6">
              <p className="text-cream-dim text-xs tracking-widest uppercase mb-4">Your Profile</p>
              <div className="space-y-3">
                <div>
                  <p className="text-gold text-xs mb-1">Communication style</p>
                  <p className="text-cream text-sm capitalize">{user.profile?.communicationPreference}</p>
                </div>
                <div>
                  <p className="text-gold text-xs mb-1">Current stage</p>
                  <p className="text-cream text-sm capitalize">{user.profile?.domainStage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
