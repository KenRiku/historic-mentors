# CLAUDE.md — Historic Mentors

## Project Overview

Historic Mentors is a full-stack AI mentorship platform built with Next.js 14 App Router. Users have live streaming conversations with AI versions of historical figures.

## Key Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run db:push      # Push Prisma schema to database
npm run db:seed      # Seed mentor data
npm run db:studio    # Open Prisma Studio
```

## Architecture

### Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS (dark luxury aesthetic — Cormorant Garamond + DM Sans)
- Prisma 6 + Neon PostgreSQL (using `@prisma/adapter-neon`)
- NextAuth v5 beta (JWT sessions, Credentials provider)
- Anthropic Claude via `@ai-sdk/anthropic` + Vercel AI SDK `streamText`

### Auth Flow
- `lib/auth.ts` exports `{ handlers, auth, signIn, signOut }` from NextAuth
- JWT strategy with user.id in token
- After signup: programmatic `signIn()` → redirect to `/onboarding`
- After login: redirect to `/dashboard`
- Middleware in `middleware.ts` protects all app routes

### Database
- `prisma.config.ts` provides DATABASE_URL (not in schema.prisma datasource)
- `lib/prisma.ts` creates PrismaClient with PrismaNeon adapter
- Global singleton pattern for dev hot-reload safety

### AI Chat
- API route: `app/api/chat/route.ts`
- Uses `streamText` from `ai` with `createAnthropic` provider
- Model: `claude-3-5-sonnet-20241022`
- System prompt = mentor.systemPrompt + user profile context
- After stream completes: saves messages to DB, extracts commitments via regex
- Client: `useChat` from `ai/react` in `components/chat-interface.tsx`

### Commitment Extraction
Regex-based pattern matching on assistant responses for phrases like:
- "I challenge you to..."
- "your homework is..."
- "action item:"
- "commit to..."
- "try this:"
- "before our next session..."

### File Structure
```
app/
  page.tsx                     # Landing page
  layout.tsx                   # Root layout with SessionProvider
  (auth)/login/page.tsx        # Login
  (auth)/signup/page.tsx       # Signup
  onboarding/page.tsx          # 4-step onboarding
  dashboard/page.tsx           # User dashboard
  mentors/page.tsx             # Mentor grid
  mentors/[slug]/page.tsx      # Mentor detail + session history
  session/[id]/page.tsx        # Chat session (server shell)
  sessions/page.tsx            # Session history
  commitments/page.tsx         # Commitment tracker
  api/auth/[...nextauth]/      # NextAuth handler
  api/auth/register/           # User registration
  api/chat/                    # Streaming chat
  api/sessions/                # Create session
  api/onboarding/              # Save profile
  api/commitments/             # Update commitment status

components/
  providers.tsx                # SessionProvider wrapper
  nav.tsx                      # Navigation bar
  chat-interface.tsx           # Client-side chat UI
  new-session-button.tsx       # Creates session then navigates
  commitment-toggle.tsx        # Toggle completion status

lib/
  prisma.ts                    # Prisma client with Neon adapter
  auth.ts                      # NextAuth config

prisma/
  schema.prisma                # Database schema
  seed.ts                      # Mentor seed data
```

## Design System

- Background: `#0A0A0B` (near-black)
- Surface: `#111113`
- Gold: `#C9A84C` (primary accent)
- Cream: `#F5ECD7` (primary text)
- Cream-dim: `#C8BAA0` (secondary text)
- Border: `#2A2820`
- Font headings: Cormorant Garamond (Google Fonts)
- Font body: DM Sans (Google Fonts)

Each mentor has their own accent color used consistently across their cards, session UI, and commitment badges.

## Important Notes

- `next.config.ts` has `typescript: { ignoreBuildErrors: true }` — build will succeed despite type issues
- Prisma 6 with `driverAdapters` preview feature enabled in schema
- Schema datasource has no `url` field — URL comes from `prisma.config.ts`
- NextAuth secret read from `process.env.AUTH_SECRET`
