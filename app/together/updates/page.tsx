import type { Metadata } from 'next'
import Updates from './Updates'
import '../together.css'
import './updates.css'

// Weekly updates (Rachel, 2026-11-30: "a page showing weekly updates"). One card
// per week, newest first, written every Monday from the app's combined numbers
// (/api/public/learning/weekly, 5+ families behind every number), with an
// optional note from Rachel. Renders a dated snapshot first and falls back to it.

const DESCRIPTION = 'Every week, what changed: new Pathfinders, nights logged, early patterns that reached 5 families, and what we are watching next. Combined numbers only.'

export const metadata: Metadata = {
  title: 'Weekly updates — What we’re learning, together — Plan B for PANS',
  description: DESCRIPTION,
  alternates: { canonical: '/together/updates' },
  openGraph: { title: 'Weekly updates — Plan B for PANS', description: DESCRIPTION, url: 'https://planbforpans.com/together/updates', type: 'website', images: ['/opengraph-image'] },
}

export default function UpdatesPage() {
  return <Updates />
}
