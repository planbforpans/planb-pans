import type { Metadata } from 'next'
import SampleSynthesis from '../../sample-synthesis/SampleSynthesis'

// Labs & synthesis: the free sample Synthesis from planbforpans.com, in the autism site's chrome.
// Canonical stays on planbforpans.com/sample-synthesis.
export const metadata: Metadata = {
  title: 'Labs & synthesis',
  description: 'Upload your child’s labs and records and get a free Synthesis: a birth-to-now timeline, lab trends, what’s missing and why, and tests to ask for. See one start to finish, shown with an invented child.',
  alternates: { canonical: 'https://planbforpans.com/sample-synthesis' },
}

export default function Page() {
  return <SampleSynthesis />
}
