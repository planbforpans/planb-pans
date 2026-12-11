import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { MintaStar, TrackerChatFig } from '../_components/StepFigures'
import { TRACKER_START } from '@/lib/plan-b-order'

// Step 1 of 4: Meet Minta. Tracking IS talking to Minta (Rachel, 2026-12-11: "Talk or tap. We file it away and help
// you troubleshoot in real time."; "Minta keeps the whole picture in view"; "a trusted companion and a skilled PANS medical detective, in one"; warm but professional).
// Who she is comes first, then three steps, four things you get, free. The unlock ladder, earned names and analytics
// sample no longer render here (TrackUnlocks etc. stay in the repo). /tracker stays the straight link into the app
// tracker (next.config.js), so the page that explains it lives here.

export const metadata: Metadata = {
  title: 'Step 1: Meet Minta, talk or tap about your child’s day | Plan B for PANS',
  description:
    'Meet Minta, an AI specialized in PANS, PANDAS and autism. Talk or tap about your child’s day. She files it away and helps you troubleshoot in real time. Free for every family.',
  alternates: { canonical: '/daily-tracker' },
}

const START = `${TRACKER_START}&from=tracker-page`

export default function Page() {
  return (
    <StepPage
      n={1}
      className="trk"
      title={<>Meet <em>Minta.</em></>}
      what="An AI specialized in PANS and PANDAS. A trusted companion and a skilled medical detective, in one."
      intro={
        <>
          <p className="trk-hook">It&rsquo;s 3 AM. Your child is in a flare, and you&rsquo;re asking what changed.</p>
          <p className="trk-core">Talk or tap. Minta files it away and helps you troubleshoot in real time.</p>
          <a className="cta-teal" href={START} rel="noopener">Start free</a>
        </>
      }
      afterHero={
        <section className="stp-sec trk-pic stp-reveal" aria-labelledby="trk-pic-h">
          <style dangerouslySetInnerHTML={{ __html: TRK_CSS }} />
          <div className="stp-in trk-pic-in">
            <MintaStar size={56} />
            <div>
              <h2 id="trk-pic-h" className="trk-pic-h">Minta keeps <em>the whole picture</em> in view.</h2>
              <p className="trk-pic-sub">Symptoms, labs, medicines, who&rsquo;s sick at home. She helps you plan the next step.</p>
              <ul className="trk-who">
                <li>Specialized in PANS, PANDAS and autism, built on what Plan B has learned from hundreds of families.</li>
                <li>Named after Araminta Ross, Harriet Tubman&rsquo;s birth name.</li>
                <li>Up at 3 AM when you&rsquo;re trying to figure it out.</li>
              </ul>
              <p className="trk-alone">You&rsquo;re not alone anymore.</p>
              <p className="stp-fine">Minta isn&rsquo;t a doctor. Take what she finds to yours.</p>
            </div>
          </div>
        </section>
      }
      how={[
        { h: 'Tell Minta about the day.', p: 'Talk out loud, tap a few ratings, or have her call you at the time you choose.' },
        { h: 'She files it away.', p: 'Sleep, food, meds, who’s sick at home, what changed. You don’t have to remember any of it.' },
        { h: 'She finds what you can’t see.', p: 'The supplement that stopped, the sore throat that started, the pattern before every flare. And what to do tonight.' },
      ]}
      fig={<TrackerChatFig />}
      figLabel="A real week in a flare, shared by a Plan B parent"
      get={[
        <><b>Answers at 3 AM,</b> in plain words: what to do tonight.</>,
        <><b>The pattern you can&rsquo;t see from inside it:</b> what comes before the flares, and what helps.</>,
        <><b>Minta&rsquo;s working hypothesis</b> of what&rsquo;s driving it, and the tests that would show it. A best guess, not a diagnosis.</>,
        <><b>A record for the doctor,</b> and a share in the research. Every Pathfinder helps us find out why some kids get stuck, and how they get out.</>,
      ]}
      cost={
        <>
          <p><b style={{ color: 'var(--ink)' }}>Free</b> for every family, on the web or in the Plan B app.</p>
          <p className="stp-fine">Your child&rsquo;s data is yours: never sold, deleted on request, shared only if you opt in. <a href="https://app.planbforpans.com/privacy">Privacy</a></p>
        </>
      }
      cta={{ label: 'Start free', href: START, ext: true }}
      next={<>Have labs? <a href="/synthesis">Upload them for your free Synthesis.</a></>}
    />
  )
}

const TRK_CSS = `
.trk .stp-what{color:var(--ink);font-size:clamp(22px,2.6vw,30px)}
.trk .stp-intro p.trk-hook{border:0;padding:0;margin:0 0 14px;font-family:var(--font-display);font-style:italic;font-size:clamp(20px,2.2vw,25px);line-height:1.4;color:var(--teal);max-width:32ch}
.trk .stp-intro p.trk-core{border:0;padding:0;margin:0 0 26px;font-family:var(--font-display);font-size:clamp(20px,2.2vw,25px);line-height:1.4;color:var(--ink-soft);max-width:30ch}
.trk .stp-intro{grid-column:2}
.trk-pic{background:var(--cream)}
.trk-pic-in{display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(18px,3vw,40px);align-items:start;max-width:900px}
.trk-pic-h{font-family:var(--font-display);font-weight:400;font-size:clamp(26px,3.2vw,38px);line-height:1.2;letter-spacing:-.015em;margin:0 0 10px;max-width:30ch}
.trk-pic-sub{font-size:17px;line-height:1.5;color:var(--ink-soft,#4a5a58);margin:0 0 26px;max-width:46ch}
.trk-pic-h em{color:var(--teal)}
.trk-who{list-style:none;margin:0 0 22px;padding:0;max-width:56ch}
.trk-who li{position:relative;padding:12px 0 12px 28px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.55;color:var(--ink-soft)}
.trk-who li:last-child{border-bottom:1px solid var(--sand)}
.trk-who li::before{content:'→';position:absolute;left:2px;top:12px;font-family:var(--font-mono);font-size:14px;color:var(--teal)}
.trk-alone{font-family:var(--font-display);font-style:italic;font-size:clamp(22px,2.4vw,28px);line-height:1.3;color:var(--teal);margin:0}
.trk .stp-get{max-width:52ch}
@media (max-width:900px){.trk .stp-intro{grid-column:auto}.trk-pic-in{grid-template-columns:1fr}}
`
