import type { Metadata } from 'next'
import { languageAlternates } from '@/lib/locales'
import GetTheApp from '../_components/GetTheApp'

// planbforpans.com/get-app (Rachel, 2026-11-28): the store listings replace the
// "add to home screen" steps. /get-app?go=1 is the smart link the QR carries
// (next.config.js): iPhone -> App Store, Android -> Google Play once it is
// public, everyone else -> this page.
const TITLE = 'Get the Plan B app · Plan B for PANS'
const DESC = 'Plan B for PANS on the App Store. What tracking unlocks for families like yours, Minta’s daily check-in, and why every night helps.'
export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: 'https://planbforpans.com/get-app', languages: languageAlternates('/get-app') },
  openGraph: { title: 'Get the Plan B app', description: DESC, url: 'https://planbforpans.com/get-app', siteName: 'Plan B for PANS', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Get the Plan B app', description: DESC },
}

export default function GetAppPage() {
  return <GetTheApp />
}
