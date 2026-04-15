import { auth } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { NewSessionButton } from '@/components/new-session-button'

export default async function MentorPage({ params }: { params: { slug: string } }) {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const mentor = await prisma.mentor.findUnique({
    where: { slug: params.slug },
    include: {
      sessions: {
        where: { userId: session.user.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: {
          messages: { take: 1, orderBy: { createdAt: 'asc' } },
        },
      },
    },
  })

  if (!mentor) notFound()

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Back */}
        <Link href="/mentors" className="inline-flex items-center gap-2 text-cream-dim text-sm hover:text-cream transition-colors mb-12">
          ← Back to mentors
        </Link>

        {/* Mentor hero */}
        <div className="relative bg-surface border border-border rounded-sm p-12 mb-10 overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${mentor.accentColor}60, transparent)` }}
          />
          <div
            className="absolute inset-0 opacity-60"
            style={{ background: `radial-gradient(ellipse 70% 70% at 30% 50%, ${mentor.accentColor}06 0%, transparent 70%)` }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start gap-10">
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0 text-3xl font-serif font-semibold"
              style={{
                background: `${mentor.accentColor}20`,
                border: `2px solid ${mentor.accentColor}50`,
                color: mentor.accentColor,
              }}
            >
              {mentor.name.split(' ').map((n) => n[0]).join('')}
            </div>

            <div className="flex-1">
              <h1 className="font-serif text-5xl text-cream mb-2">{mentor.name}</h1>
              <p className="text-cream-dim text-lg mb-6">{mentor.title}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {mentor.expertiseTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1.5 rounded-full border"
                    style={{
                      borderColor: `${mentor.accentColor}30`,
                      color: mentor.accentColor,
                      background: `${mentor.accentColor}10`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-cream-dim leading-relaxed text-base mb-8 max-w-2xl">
                {mentor.shortBio}
              </p>

              <NewSessionButton mentorId={mentor.id} mentorName={mentor.name} accentColor={mentor.accentColor} />
            </div>
          </div>
        </div>

        {/* Past sessions */}
        {mentor.sessions.length > 0 && (
          <div>
            <h2 className="font-serif text-2xl text-cream mb-6">Your sessions with {mentor.name}</h2>
            <div className="space-y-3">
              {mentor.sessions.map((s) => (
                <Link
                  key={s.id}
                  href={`/session/${s.id}`}
                  className="flex items-center justify-between bg-surface border border-border rounded-sm p-5 hover:border-gold/30 transition-all duration-200 group"
                >
                  <div>
                    <p className="text-cream text-sm font-medium">
                      {s.title || s.messages[0]?.content.slice(0, 60) + '...' || 'New session'}
                    </p>
                    <p className="text-cream-dim text-xs mt-1">
                      {new Date(s.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <span className="text-gold text-sm group-hover:text-gold-light transition-colors">
                    Continue →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
