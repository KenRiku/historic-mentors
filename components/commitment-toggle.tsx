'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  id: string
  completed: boolean
  accentColor: string
}

export function CommitmentToggle({ id, completed, accentColor }: Props) {
  const [isCompleted, setIsCompleted] = useState(completed)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  async function toggle() {
    const newVal = !isCompleted
    setIsCompleted(newVal)

    try {
      await fetch('/api/commitments', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, completed: newVal }),
      })
      startTransition(() => {
        router.refresh()
      })
    } catch (err) {
      setIsCompleted(!newVal)
    }
  }

  return (
    <button
      onClick={toggle}
      disabled={isPending}
      className="flex-shrink-0 w-6 h-6 rounded border flex items-center justify-center transition-all duration-200 mt-0.5"
      style={{
        borderColor: isCompleted ? accentColor : '#2A2820',
        background: isCompleted ? `${accentColor}20` : 'transparent',
      }}
      title={isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
    >
      {isCompleted && (
        <svg
          className="w-3.5 h-3.5"
          style={{ color: accentColor }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </button>
  )
}
