import type { Metadata } from 'next'
import Together from './Together'
import './together.css'

// "What we're learning, together" (Rachel, 2026-11-30: "We need a map of all the
// trackers and the early answers coming out of it. We have to share some wins.")
// Families who track are Pathfinders. Numbers come from the app's public
// /api/public/learning (aggregate only, 5+ families behind every number, cached
// 1 hour); the page renders a dated snapshot first and falls back to it when
// the app is unreachable. Members see much more in the app (/community/learning).

const DESCRIPTION =
  'Every family who tracks is a Pathfinder. Here is where Pathfinders are, what their nights and labs are showing so far, and the early patterns, honestly labeled. Combined numbers only.'

export const metadata: Metadata = {
  title: 'What we’re learning, together — Plan B for PANS',
  description: DESCRIPTION,
  alternates: { canonical: '/together' },
  openGraph: {
    title: 'What we’re learning, together — Plan B for PANS',
    description: DESCRIPTION,
    url: 'https://planbforpans.com/together',
    type: 'website',
    images: ['/opengraph-image'],
  },
}

export default function TogetherPage() {
  return <Together />
}
