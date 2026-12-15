import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { PhoneFig } from '../_components/StepFigures'
import TrackUnlocks from '../_components/TrackUnlocks'
import { TRACKER_START } from '@/lib/plan-b-order'

// Step 5 of 5: track one minute a night (Rachel, 2026-12-14; 2026-12-11: tracking IS talking to Minta). /tracker stays the straight link into the app tracker (next.config.js), so the page that
// explains it lives here.

export const metadata: Metadata = {
  title: 'Step 5: Track one minute a night | Plan B for PANS',
  description:
    'Step 5 of Plan B for PANS: one minute a night, tell Minta, Plan B’s AI, about your child’s day. Type it, say it, or let her call you; she keeps track of everything. Behaviors are symptoms. 3 nights: a first look at your child’s trends. 7 nights: your child’s full analytics. Free.',
  alternates: { canonical: '/daily-tracker' },
}

export default function Page() {
  return (
    <StepPage
      n={5}
      title={<>Track one minute <em>a night.</em></>}
      what="Behaviors are symptoms. Each night, take a minute to tell Minta how your child’s day went, and she keeps track of it all, so the patterns behind the rough days can come into view."
      how={[
        { h: 'Tell her about today.', p: 'Type it, say it out loud, or let Minta call you at the time you choose. How today went, sleep, food, anything new, anyone sick at home. No charts to fill out; taps are there if you’d rather.' },
        { h: 'Note what changed.', p: 'A new supplement, a dose, a cold in the house. The rage, the fears, the tics and the not eating are clues, and so is what came before them.' },
        { h: 'Three nights: a first look. Seven: your child’s full analytics.', p: 'At 7 nights: what comes before the flares, and what helps, like the meltdowns that follow a cold, or the bad week after a sibling’s strep.' },
        { h: 'Keep going. Every night unlocks more.', p: 'Unlocks count every night you’ve ever logged, so a missed night never takes anything away. Your name changes when your child’s nights get better: Pathfinder, then Trailblazer, then Beacon (the full path is below).' },
      ]}
      fig={<PhoneFig />}
      figLabel="One night, logged"
      getTitle={<>Become a <em>Pathfinder.</em></>}
      get={[
        <><b>A first look at your child’s trends</b> after 3 nights, and <b>full analytics</b> at 7, plus what families like yours are finding.</>,
        <><b>A sharper read on the triggers.</b> Every night you track sharpens Minta’s best guess at your child’s biggest triggers (a guess, not a diagnosis: talk with your doctor).</>,
        <><b>What’s working</b>, night by night: which treatments help, and which don’t.</>,
        <><b>A record for the doctor</b> of what changed, and when.</>,
        <><b>A share in the research.</b> Every family who tracks helps us find out why some kids get stuck, and how they get out.</>,
      ]}
      getNote={<>Your child’s data is yours: never sold, deleted on request, shared only if you opt in. <a href="https://app.planbforpans.com/privacy">Privacy</a></>}
      afterGet={<section className="stp-sec" aria-label="What every night unlocks"><div className="stp-in"><TrackUnlocks from="tracker-page-unlocks" /></div></section>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free.</b> Logging your child’s days with Minta is free for every family, on the web or in the Plan B app.</p>}
      cta={{ label: 'Become a Pathfinder — start free', href: `${TRACKER_START}&from=tracker-page`, ext: true }}
      next={<>Keep going. Add new labs as they come in, and bring Minta whatever is hard. Want it all written up? <a href="/synthesis">A Synthesis is $20, reviewed by Rachel.</a></>}
    />
  )
}
