import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { MintaChatFig } from '../_components/StepFigures'
import { MintaStory } from '../_components/MintaStory'
import { MINTA_DEF, MintaExamples } from '../_components/MintaExamples'
import { RACHEL_EMAIL, STUCK_CTA, STUCK_LINE } from '@/lib/plan-b-order'

// Step 4 of 4: keep troubleshooting with Minta and keep tracking until you're out (Rachel, 2026-11-30).
// Pricing truth: free to start, then you pay only for your own usage (the AI's cost + 25%).

const APP = 'https://app.planbforpans.com'

export const metadata: Metadata = {
  title: 'Step 4: Minta | Plan B for PANS',
  description:
    'Minta is a PANS expert in your pocket: she knows your child’s whole file, and she’s awake at 2 a.m. Step 4 of Plan B for PANS: keep troubleshooting with Minta, the PANS-trained AI guide built into the tracker, and keep tracking until you’re out. Free to try; then you pay only for your own usage.',
  alternates: { canonical: '/minta' },
}

const ASK = [
  'Three bad nights in a row. What changed?',
  'What does a high ASO titer mean?',
  'Is this a flare, or a reaction to the new supplement?',
  'What should I ask the doctor tomorrow?',
]

export default function Page() {
  return (
    <StepPage
      n={4}
      title={<>Ask Minta. <em>Keep tracking until you’re out.</em></>}
      what={MINTA_DEF}
      intro={<p>She&rsquo;s Plan B&rsquo;s PANS-trained AI guide, built into the tracker. Ask her anything, any time, with your child&rsquo;s labs and nights in front of her.</p>}
      afterHero={<><MintaExamples /><MintaStory /></>}
      how={[
        {
          h: 'Ask in your own words.',
          p: <>A symptom, a bad night, a new lab, a treatment you’re weighing.<span className="mask">{ASK.map((q) => <a key={q} href={`${APP}/try?q=${encodeURIComponent(q)}`} rel="noopener">{q}</a>)}</span></>,
        },
        { h: 'She reads your child’s file.', p: 'Every lab, every record and every night you’ve tracked, so her answer is about your child.' },
        { h: 'Troubleshoot, every day.', p: 'What changed before the flare, what to ask the doctor, a records request written for you.' },
        { h: 'Keep tracking. Add new labs.', p: 'Each night and each new result gives Minta more to work with, until there’s nothing left to track.' },
      ]}
      fig={<MintaChatFig />}
      figLabel="An example, made-up child"
      get={[
        <><b>Her best guess at the biggest triggers.</b> From your child’s behaviors alone, Minta tells you what she thinks the biggest triggers are, like strep, mycoplasma, mold or blood-sugar swings, and which tests would confirm it. No labs needed to start. It’s her read, not a diagnosis: talk with your doctor.</>,
        <><b>Answers in plain English</b>, day or night.</>,
        <><b>Patterns pointed out</b> from your own child’s nights and labs.</>,
        <><b>Ready for the doctor</b>: the questions to ask and a note to bring.</>,
        <><b>Answers in the community, too</b>, so other parents can learn from the same question.</>,
      ]}
      getNote={<><b style={{ color: 'var(--ink)' }}>What Minta won’t do:</b> she isn’t a doctor. She doesn’t diagnose or prescribe, and she won’t tell you to start or stop a treatment. Talk with your child’s doctor about anything she raises.</>}
      cost={<><p><b style={{ color: 'var(--ink)' }}>Free to start, no sign-up.</b></p><p>After that you pay only for your own usage: what the AI costs, plus 25% to keep Minta running. Nothing more.</p></>}
      cta={{ label: 'Ask Minta now', href: `${APP}/try`, ext: true }}
      next={<>{STUCK_LINE} <a href={RACHEL_EMAIL}>{STUCK_CTA}</a>.</>}
    />
  )
}
