import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import SynthesisShowcase from '../_components/SynthesisShowcase'
import SynthesisVideo from '../_components/SynthesisVideo'
import { DotsFig } from '../_components/StepFigures'
import SynthesisPlusCaseReview from '../_components/SynthesisPlusCaseReview'
import { SIGNUP_FREE, SYNTHESIS_PRICE } from '@/lib/plan-b-order'

// The Synthesis, a quiet $20 add-on (Rachel, 2026-12-14). Never a step and never a hard sell: the tests your child
// still needs come free from Minta, any time; the Synthesis is the written, reviewed whole picture. Rachel reviews
// every one before the family sees it, and the $20 covers what it costs to run. The Wren sample, the narrated video
// and the timeline stay (Rachel: "they're good").

export const metadata: Metadata = {
  title: 'The Synthesis: your child’s whole picture, in writing | Plan B for PANS',
  description:
    'A written Synthesis of your child’s story, labs and nights: one timeline, what we think is driving it, what’s getting better, and every test still missing, with codes. $20, and Rachel reviews every one before you see it. The test list itself is free from Minta, any time.',
  alternates: { canonical: '/synthesis' },
}

export default function Page() {
  return (
    <StepPage
      title={<>The Synthesis. <em>The whole picture, in writing.</em></>}
      what={<>Want it all written up? A Synthesis is {SYNTHESIS_PRICE}, and Rachel reviews every one before you see it.</>}
      intro={<p>You don&rsquo;t need it to get the tests. Minta gives you the tests your child still needs, free, any time. The Synthesis is for when you want everything in one written, reviewed read, to keep or to bring to a new doctor.</p>}
      afterHero={<section className="stp-detail"><div className="stp-in" style={{ maxWidth: 860 }}><SynthesisVideo /></div></section>}
      how={[
        { h: 'Talk with Minta and add your labs.', p: 'Photos of paper, portal screenshots, PDFs. Everything you’ve already told her counts.' },
        { h: 'Ask for your Synthesis when you’re ready.', p: `It’s ${SYNTHESIS_PRICE}. Nothing to fill out; Minta already knows the story.` },
        { h: 'Minta writes it; Rachel reviews it.', p: 'Every result in order, next to your nights. Rachel reads every one before it comes to you.' },
        { h: 'Yours to keep.', p: 'One written read of the whole picture, dated, ready to print or share with your child’s doctors.' },
      ]}
      fig={<DotsFig />}
      figLabel="Connecting the dots"
      getTitle={<>Everything in one place, <em>written and reviewed.</em></>}
      get={[
        <><b>Your child’s story on one line</b>, birth to now.</>,
        <><b>What we think is driving it</b>, in plain words, and what would change our mind.</>,
        <><b>Every lab, in order</b>: what’s out of range, and what’s getting better.</>,
        <><b>What the flares follow</b>, from your tracked nights.</>,
        <><b>Every test still missing</b>, with CPT and ICD-10 codes and why each one matters. (The test list alone is free from Minta, any time.)</>,
      ]}
      getNote={<>Education, not medical advice. <a href="/sample-synthesis">See a full sample Synthesis &rarr;</a></>}
      afterGet={<><SynthesisShowcase /><SynthesisPlusCaseReview here="synthesis" /></>}
      cost={<><p className="big">{SYNTHESIS_PRICE} <small>reviewed by Rachel</small></p><p>It covers what a Synthesis costs to run. Rachel reviews every one before you see it.</p><p>The tests sheet and the tracker stay free, and Minta is free to start.</p></>}
      cta={{ label: 'Sign up free to start', href: `${SIGNUP_FREE}&from=synthesis-page`, ext: true }}
      next={<>Want Rachel on the case? <a href="/case-review">A Case Review is $600.</a></>}
    />
  )
}
