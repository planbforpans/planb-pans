import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { PhoneFig } from '../_components/StepFigures'
import { TRACKER_START } from '@/lib/plan-b-order'

// Step 1 of 4: the Tracker (Rachel, 2026-11-30: one page per step, same template). /tracker stays the straight
// link into the app tracker (next.config.js), so the page that explains it lives here.

export const metadata: Metadata = {
  title: 'Step 1: The Tracker | Plan B for PANS',
  description:
    'Step 1 of Plan B for PANS: track your child’s nights. Behaviors are symptoms. One minute a night, or let Minta call you. Track 7 nights and see your child’s first pattern. Free.',
  alternates: { canonical: '/daily-tracker' },
}

// The Pathfinder ladder, as the app shows it (planb-mobile lib/pathfinder.ts LADDER). Nights are counted in total,
// never as a streak.
const LADDER = [
  { t: 'Pathfinder', n: '1 night', o: 'Your place in the community, with families walking the same road.' },
  { t: 'Scout', n: '7 nights', o: 'Your child’s first pattern: what moves together on the rough days.' },
  { t: 'Navigator', n: '30 nights', o: 'A monthly “What changed” summary for the doctor, and what families like yours are learning.' },
  { t: 'Guide', n: '90 nights', o: 'A Guide badge in the community and, if you like, helping newer families find their footing.' },
  { t: 'Mapmaker', n: '365 nights', o: 'Credit by initial in our research notes, and a say in what we study next, if you want them.' },
]

const LADDER_CSS = `
.ladder-k{margin:0 0 18px;color:var(--teal);font-family:var(--font-mono);letter-spacing:.16em;text-transform:uppercase;font-size:var(--t-label)}
.ladder{list-style:none;margin:0;padding:0;position:relative}
.ladder::before{content:'';position:absolute;left:15px;top:16px;bottom:16px;width:1px;background:var(--teal-light)}
.ladder li{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr);gap:14px;padding:0 0 18px}
.ladder li i{width:32px;height:32px;border-radius:50%;border:1px solid var(--teal);background:#fff;display:grid;place-items:center;font-style:normal;font-family:var(--font-mono);font-size:11px;color:var(--teal);position:relative;z-index:1}
.ladder h3{font-family:var(--font-display);font-weight:500;font-size:22px;margin:2px 0 2px;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
.ladder h3 small{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);font-weight:400}
.ladder p{margin:0;font-size:var(--t-small);line-height:1.55;color:var(--ink-soft)}
.ladder li.beacon i{background:var(--teal);color:#fff;border-color:var(--teal)}
`

function Ladder() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: LADDER_CSS }} />
      <p className="ladder-k">The Pathfinder ladder</p>
      <ol className="ladder">
        {LADDER.map((r, i) => (
          <li key={r.t}><i>{i + 1}</i><div><h3>{r.t} <small>{r.n}</small></h3><p>{r.o}</p></div></li>
        ))}
        <li className="beacon"><i>&#9733;</i><div><h3>Beacon <small>when you say so</small></h3><p>When your child is doing much better, you can become a Beacon. Only you can say this; Plan B never declares recovery.</p></div></li>
      </ol>
    </>
  )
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
        { h: 'Keep going, and climb the ladder.', p: 'Every night counts toward the next rung. Ranks count every night you’ve ever logged, so a missed night never takes anything away.' },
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
      getAside={<Ladder />}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free.</b> The tracker is free for every family, on the web or in the Plan B app.</p>}
      cta={{ label: 'Become a Pathfinder — start free', href: `${TRACKER_START}&from=tracker-page`, ext: true }}
      next={<>Once you’re tracking, add your child’s labs and records. Minta reads them together with your nights and writes your free Synthesis.</>}
    />
  )
}
