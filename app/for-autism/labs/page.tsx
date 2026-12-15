import type { Metadata } from 'next'
import SampleSynthesis from '../../sample-synthesis/SampleSynthesis'

// Labs & synthesis: the free sample Synthesis from planbforpans.com, in the autism site's chrome.
// Canonical stays on planbforpans.com/sample-synthesis.
export const metadata: Metadata = {
  title: 'Labs & synthesis',
  description: 'Add your child’s labs and get the tests still needed, free, from Minta. Want it all written up? A Synthesis ($20, reviewed by Rachel) adds a birth-to-now timeline, lab trends, and what’s missing and why. See one start to finish, shown with an invented child.',
  alternates: { canonical: 'https://planbforpans.com/sample-synthesis' },
}

export default function Page() {
  return <SampleSynthesis />
}
