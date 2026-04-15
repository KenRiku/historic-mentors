export { auth as default } from '@/lib/auth'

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
