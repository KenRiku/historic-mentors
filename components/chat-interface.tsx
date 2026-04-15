'use client'

import { useChat } from 'ai/react'
import { useEffect, useRef } from 'react'
import Link from 'next/link'

interface Mentor {
  id: string
  slug: string
  name: string
  title: string
  accentColor: string
  expertiseTags: string[]
  shortBio: string
}

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface Props {
  sessionId: string
  mentor: Mentor
  initialMessages: Message[]
  userName: string
}

export function ChatInterface({ sessionId, mentor, initialMessages, userName }: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: { sessionId },
    initialMessages,
  })

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const initials = mentor.name.split(' ').map((n) => n[0]).join('')

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 flex-shrink-0 border-r border-border bg-surface flex flex-col">
        {/* Logo/Back */}
        <div className="p-6 border-b border-border">
          <Link href="/mentors" className="flex items-center gap-2 text-cream-dim hover:text-cream transition-colors text-sm mb-0">
            ← Back to mentors
          </Link>
        </div>

        {/* Mentor info */}
        <div className="p-6 flex-1">
          <div className="mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4 text-xl font-serif font-semibold"
              style={{
                background: `${mentor.accentColor}20`,
                border: `2px solid ${mentor.accentColor}40`,
                color: mentor.accentColor,
              }}
            >
              {initials}
            </div>
            <h2 className="font-serif text-xl text-cream mb-1">{mentor.name}</h2>
            <p className="text-cream-dim text-xs">{mentor.title}</p>
          </div>

          <div
            className="w-full h-px mb-6"
            style={{ background: `linear-gradient(90deg, ${mentor.accentColor}40, transparent)` }}
          />

          <div className="space-y-2">
            {mentor.expertiseTags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs px-2.5 py-1 rounded-full border mr-2 mb-2"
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

          <div className="mt-6">
            <p className="text-cream-dim text-xs leading-relaxed">{mentor.shortBio}</p>
          </div>
        </div>

        {/* Bottom nav */}
        <div className="p-6 border-t border-border space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-cream-dim text-xs hover:text-cream transition-colors"
          >
            <span>Dashboard</span>
          </Link>
          <Link
            href="/commitments"
            className="flex items-center gap-2 text-cream-dim text-xs hover:text-cream transition-colors"
          >
            <span>My Commitments</span>
          </Link>
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="border-b border-border bg-surface px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-serif"
              style={{
                background: `${mentor.accentColor}20`,
                border: `1px solid ${mentor.accentColor}40`,
                color: mentor.accentColor,
              }}
            >
              {initials}
            </div>
            <div>
              <p className="text-cream text-sm font-medium">Session with {mentor.name}</p>
              <div className="flex items-center gap-1.5">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: mentor.accentColor }}
                />
                <span className="text-cream-dim text-xs">Live session</span>
              </div>
            </div>
          </div>

          <Link
            href={`/mentors/${mentor.slug}`}
            className="text-cream-dim text-xs hover:text-cream transition-colors border border-border px-3 py-1.5 rounded hover:border-gold/30"
          >
            Mentor profile
          </Link>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-8 py-8 space-y-6">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mb-6 text-2xl font-serif font-semibold"
                style={{
                  background: `${mentor.accentColor}15`,
                  border: `2px solid ${mentor.accentColor}30`,
                  color: mentor.accentColor,
                }}
              >
                {initials}
              </div>
              <h2 className="font-serif text-3xl text-cream mb-3">
                {mentor.name} is ready
              </h2>
              <p className="text-cream-dim text-sm max-w-md leading-relaxed mb-2">
                You're about to have a one-on-one conversation with an AI interpretation of {mentor.name}.
              </p>
              <p className="text-cream-dim/60 text-xs max-w-md">
                Ask anything — seek guidance, challenge ideas, or explore their philosophy. The conversation is private and yours.
              </p>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex gap-4 animate-fade-up ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-serif mt-1"
                  style={{
                    background: `${mentor.accentColor}20`,
                    border: `1px solid ${mentor.accentColor}40`,
                    color: mentor.accentColor,
                  }}
                >
                  {initials}
                </div>
              )}

              <div
                className={`max-w-2xl rounded-sm px-6 py-4 ${
                  message.role === 'user'
                    ? 'bg-surface-2 border border-border text-cream ml-12'
                    : 'bg-surface border text-cream'
                }`}
                style={
                  message.role === 'assistant'
                    ? { borderColor: `${mentor.accentColor}25` }
                    : undefined
                }
              >
                {message.role === 'assistant' && (
                  <p className="text-xs mb-3 font-medium" style={{ color: mentor.accentColor }}>
                    {mentor.name}
                  </p>
                )}
                {message.role === 'user' && (
                  <p className="text-cream-dim text-xs mb-3">You</p>
                )}
                <div className="prose-mentor text-sm leading-relaxed whitespace-pre-wrap text-cream">
                  {message.content}
                </div>
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-surface-2 border border-border flex items-center justify-center flex-shrink-0 mt-1 text-xs text-cream-dim">
                  Y
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex gap-4 justify-start animate-fade-up">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-serif"
                style={{
                  background: `${mentor.accentColor}20`,
                  border: `1px solid ${mentor.accentColor}40`,
                  color: mentor.accentColor,
                }}
              >
                {initials}
              </div>
              <div
                className="bg-surface border rounded-sm px-6 py-4"
                style={{ borderColor: `${mentor.accentColor}25` }}
              >
                <p className="text-xs mb-3 font-medium" style={{ color: mentor.accentColor }}>
                  {mentor.name}
                </p>
                <div className="flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: mentor.accentColor, animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: mentor.accentColor, animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: mentor.accentColor, animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="border-t border-border bg-surface px-8 py-6">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <textarea
              value={input}
              onChange={handleInputChange}
              placeholder={`Ask ${mentor.name} anything...`}
              rows={3}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  if (input.trim() && !isLoading) {
                    handleSubmit(e as any)
                  }
                }
              }}
              className="flex-1 bg-background border border-border rounded px-4 py-3 text-cream text-sm focus:outline-none focus:border-gold/40 transition-colors placeholder:text-cream-dim/40 resize-none leading-relaxed"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex-shrink-0 w-12 h-12 self-end rounded flex items-center justify-center transition-all duration-200 disabled:opacity-40"
              style={{
                background: isLoading || !input.trim() ? '#2A2820' : mentor.accentColor,
                color: '#0A0A0B',
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
          <p className="text-cream-dim/40 text-xs mt-3">
            Press Enter to send · Shift+Enter for new line · This is an AI simulation of {mentor.name}
          </p>
        </div>
      </div>
    </div>
  )
}
