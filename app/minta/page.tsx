import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { MintaChatFig } from '../_components/StepFigures'
import { MintaStory } from '../_components/MintaStory'
import { MINTA_DEF, MintaExamples } from '../_components/MintaExamples'
import { SIGNUP_FREE } from '@/lib/plan-b-order'

// Step 4 of 5: troubleshoot with Minta (Rachel, 2026-12-14: "troubleshooting with her"). A parent brings tonight's
// problem and works through it with her, back and forth, any hour; she remembers everything and gets sharper each
// time. Her working hypothesis updates as labs and nights come in. Free. A PANS medical detective, never a doctor.

const APP = 'https://app.planbforpans.com'

export const metadata: Metadata = {
  title: 'Step 4: Troubleshoot with Minta | Plan B for PANS',
  description:
    'Minta is Plan B’s AI, a PANS medical detective built on everything we’ve learned about PANS, PANDAS and autism. Bring her what’s hard right now and work through it together, any hour. She remembers everything about your child. Free to start.',
  alternates: { canonical: '/minta' },
}

const ASK = [
  'Three bad nights in a row. What changed?',
  'A new tic started this week. What should I watch?',
  'What does a high ASO titer mean?',
  'Is this a flare, or a reaction to the new supplement?',
  'What should I ask the doctor tomorrow?',
]

export default function Page() {
  return (
    <StepPage
      n={4}
      title={<>Tell Minta what&rsquo;s hard right now. <em>Work through it together.</em></>}
      what={MINTA_DEF}
      intro={<p>A meltdown, a new tic, a child who won&rsquo;t eat, a flare after strep, what to ask the doctor tomorrow. Bring it to her, any hour, and troubleshoot it together, back and forth. She remembers everything about your child, and gets sharper every time you talk.</p>}
      afterHero={<><MintaExamples /><MintaStory /></>}
      how={[
        {
          h: 'Tell her what’s happening, in your own words.',
          p: <>Tonight&rsquo;s problem, a new lab, a treatment you&rsquo;re weighing.<span className="mask">{ASK.map((q) => <a key={q} href={`${APP}/try?q=${encodeURIComponent(q)}`} rel="noopener">{q}</a>)}</span></>,
        },
        { h: 'She reads your child’s whole file.', p: 'Every lab, every note and every night you’ve told her, so her answer is about your child.' },
        { h: 'Work it through, back and forth.', p: 'She asks what came before it, what changed at home, who’s been sick. You figure out the next step together.' },
        { h: 'She learns as you talk.', p: 'Every conversation, new lab and night goes into what she knows, so the next answer is sharper.' },
      ]}
      fig={<MintaChatFig />}
      figLabel="An example, made-up child"
      get={[
        <><b>Someone to think it through with</b>, any hour, who already knows your child.</>,
        <><b>A working hypothesis, kept current.</b> What we think is driving it, like strep, mycoplasma, mold or blood-sugar swings, which tests would confirm it, and what to watch tonight. It updates as new labs and nights come in. It’s our read, not a diagnosis: talk with your doctor.</>,
        <><b>Answers in plain English</b>, day or night.</>,
        <><b>Patterns pointed out</b> from your own child’s nights and labs.</>,
        <><b>Ready for the doctor</b>: the questions to ask and a note to bring.</>,
      ]}
      getNote={<><b style={{ color: 'var(--ink)' }}>What Minta won’t do:</b> she isn’t a doctor. She doesn’t diagnose or prescribe, and she won’t tell you to start or stop a treatment. Talk with your child’s doctor about anything she raises.</>}
      cost={<><p><b style={{ color: 'var(--ink)' }}>Free to start.</b> Every family gets a free allowance of messages with Minta; after that you can buy credits if you want more.</p><p>The tests your child needs are always free.</p></>}
      cta={{ label: 'Sign up free and talk to Minta', href: `${SIGNUP_FREE}&from=minta-page`, ext: true }}
      next={<>Then tell her about your child&rsquo;s day, one minute a night, so she can see what comes before the flares.</>}
    />
  )
}
