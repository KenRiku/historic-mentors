# Historic Mentors

An AI mentorship platform where users have live 1-on-1 coaching conversations with historically accurate AI versions of history's greatest minds.

## Stack

- **Framework**: Next.js 14 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL via Neon
- **ORM**: Prisma 6 with Neon adapter
- **Auth**: NextAuth v5 (beta)
- **AI**: Anthropic Claude via Vercel AI SDK

## Mentors

- **Steve Jobs** — Co-founder of Apple. Product design, entrepreneurship, innovation.
- **Warren Buffett** — Legendary investor. Long-term thinking, business wisdom.
- **Marcus Aurelius** — Roman Emperor & Stoic philosopher. Resilience, leadership, philosophy.
- **Marie Curie** — Pioneer in radioactivity. Science, perseverance, breaking barriers.
- **Richard Feynman** — Nobel Prize physicist. Physics, teaching, problem-solving.

## Setup

1. Clone the repository
2. Copy `.env.example` to `.env.local` and fill in your values
3. Install dependencies:
   ```bash
   npm install
   ```
4. Push the database schema:
   ```bash
   npm run db:push
   ```
5. Seed the mentors:
   ```bash
   npm run db:seed
   ```
6. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth secret (generate with `openssl rand -base64 32`) |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `NEXTAUTH_URL` | App URL (e.g., `http://localhost:3000`) |

## Features

- Email/password authentication
- 4-step onboarding to personalize mentorship
- Real-time streaming conversations with AI mentors
- Automatic commitment extraction from sessions
- Session history and tracking
- Commitment management dashboard

## License

MIT © Riku Kenju
