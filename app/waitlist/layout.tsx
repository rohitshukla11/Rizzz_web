import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Join the Waitlist — Rizzz.fun',
  description: 'Get early access to Rizzz.fun. Predict viral reels, win crypto. First 500 members unlock 5× multiplier boost.',
  openGraph: {
    title: 'Join the Waitlist — Rizzz.fun',
    description: 'Get early access to Rizzz.fun. Predict viral reels, win crypto. First 500 members unlock 5× multiplier boost.',
  },
}

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
