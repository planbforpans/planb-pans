import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import CarePath from '../_components/CarePath'
import HelpLadder from '../_components/HelpLadder'
import { OrderSlip } from '../_components/SynthesisShowcase'
import { SIGNUP_FREE } from '@/lib/plan-b-order'

// Step 3 of 5: the tests your child still needs (Rachel, 2026-12-14: "getting the tests we want"). Free from Minta,
// right after labs are added: each test with its code, where to get it and why, on one printable sheet to hand the
// doctor. The test-by-test reference (what each finds, prices, where to order) stays at /tests.


export const metadata: Metadata = {
  title: 'Step 3: The tests your child still needs | Plan B for PANS',
  description:
    'Step 3 of Plan B for PANS: Minta tells you, free, which tests your child still needs: each test with its code, where to get it and why, on one printable sheet to hand your doctor.',
  alternates: { canonical: '/labs' },
}

const DIRECT: [string, string][] = [
  ['Ulta Lab Tests', 'https://www.ultalabtests.com'],
  ['Quest', 'https://www.questhealth.com'],
  ['Labcorp OnDemand', 'https://www.ondemand.labcorp.com'],
  ['Walk-In Lab', 'https://www.walkinlab.com'],
]

export default function Page() {
  return (
    <StepPage
      n={3}
      title={<>The tests your child still needs. <em>Free.</em></>}
      what="What to ask for, where to get it, and why, on one printable sheet to hand your doctor."
      how={[
        { h: 'Minta reads what you added.', p: 'Every lab in order, next to your child’s story, and sees what was never run.' },
        { h: 'You get the sheet, right away.', p: 'Each test with the code a doctor’s office needs to order it, and the reason it matters. Print it, or send it to the portal.' },
        { h: 'Ask your doctor as a team.', p: 'Gentle and curious works better than pushing: “Here’s what we’re wondering. What do you think?” If they push back, the sheet says what each test could find and what it would change.' },
        {
          h: 'Or order them yourself.',
          p: <>Much of the bloodwork can be ordered online and drawn at a Labcorp or Quest site: {DIRECT.map(([t, h], i) => <span key={h}>{i ? ', ' : ''}<a href={h} rel="noopener" target="_blank">{t}</a></span>)}. Check each lab’s rules for children. Specialty tests, like full tick-borne panels, may need a clinician; a PANS-literate telehealth visit can order them.</>,
        },
        { h: 'Add the results when they come in.', p: 'Minta reads them with everything else and updates the list.' },
      ]}
      fig={<OrderSlip compact />}
      figLabel="Sample · fictional child"
      getTitle={<>Every missing piece, <em>with a reason to ask for it.</em></>}
      afterGet={<section className="stp-detail"><div className="stp-in"><CarePath fig="Where the tests fit" /></div></section>}
      get={[
        <><b>What:</b> each test by name, with its code.</>,
        <><b>Where:</b> your doctor, or a lab you can order from yourself.</>,
        <><b>Why:</b> what it could find, what it would change, and what to say if the doctor pushes back.</>,
        <><b>One page to print</b> and hand over at the visit.</>,
      ]}
      getNote={<>What each test finds, what it costs and where to order it: <a href="/tests">The Tests &rarr;</a></>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free from Minta, any time.</b> The lab bills for the test itself. Many are covered by insurance; direct prices are listed on <a href="/tests" style={{ color: 'var(--teal)' }}>The Tests</a>.</p>}
      cta={{ label: 'Get your test list', href: `${SIGNUP_FREE}&from=tests-page`, ext: true }}
      next={<>Then bring Minta whatever is hard right now, and work through it together.</>}
    >
      <HelpLadder />
    </StepPage>
  )
}
