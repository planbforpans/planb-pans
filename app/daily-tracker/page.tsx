import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { PhoneFig } from '../_components/StepFigures'
import TrackUnlocks from '../_components/TrackUnlocks'
import { TRACKER_START } from '@/lib/plan-b-order'

// Step 1 of 4: the Tracker (Rachel, 2026-11-30: one page per step, same template). /tracker stays the straight
// link into the app tracker (next.config.js), so the page that explains it lives here.

export const metadata: Metadata = {
  title: 'Step 1: The Tracker | Plan B for PANS',
  description:
    'Step 1 of Plan B for PANS: track your child’s nights. Behaviors are symptoms. One minute a night, or let Minta call you. Track 7 nights and see your child’s first pattern. Free.',
  alternates: { canonical: '/daily-tracker' },
}

export default function Page() {
  return (
    <StepPage
      n={1}
      title={<>The Tracker. <em>Behaviors are symptoms.</em></>}
      what="Each night you note how your child’s day went, so the patterns behind the rough days can come into view."
      how={[
        { h: 'One minute before bed.', p: 'A few taps: how today went, sleep, food, anything new, anyone sick at home. Or talk it through out loud, or let Minta call you at the time you choose.' },
        { h: 'Note what changed.', p: 'A new supplement, a dose, a cold in the house. The rage, the fears, the tics and the not eating are clues, and so is what came before them.' },
        { h: 'Seven nights: your child’s first pattern.', p: 'What moves together on the rough days, like the meltdowns that follow a cold, or the bad week after a sibling’s strep.' },
        { h: 'Keep going, and climb the ladder.', p: 'Every night counts: Scout at 7 nights, Navigator at 30, Guide at 90, Mapmaker at 365, and Beacon when you say your child is doing much better. Ranks count every night you’ve ever logged, so a missed night never takes anything away.' },
      ]}
      fig={<PhoneFig />}
      figLabel="One night, logged"
      getTitle={<>Become a <em>Pathfinder.</em></>}
      get={[
        <><b>Your child’s first pattern</b> after 7 nights, and what families like yours are finding.</>,
        <><b>A sharper read on the triggers.</b> Every night you track sharpens Minta’s best guess at your child’s biggest triggers (a guess, not a diagnosis: talk with your doctor).</>,
        <><b>What’s working</b>, night by night: which treatments help, and which don’t.</>,
        <><b>A record for the doctor</b> of what changed, and when.</>,
        <><b>A share in the research.</b> Every family who tracks helps us find out why some kids get stuck, and how they get out.</>,
      ]}
      getNote={<>Your child’s data is yours: never sold, deleted on request, shared only if you opt in. <a href="https://app.planbforpans.com/privacy">Privacy</a></>}
      afterGet={<section className="stp-sec" aria-label="What every night unlocks"><div className="stp-in"><TrackUnlocks from="tracker-page-unlocks" /></div></section>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free.</b> The tracker is free for every family, on the web or in the Plan B app.</p>}
      cta={{ label: 'Become a Pathfinder — start free', href: `${TRACKER_START}&from=tracker-page`, ext: true }}
      next={<>Once you’re tracking, add your child’s labs and records. Minta reads them together with your nights and writes your free Synthesis.</>}
    />
  )
}
