import type { Metadata } from 'next'
import NonSpeakersHub from './NonSpeakersHub'
import { AUTISM_OG_IMAGE } from '@/lib/autism-site'

// Autism-only page: canonical on planbforautism.com (planbforpans.com/for-autism/non-speakers serves the same page).
const URL = 'https://planbforautism.com/non-speakers'
const DESC =
  'Interventions for non-speaking and minimally verbal autistic children, graded by evidence: AAC and play-based therapy now, the medical checks in order (hearing, apraxia, sleep EEG, genetics), the immune branch, leucovorin, what failed in trials, and how to measure progress. Updated as new studies come out.'

export const metadata: Metadata = {
  title: 'Interventions for Non-Speakers',
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: 'Interventions for Non-Speakers', description: DESC, url: URL, siteName: 'Plan B for Autism', type: 'article', images: [AUTISM_OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: 'Interventions for Non-Speakers', description: DESC },
}

export default function Page() {
  return <NonSpeakersHub />
}
