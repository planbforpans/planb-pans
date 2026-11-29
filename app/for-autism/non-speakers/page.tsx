import type { Metadata } from 'next'
import NonSpeakersHub from './NonSpeakersHub'

const URL = 'https://planbforpans.com/for-autism/non-speakers'
const DESC =
  'Interventions for non-speaking and minimally verbal autistic children, graded by evidence: AAC and play-based therapy now, the medical checks in order (hearing, apraxia, sleep EEG, genetics), the immune branch, leucovorin, what failed in trials, and how to measure progress. Updated as new studies come out.'

export const metadata: Metadata = {
  title: 'Interventions for Non-Speakers · Plan B for Autism',
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { title: 'Interventions for Non-Speakers', description: DESC, url: URL, siteName: 'Plan B for Autism', type: 'article' },
  twitter: { card: 'summary_large_image', title: 'Interventions for Non-Speakers', description: DESC },
}

export default function Page() {
  return <NonSpeakersHub />
}
