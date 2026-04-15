import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { Nav } from '@/components/nav'

export default async function MentorsPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/login')

  const mentors = await prisma.mentor.findMany({
    orderBy: { name: 'asc' },
  })

  return (
    <div className="min-h-screen bg-background">
      <Nav />

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-16 animate-fade-up">
          <p className="text-gold text-xs tracking-widest uppercase font-sans mb-3">Your Advisory Council</p>
          <h1 className="font-serif text-5xl md:text-6xl text-cream mb-4">Choose your mentor</h1>
          <p className="text-cream-dim text-base leading-relaxed max-w-xl">
            Each mentor brings a unique philosophy, perspective, and communication style. Select the mind that resonates with your current challenge.
          </p>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mentors.map((mentor) => (
            <Link
              key={mentor.id}
              href={`/mentors/${mentor.slug}`}
              className="group relative bg-surface border border-border rounded-sm p-8 hover:border-opacity-60 transition-all duration-300 overflow-hidden block"
            >
              <div
                className="absolute top-0 left-0 w-full h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${mentor.accentColor}40, transparent)` }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(ellipse 60% 60% at 50% 0%, ${mentor.accentColor}08 0%, transparent 70%)` }}
              />

              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-6 text-lg font-serif font-semibold transition-transform group-hover:scale-105"
                  style={{
                    background: `${mentor.accentColor}20`,
                    border: `1px solid ${mentor.accentColor}40`,
                    color: mentor.accentColor,
                  }}
                >
                  {mentor.name.split(' ').map((n) => n[0]).join('')}
                </div>

                <h3 className="font-serif text-2xl text-cream mb-1 group-hover:text-gold transition-colors">
                  {mentor.name}
                </h3>
                <p className="text-cream-dim text-sm mb-5">{mentor.title}</p>

                <p className="text-cream-dim text-sm leading-relaxed mb-6 line-clamp-3">
                  {mentor.shortBio}
                </p>

                <div className="flex flex-wrap gap-2">
                  {mentor.expertiseTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full border"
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

                <div className="mt-6 flex items-center gap-2 text-xs" style={{ color: mentor.accentColor }}>
                  <span>Begin a session</span>
                  <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
