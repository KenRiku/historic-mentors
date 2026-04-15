'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  mentorId: string
  mentorName: string
  accentColor: string
}

export function NewSessionButton({ mentorId, mentorName, accentColor }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mentorId }),
      })
      const data = await res.json()
      if (data.id) {
        router.push(`/session/${data.id}`)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center gap-2 font-medium px-8 py-3.5 rounded transition-all duration-200 text-sm disabled:opacity-70"
      style={{
        background: accentColor,
        color: '#0A0A0B',
      }}
    >
      {loading ? 'Starting session...' : `Begin session with ${mentorName}`}
      {!loading && (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      )}
    </button>
  )
}
