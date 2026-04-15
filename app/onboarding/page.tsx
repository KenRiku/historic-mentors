'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

const steps = [
  {
    id: 1,
    title: 'What is your primary goal?',
    subtitle: 'What are you working to achieve in the next 6–12 months?',
    field: 'primaryGoal',
    type: 'textarea',
    placeholder: 'e.g., Launch my own business, become a better leader, master a new skill...',
  },
  {
    id: 2,
    title: 'What is your current challenge?',
    subtitle: 'Describe the most pressing obstacle standing between you and your goal.',
    field: 'currentChallenge',
    type: 'textarea',
    placeholder: 'e.g., I struggle with focus and procrastination, I don\'t know how to price my products...',
  },
  {
    id: 3,
    title: 'Where are you in your journey?',
    subtitle: 'Help us understand your current stage.',
    field: 'domainStage',
    type: 'select',
    options: [
      { value: 'exploring', label: 'Exploring — Still figuring out what I want' },
      { value: 'early', label: 'Early stage — Just getting started' },
      { value: 'building', label: 'Building — Making real progress but facing obstacles' },
      { value: 'scaling', label: 'Scaling — Growing and expanding' },
      { value: 'transforming', label: 'Transforming — Reinventing myself or my work' },
    ],
  },
  {
    id: 4,
    title: 'How do you prefer to receive feedback?',
    subtitle: 'Your mentors will tailor their style to your preference.',
    field: 'communicationPreference',
    type: 'select',
    options: [
      { value: 'direct', label: 'Direct — Give it to me straight, no sugar-coating' },
      { value: 'socratic', label: 'Socratic — Guide me with questions to find my own answers' },
      { value: 'encouraging', label: 'Encouraging — Support and motivate me throughout' },
      { value: 'analytical', label: 'Analytical — Data and logic over emotion' },
      { value: 'philosophical', label: 'Philosophical — Deep thinking and broader perspective' },
    ],
  },
]

export default function OnboardingPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState({
    primaryGoal: '',
    currentChallenge: '',
    domainStage: '',
    communicationPreference: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const step = steps[currentStep]
  const currentValue = answers[step.field as keyof typeof answers]
  const isLast = currentStep === steps.length - 1

  function handleChange(value: string) {
    setAnswers((prev) => ({ ...prev, [step.field]: value }))
  }

  async function handleNext() {
    if (!currentValue.trim()) {
      setError('Please provide an answer to continue.')
      return
    }
    setError('')

    if (isLast) {
      await handleSubmit()
    } else {
      setCurrentStep((prev) => prev + 1)
    }
  }

  async function handleSubmit() {
    setLoading(true)
    try {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(answers),
      })

      if (!res.ok) {
        throw new Error('Failed to save profile')
      }

      router.push('/dashboard')
    } catch (err) {
      setError('Failed to save your profile. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6 relative">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 30%, rgba(201,168,76,0.04) 0%, transparent 70%)' }} />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center mx-auto mb-4">
            <span className="text-gold font-serif text-lg font-semibold">H</span>
          </div>
          <p className="text-cream-dim text-sm">
            Welcome{session?.user?.name ? `, ${session.user.name}` : ''}. Let's set the stage.
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex justify-between text-xs text-cream-dim mb-3">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <div className="h-px bg-border rounded-full">
            <div
              className="h-px bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-surface border border-border rounded-sm p-10">
          <div className="mb-8">
            <span className="text-gold text-xs tracking-widest uppercase font-sans mb-4 block">
              Question {currentStep + 1}
            </span>
            <h2 className="font-serif text-4xl text-cream mb-3">{step.title}</h2>
            <p className="text-cream-dim text-sm leading-relaxed">{step.subtitle}</p>
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />

          {step.type === 'textarea' && (
            <textarea
              value={currentValue}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={step.placeholder}
              rows={5}
              className="w-full bg-background border border-border rounded px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/50 transition-colors placeholder:text-cream-dim/30 resize-none leading-relaxed"
            />
          )}

          {step.type === 'select' && (
            <div className="space-y-3">
              {step.options?.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleChange(option.value)}
                  className={`w-full text-left px-5 py-4 rounded border transition-all duration-200 ${
                    currentValue === option.value
                      ? 'border-gold/60 bg-gold/10 text-cream'
                      : 'border-border hover:border-gold/30 text-cream-dim hover:text-cream'
                  }`}
                >
                  <span className="text-sm">{option.label}</span>
                </button>
              ))}
            </div>
          )}

          {error && (
            <div className="mt-4 bg-red-900/20 border border-red-800/50 rounded px-4 py-3 text-red-300 text-sm">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setCurrentStep((prev) => prev - 1)}
              disabled={currentStep === 0}
              className="text-sm text-cream-dim hover:text-cream disabled:opacity-0 disabled:cursor-default transition-colors"
            >
              ← Back
            </button>

            <button
              onClick={handleNext}
              disabled={loading}
              className="bg-gold hover:bg-gold-light disabled:opacity-50 text-background font-medium px-8 py-3 rounded transition-colors text-sm"
            >
              {loading ? 'Saving...' : isLast ? 'Complete setup' : 'Continue →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
