import Link from 'next/link'

const mentors = [
  {
    name: 'Steve Jobs',
    title: 'Co-founder of Apple',
    accent: '#FF6B35',
    initials: 'SJ',
    quote: 'Innovation distinguishes between a leader and a follower.',
    expertise: ['Product Design', 'Entrepreneurship', 'Innovation'],
  },
  {
    name: 'Warren Buffett',
    title: 'Legendary Investor',
    accent: '#2E86AB',
    initials: 'WB',
    quote: 'The stock market is a device for transferring money from the impatient to the patient.',
    expertise: ['Investing', 'Business', 'Wealth'],
  },
  {
    name: 'Marcus Aurelius',
    title: 'Roman Emperor & Stoic Philosopher',
    accent: '#8B7355',
    initials: 'MA',
    quote: 'You have power over your mind, not outside events. Realize this, and you will find strength.',
    expertise: ['Stoicism', 'Leadership', 'Resilience'],
  },
  {
    name: 'Marie Curie',
    title: 'Pioneer in Radioactivity Research',
    accent: '#5B8C5A',
    initials: 'MC',
    quote: 'Nothing in life is to be feared, it is only to be understood.',
    expertise: ['Science', 'Perseverance', 'Breaking Barriers'],
  },
  {
    name: 'Richard Feynman',
    title: 'Nobel Prize Physicist',
    accent: '#9B59B6',
    initials: 'RF',
    quote: 'If you think you understand quantum mechanics, you don\'t understand quantum mechanics.',
    expertise: ['Physics', 'Teaching', 'Problem-Solving'],
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
              <span className="text-gold text-xs font-serif font-semibold">H</span>
            </div>
            <span className="font-serif text-cream text-lg tracking-wide">Historic Mentors</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm text-cream-dim hover:text-cream transition-colors">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-sm bg-gold hover:bg-gold-light text-background font-medium px-5 py-2 rounded transition-colors"
            >
              Begin your journey
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background atmospheric effect */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-24">
          <div className="inline-flex items-center gap-2 border border-gold/30 bg-gold/5 rounded-full px-5 py-2 mb-10">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
            <span className="text-gold text-xs tracking-widest uppercase font-sans">Private Mentorship Platform</span>
          </div>

          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-cream leading-none tracking-tight mb-8">
            Learn from
            <br />
            <span className="text-gold italic">history's greatest</span>
            <br />
            minds
          </h1>

          <p className="font-sans text-cream-dim text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Have intimate, one-on-one coaching conversations with AI-powered versions of the world's most brilliant thinkers — each embodying their authentic philosophy, wisdom, and style.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-background font-medium text-base px-8 py-4 rounded transition-all duration-200 hover:shadow-lg hover:shadow-gold/20"
            >
              Begin your journey
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 border border-border hover:border-gold/30 text-cream-dim hover:text-cream text-base px-8 py-4 rounded transition-all duration-200"
            >
              I have an account
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold" />
          <span className="text-gold text-xs tracking-widest uppercase">Scroll</span>
        </div>
      </section>

      {/* Mentors Grid */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-gold text-xs tracking-widest uppercase font-sans mb-4">Your Council of Advisors</p>
            <h2 className="font-serif text-5xl md:text-6xl text-cream mb-6">Meet your mentors</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mentors.map((mentor) => (
              <div
                key={mentor.name}
                className="group relative bg-surface border border-border rounded-sm p-8 hover:border-opacity-50 transition-all duration-300 overflow-hidden"
                style={{ '--accent': mentor.accent } as any}
              >
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: `linear-gradient(90deg, transparent, ${mentor.accent}40, transparent)` }} />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: `radial-gradient(ellipse 60% 60% at 50% 0%, ${mentor.accent}08 0%, transparent 70%)` }} />

                <div className="relative z-10">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-6 text-lg font-serif font-semibold"
                    style={{ background: `${mentor.accent}20`, border: `1px solid ${mentor.accent}40`, color: mentor.accent }}
                  >
                    {mentor.initials}
                  </div>

                  <h3 className="font-serif text-2xl text-cream mb-1">{mentor.name}</h3>
                  <p className="text-cream-dim text-sm mb-6">{mentor.title}</p>

                  <blockquote className="text-cream-dim text-sm italic leading-relaxed mb-6 border-l-2 pl-4" style={{ borderColor: `${mentor.accent}50` }}>
                    "{mentor.quote}"
                  </blockquote>

                  <div className="flex flex-wrap gap-2">
                    {mentor.expertise.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full border"
                        style={{ borderColor: `${mentor.accent}30`, color: mentor.accent, background: `${mentor.accent}10` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* CTA card */}
            <div className="relative bg-surface border border-gold/20 rounded-sm p-8 flex flex-col items-center justify-center text-center group hover:border-gold/40 transition-all duration-300">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 mx-auto">
                  <span className="text-gold text-2xl">+</span>
                </div>
                <h3 className="font-serif text-2xl text-cream mb-3">More mentors coming</h3>
                <p className="text-cream-dim text-sm leading-relaxed">
                  We're continuously adding history's most influential figures to your advisory council.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-gold text-xs tracking-widest uppercase font-sans mb-4">The Experience</p>
            <h2 className="font-serif text-5xl text-cream mb-6">How it works</h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Choose your mentor',
                desc: 'Browse history\'s greatest minds and select the one whose wisdom aligns with your current challenge.',
              },
              {
                step: '02',
                title: 'Have a real conversation',
                desc: 'Engage in a streaming, live dialogue. Ask anything. Receive guidance shaped by their actual documented philosophy.',
              },
              {
                step: '03',
                title: 'Act on your commitments',
                desc: 'Each session surfaces concrete action items. Track your commitments and build real momentum.',
              },
            ].map((feature) => (
              <div key={feature.step} className="text-center">
                <div className="font-serif text-6xl text-gold/20 mb-4">{feature.step}</div>
                <h3 className="font-serif text-2xl text-cream mb-4">{feature.title}</h3>
                <p className="text-cream-dim text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-6xl md:text-7xl text-cream mb-8 leading-tight">
            The wisdom of the ages,<br />
            <span className="text-gold italic">at your service</span>
          </h2>
          <p className="text-cream-dim text-lg mb-12 leading-relaxed">
            Join an exclusive community of ambitious individuals learning directly from the greatest minds in human history.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-background font-medium text-base px-10 py-5 rounded transition-all duration-200 hover:shadow-xl hover:shadow-gold/20"
          >
            Start your first session free
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
              <span className="text-gold text-xs font-serif">H</span>
            </div>
            <span className="font-serif text-cream-dim text-sm">Historic Mentors</span>
          </div>
          <p className="text-cream-dim/50 text-xs">
            © {new Date().getFullYear()} Riku Kenju. All AI mentors are simulations for educational purposes.
          </p>
        </div>
      </footer>
    </div>
  )
}
