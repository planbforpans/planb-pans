import type { Metadata } from 'next'
import SampleSynthesis from './SampleSynthesis'

export const metadata: Metadata = {
  title: 'Sample Synthesis | Plan B for PANS',
  description:
    'Sample Synthesis | Plan B for PANS. A written Synthesis is $20, reviewed by Rachel; the tests your child still needs are free from Minta. See one start to finish: a birth-to-now timeline, a flare chart from nightly tracking, lab trends, what’s missing and why, tests to ask for with codes, and next steps. Shown with an invented child.',
  alternates: { canonical: '/sample-synthesis' },
}

export default function Page() {
  return <SampleSynthesis />
}
