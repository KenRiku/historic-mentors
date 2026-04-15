'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export function Nav() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path: string) => pathname?.startsWith(path)

  if (!session) return null

  return (
    <nav className="border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
            <span className="text-gold text-xs font-serif">H</span>
          </div>
          <span className="font-serif text-cream text-lg tracking-wide">Historic Mentors</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/dashboard"
            className={`text-sm tracking-wide transition-colors ${
              isActive('/dashboard')
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/mentors"
            className={`text-sm tracking-wide transition-colors ${
              isActive('/mentors')
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Mentors
          </Link>
          <Link
            href="/sessions"
            className={`text-sm tracking-wide transition-colors ${
              isActive('/sessions')
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Sessions
          </Link>
          <Link
            href="/commitments"
            className={`text-sm tracking-wide transition-colors ${
              isActive('/commitments')
                ? 'text-gold'
                : 'text-cream-dim hover:text-cream'
            }`}
          >
            Commitments
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-cream-dim text-sm hidden md:block">{session.user?.name}</span>
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="text-sm text-cream-dim hover:text-cream transition-colors border border-border px-4 py-1.5 rounded hover:border-gold/30"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  )
}
