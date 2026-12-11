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
        <>
        <section className="stp-sec rw stp-reveal" aria-labelledby="rw-h">
          <style dangerouslySetInnerHTML={{ __html: RW_CSS }} />
          <div className="stp-in">
            <p className="rw-eye">A real week in a flare &middot; shared by a Plan B parent</p>
            <h2 id="rw-h" className="rw-h">Support when it&rsquo;s unbearable. <em>Answers when you need them.</em></h2>
            <ol className="rw-thread">
              {RW.map((m, i) => (
                <li key={i} className={m.who === 'me' ? 'rw-me' : m.who === 'sep' ? 'rw-sep' : 'rw-her'}>
                  {m.role && <span className="rw-role">{m.role}</span>}
                  {m.when && <span className="rw-when">{m.when}</span>}
                  <p>{m.t}</p>
                </li>
              ))}
            </ol>
            <p className="stp-fine rw-fine">Shared with permission. Shortened to fit; nothing added. Minta isn&rsquo;t a doctor: take what she finds to yours.</p>
          </div>
        </section>
        <section className="stp-sec trk-pic stp-reveal" aria-labelledby="trk-pic-h">
          <style dangerouslySetInnerHTML={{ __html: TRK_CSS }} />
          <div className="stp-in trk-pic-in">
            <MintaStar size={56} />
            <div>
              <h2 id="trk-pic-h" className="trk-pic-h">Minta keeps <em>the whole picture</em> in view.</h2>
              <p className="trk-pic-sub">Symptoms, labs, medicines, who&rsquo;s sick at home. She helps you plan the next step.</p>
              <ul className="trk-who">
                <li>Specialized in PANS, PANDAS and autism, built on what Plan B has learned from hundreds of families.</li>
                <li>Named after Harriet Tubman. Her birth name was Araminta &ldquo;Minta&rdquo; Ross.</li>
                <li>Up at 3 AM when you&rsquo;re trying to figure it out.</li>
              </ul>
              <p className="trk-alone">You&rsquo;re not alone anymore.</p>
              <p className="stp-fine">Minta isn&rsquo;t a doctor. Take what she finds to yours.</p>
            </div>
          </div>
        </section>
        </>
      }
      how={[
        { h: 'Tell Minta about the day.', p: 'Talk out loud, tap a few ratings, or have her call you at the time you choose.' },
        { h: 'She files it away.', p: 'Sleep, food, meds, who’s sick at home, what changed. You don’t have to remember any of it.' },
        { h: 'She finds what you can’t see.', p: 'The supplement that stopped, the sore throat that started, the pattern before every flare. And what to do tonight.' },
      ]}
      fig={<TrackerChatFig />}
      figLabel="Talk or tap, any night"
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

const RW: { who: 'me' | 'her' | 'sep'; t: string; role?: string; when?: string }[] = [
  { who: 'me', when: 'Day 4 · 8:37 PM', t: 'This is so hard. He’s out of his mind.' },
  { who: 'her', role: 'Support', t: 'I know. He’s not gone. This morning he was himself, and that kid is still in there. Tonight: dim, quiet, one adult, few words. Just get him, and yourself, to morning. I’m here.' },
  { who: 'me', when: '9:06 PM', t: 'Two days ago he seemed 80% better. Why is he so bad now?' },
  { who: 'her', role: 'Detective work', t: 'I went back through his log. His supplements have been off six days for the blood draw, and every time they’ve stopped, he’s gotten worse. A new sore throat started Sunday, the same day the intrusive thoughts jumped. Tomorrow: restart the supplements with breakfast.' },
  { who: 'me', when: 'Next morning', t: 'What if it isn’t strep?' },
  { who: 'her', role: 'PANS know-how', t: 'Then the plan changes. Flares can follow any infection. Mycoplasma needs a different antibiotic: Augmentin can’t touch it. Flu needs Tamiflu within 48 hours. So we test broadly, not just for strep. The first answers are back Thursday.' },
  { who: 'sep', t: 'Two days later · blood results' },
  { who: 'her', role: 'Follow-through', t: 'It’s strep. His strep antibody went from 553 to 675. The antibiotic is aimed at the right target. Next: throat swabs for everyone in the house, to find where it keeps coming from.' },
]

const RW_CSS = `
.rw{background:var(--cream-light)}
.rw-eye{font-family:var(--font-mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 14px}
.rw-h{font-family:var(--font-display);font-weight:400;font-size:clamp(28px,3.6vw,44px);line-height:1.15;letter-spacing:-.015em;margin:0 0 36px;max-width:24ch}
.rw-h em{color:var(--teal)}
.rw-thread{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:14px;max-width:720px}
.rw-thread li{position:relative;display:flex;flex-direction:column}
.rw-thread p{margin:0;font-size:17px;line-height:1.55;padding:14px 18px;max-width:560px}
.rw-me{align-items:flex-end}
.rw-me p{background:var(--teal);color:#fff;border-radius:18px 18px 4px 18px}
.rw-her{align-items:flex-start}
.rw-her p{background:#fff;border:1px solid var(--sand);color:var(--ink);border-radius:18px 18px 18px 4px;box-shadow:0 1px 0 rgba(31,36,36,.04)}
.rw-role{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin:6px 0 6px 4px;display:inline-flex;align-items:center;gap:8px}
.rw-role::before{content:"";width:18px;height:1px;background:var(--teal)}
.rw-when{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark);margin:10px 4px 6px 0}
.rw-sep{align-items:center;margin:14px 0 2px}
.rw-sep p{background:none;border:0;padding:0;font-family:var(--font-mono);font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--teal)}
.rw-fine{margin-top:26px}
@media (max-width:600px){.rw-thread p{font-size:16px;max-width:92%}}
`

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
