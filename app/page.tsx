import { redirect } from 'next/navigation'

export default function HomePage() {
  redirect('/index.html')
}

export const metadata = {
  title: 'Rizzz.fun — Predict Viral Reels, Win Crypto',
  description: 'The world\'s first gasless prediction market for short-form video. Stake on what goes viral. Early callers win up to 5×.',
}
