import NextAuth from 'next-auth'
import { authConfig } from '@/lib/auth.config'

export default NextAuth(authConfig).auth

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/mentors/:path*',
    '/session/:path*',
    '/sessions/:path*',
    '/commitments/:path*',
    '/onboarding/:path*',
  ],
}
