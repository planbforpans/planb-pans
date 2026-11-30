import type { Metadata } from 'next'
import CaseReview from '../../case-review/page'

// Same Case Review page as planbforpans.com/case-review, in the autism site's chrome. Canonical stays on planbforpans.com.
export const metadata: Metadata = {
  title: 'The Case Review',
  description: 'What a Case Review is: Rachel reads your child’s whole record — birth to now, every lab, every protocol — and builds a decision tree, a written plan, and a letter your doctor can act on.',
  alternates: { canonical: 'https://planbforpans.com/case-review' },
}

export default function Page() {
  return <CaseReview />
}
