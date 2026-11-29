import type { Metadata } from 'next'
import SampleSynthesis from './SampleSynthesis'

export const metadata: Metadata = {
  title: 'Free Sample Synthesis | Plan B for PANS',
  description:
    'Free Sample Synthesis | Plan B for PANS. Every family who completes an intake receives a synthesis like this, free. See one start to finish: a birth-to-now timeline, a flare chart from nightly tracking, lab trends, what’s missing and why, tests to ask for with codes, and next steps. Shown with an invented child.',
  alternates: { canonical: '/sample-synthesis' },
}

export default function Page() {
  return <SampleSynthesis />
}
