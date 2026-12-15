import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { DotsFig } from '../_components/StepFigures'
import { SIGNUP_FREE } from '@/lib/plan-b-order'

// Step 2 of 5: add any labs (Rachel, 2026-12-14). A phone photo is fine; no labs yet is fine too.

export const metadata: Metadata = {
  title: 'Step 2: Add any labs | Plan B for PANS',
  description:
    'Step 2 of Plan B for PANS: add any labs your child has had. A phone photo of the paper is fine. Minta reads them in order and tells you, free, which tests your child still needs.',
  alternates: { canonical: '/add-labs' },
}

export default function Page() {
  return (
    <StepPage
      n={2}
      title={<>Add any labs. <em>A phone photo is fine.</em></>}
      what="Old or new, paper or portal. Minta reads every result in order, so she can see what changed."
      how={[
        { h: 'Snap a photo or upload the file.', p: 'A photo of the paper, a portal screenshot, a PDF. Nothing needs organizing.' },
        { h: 'Minta reads them in order.', p: 'Every result on one timeline, against each lab’s own range, so the trends one visit can’t see come forward.' },
        { h: 'She tells you what’s missing.', p: 'Right away, free: the tests your child still needs. That’s step 3.' },
      ]}
      howNote={<><b>No labs yet? Start anyway.</b> Tell Minta what’s been happening, and she’ll tell you which tests to ask for first.</>}
      fig={<DotsFig />}
      figLabel="Connecting the dots"
      get={[
        <><b>Every result in one place</b>, birth to now, next to your child’s nights.</>,
        <><b>What’s out of range, and what’s getting better.</b></>,
        <><b>What was never run</b>, so step 3 can fill the gaps.</>,
      ]}
      getNote={<>Education, not medical advice. Minta isn’t a doctor; take what she finds to yours.</>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free.</b> Adding labs and having Minta read them costs nothing.</p>}
      cta={{ label: 'Add your labs', href: `${SIGNUP_FREE}&from=add-labs-page`, ext: true }}
      next={<>Minta tells you which tests your child still needs: what, where and why, on one printable sheet.</>}
    />
  )
}
