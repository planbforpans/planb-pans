import type { Metadata } from 'next'
import SampleSynthesis from './SampleSynthesis'

export const metadata: Metadata = {
  title: 'A Sample Synthesis — Plan B for PANS',
  description:
    'What a Plan B synthesis looks like, start to finish: a birth-to-now timeline, a flare chart from nightly tracking, lab trends, what’s missing and why, tests to ask for with codes, and next steps. Shown with an invented child.',
  alternates: { canonical: '/sample-synthesis' },
}

export default function Page() {
  return <SampleSynthesis />
}
