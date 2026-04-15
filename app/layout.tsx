import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: 'Historic Mentors — Learn from History\'s Greatest Minds',
  description: 'Have live 1-on-1 coaching conversations with historically accurate AI versions of history\'s greatest thinkers, leaders, and innovators.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-cream font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
