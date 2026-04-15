'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to create account.')
        return
      }

      // Sign in programmatically after signup
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('Account created but sign-in failed. Please try logging in.')
        router.push('/login')
      } else {
        router.push('/onboarding')
        router.refresh()
      }
    } catch (err) {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 30%, rgba(201,168,76,0.04) 0%, transparent 70%)' }} />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center">
              <span className="text-gold font-serif text-lg font-semibold">H</span>
            </div>
            <span className="font-serif text-cream text-xl tracking-wide">Historic Mentors</span>
          </Link>
        </div>

        <div className="bg-surface border border-border rounded-sm p-10">
          <div className="mb-8">
            <h1 className="font-serif text-4xl text-cream mb-2">Begin your journey</h1>
            <p className="text-cream-dim text-sm">Create your account to access history's greatest minds</p>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-cream-dim text-xs tracking-widest uppercase mb-3">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-background border border-border rounded px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-cream-dim/30"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-cream-dim text-xs tracking-widest uppercase mb-3">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-background border border-border rounded px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-cream-dim/30"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-cream-dim text-xs tracking-widest uppercase mb-3">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full bg-background border border-border rounded px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-cream-dim/30"
                placeholder="Min. 8 characters"
              />
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-800/50 rounded px-4 py-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed text-background font-medium py-3.5 rounded transition-colors text-sm tracking-wide"
            >
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-cream-dim text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-gold hover:text-gold-light transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
