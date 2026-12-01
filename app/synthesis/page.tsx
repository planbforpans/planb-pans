import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import SynthesisShowcase from '../_components/SynthesisShowcase'
import { DotsFig } from '../_components/StepFigures'
import HelpLadder from '../_components/HelpLadder'
import SynthesisPlusCaseReview from '../_components/SynthesisPlusCaseReview'

// Step 2 of 4: the free Synthesis (Rachel, 2026-11-30). Key lines are hers: "Every test your child needs, and how
// to order it, is in your Synthesis," and "No labs yet? Start anyway." The full worked example stays at
// /sample-synthesis; this page explains the step, then shows the four showpieces from it (timeline, lab trends,
// what's missing, the order slip with codes) right after "What you get".

const SIGNUP = 'https://app.planbforpans.com/signup'

export const metadata: Metadata = {
  title: 'Step 2: Your free Synthesis | Plan B for PANS',
  description:
    'Step 2 of Plan B for PANS: upload your child’s labs and records, and Minta reads them all together with your tracked nights. Every test your child needs, and how to order it, is in your Synthesis. Free.',
  alternates: { canonical: '/synthesis' },
}

export default function Page() {
  return (
    <StepPage
      n={2}
      title={<>Your free Synthesis. <em>The whole picture.</em></>}
      what="One written read of every lab, every record and every night you’ve tracked, side by side."
      how={[
        { h: 'Tell us your child’s story.', p: 'A short intake. Talk it through out loud with Minta, or chat by typing. Whatever’s easiest.' },
        { h: 'Upload any labs you have.', p: 'Photos of paper, portal screenshots, PDFs. None yet is OK.' },
        { h: 'We read everything together.', p: 'Every result in order, next to your nights from the tracker, so the patterns one visit can’t see come forward.' },
        { h: 'Your Synthesis.', p: 'What’s off, what’s changing, what’s missing, and every test to ask for, with its codes.' },
      ]}
      howNote={<><b>No labs yet? Start anyway.</b> Even if all you have is behaviors, we’ll get you started: your Synthesis tells you which tests to ask for first.</>}
      fig={<DotsFig />}
      figLabel="Connecting the dots"
      getTitle={<>Your Synthesis lists every test your child still needs, <em>with the codes and why each one matters.</em></>}
      get={[
        <><b>Your child’s story on one line</b>, birth to now.</>,
        <><b>What the flares follow</b>, from your tracked nights.</>,
        <><b>Every lab, in order</b>: what’s out of range, and what’s getting better.</>,
        <><b>The list of tests</b>, ready when your Synthesis is: CPT and ICD-10 codes, why each one matters, and what to say if the doctor pushes back.</>,
      ]}
      getNote={<>Education, not medical advice. <a href="/sample-synthesis">See a full sample Synthesis &rarr;</a></>}
      afterGet={<><SynthesisShowcase /><SynthesisPlusCaseReview here="synthesis" /></>}
      cost={<><p><b style={{ color: 'var(--ink)' }}>Free.</b> Every family who completes the intake gets one.</p><p><b style={{ color: 'var(--ink)' }}>Start tracking tonight &mdash; even before your Synthesis.</b> Every night you log makes it sharper, and keeps working after. <a href={`${SIGNUP}?from=synthesis-page`} style={{ color: 'var(--sand-dark)', textDecoration: 'underline', textUnderlineOffset: 3 }}>Or start your free Synthesis intake.</a></p></>}
      cta={{ label: 'Start tracking tonight \u2192', href: `${SIGNUP}?from=synthesis-page&next=${encodeURIComponent('/tracker')}`, ext: true }}
      next={<>Your Synthesis names the tests that are still missing. Step 3 is getting them done.</>}
    >
      <HelpLadder note={<>Want the most accurate read? Right now that&rsquo;s Rachel, not AI.</>} />
    </StepPage>
  )
}
