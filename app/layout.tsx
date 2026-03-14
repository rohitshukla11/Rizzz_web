import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rizzz.fun — Predict Viral Reels, Win Crypto',
  description: 'Join the waitlist for early access to Rizzz.fun. Predict viral reels before anyone else and earn up to 5× on your stakes.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
