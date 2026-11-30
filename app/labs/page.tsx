import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { TubesFig } from '../_components/StepFigures'
import CarePath from '../_components/CarePath'
import HelpLadder from '../_components/HelpLadder'
import { LAB_REVIEW_BOOK } from '@/lib/plan-b-order'

// Step 3 of 4: additional labs (Rachel, 2026-11-30). Opens with her line: "Your Synthesis already lists every test
// and its codes. Here's how to get them done." The test-by-test reference (what each finds, prices, where to order)
// stays at /tests.

const APP = 'https://app.planbforpans.com'

export const metadata: Metadata = {
  title: 'Step 3: Additional labs | Plan B for PANS',
  description:
    'Step 3 of Plan B for PANS: order the tests your Synthesis flagged. Bring the codes and the reasons to your doctor, or order many tests yourself, then upload the results to the app.',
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
      title={<>Additional labs. <em>Fill the gaps.</em></>}
      what="Get every test from your Synthesis done and uploaded, so we see the full picture of what’s going on."
      how={[
        { h: 'Bring the list to your doctor.', p: 'Each test comes with its CPT and ICD-10 codes and the reason it matters. Ask as a team: “Here’s what we’re wondering. What do you think?”' },
        { h: 'If they push back, use the why.', p: 'Your Synthesis says what each test could find and what it would change. Gentle and curious works better than pushing.' },
        {
          h: 'Or order them yourself.',
          p: <>Much of the bloodwork can be ordered online and drawn at a Labcorp or Quest site: {DIRECT.map(([t, h], i) => <span key={h}>{i ? ', ' : ''}<a href={h} rel="noopener" target="_blank">{t}</a></span>)}. Check each lab’s rules for children. Specialty tests, like full tick-borne panels, may need a clinician; a PANS-literate telehealth visit can order them.</>,
        },
        { h: 'Upload the results.', p: <>You&rsquo;ll get a fresh, dated Synthesis. Got your results? Read them with Minta, free &mdash; or <a href={LAB_REVIEW_BOOK} rel="noopener">book a Lab Review</a> and read them with Rachel ($250).</> },
      ]}
      fig={<TubesFig />}
      figLabel="What’s still missing"
      getTitle={<>Every missing piece, <em>filled in.</em></>}
      afterGet={<section className="stp-detail"><div className="stp-in"><CarePath fig="Where the labs fit" /></div></section>}
      get={[
        <><b>The missing pieces, filled in</b>: infection, immune, inflammation and nutrient markers first.</>,
        <><b>Codes a doctor’s office can use</b>, so the order is quick to place.</>,
        <><b>The words for pushback</b>, ready in your Synthesis.</>,
        <><b>Every result in one place</b>, next to your child’s nights.</>,
      ]}
      getNote={<>What each test finds, what it costs and where to order it: <a href="/tests">The Tests &rarr;</a></>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Plan B’s help is free.</b> The lab bills for the test itself. Many are covered by insurance; direct prices are listed on <a href="/tests" style={{ color: 'var(--teal)' }}>The Tests</a>.</p>}
      cta={{ label: 'Upload your results', href: `${APP}/labs`, ext: true }}
      next={<>Upload the results as they come in, then keep troubleshooting with Minta and keep tracking until you’re out.</>}
    >
      <HelpLadder />
    </StepPage>
  )
}
