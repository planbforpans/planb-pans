'use client'

import { useEffect, type ReactNode } from 'react'
import { VOICES, MINTA_VOICE } from './_components/voices'
import WelcomeVideo from './_components/WelcomeVideo'
import IntroVideo from './_components/IntroVideo'
import CarePath from './_components/CarePath'
import SynthesisPreview from './_components/SynthesisPreview'
import SynthesisVideo from './_components/SynthesisVideo'
import StepRail, { INTRO_STEPS, StepStyles } from './_components/StepRail'
import FoundingTotals from './_components/FoundingTotals'
import { AlsoFree } from './_components/EverythingInPlanB'
import TogetherWeGetOut from './_components/TogetherWeGetOut'
import TrackUnlocks from './_components/TrackUnlocks'
import ApplyNow from './_components/ApplyNow'
import { PLAN_B_ORDER, POSITIONING, POSITIONING_LINE, TRACKER_START } from '@/lib/plan-b-order'
import { MINTA_DEF, MintaOneExample } from './_components/MintaExamples'

// HOMEPAGE. Rachel, 2026-11-30: "Nothing that isn't deliberate and on task", and "it kind of says the
// same thing three times." Each idea has exactly one home:
//   hero (the cover she loves + her headline + one button)
//   -> "Plan B for PANS in two minutes" (the intro video, v6, 2026-12-01)
//   -> the four steps, in lib/plan-b-order.ts order, each with its drawing (the Case Review is a nav tab, not a step)
//   -> "Also free" (only the tools the steps don't explain)
//   -> "Together we get out" (the one place the research idea is explained)
//   -> Rachel's video -> three parents' words -> the totals and the last button -> slim footer.
// The overview list of the steps is now only the sticky step indicator (StepRail).

const APP = 'https://app.planbforpans.com'
const SIGNUP = `${APP}/signup`

const CSS = `
.hs{padding:clamp(72px,9vw,128px) 24px;border-bottom:1px solid var(--sand);background:var(--cream)}
.hs.alt{background:var(--cream-light)}
.apply-strip{padding-top:clamp(48px,6vw,80px);padding-bottom:clamp(48px,6vw,80px);border-top:1px solid var(--sand)}
.apply-strip-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 12px}
.apply-strip-h{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.15;margin:0 0 12px;max-width:24ch}
.apply-strip-h em{color:var(--teal)}
.apply-strip-p{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0;max-width:60ch}
@media (max-width:640px){.apply-strip{padding-left:16px;padding-right:16px}}
.hs-in{max-width:1200px;margin:0 auto}
.hs-intro{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 clamp(28px,4vw,44px)}
.hs-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 clamp(20px,3vw,40px);align-items:end;border-top:1px solid var(--ink);padding-top:22px;margin:0 0 clamp(32px,4.5vw,56px)}
.hs-num{font-family:var(--font-display);font-weight:300;font-size:clamp(72px,10vw,140px);line-height:.8;letter-spacing:-.04em;color:var(--teal);margin:0;grid-row:span 3;align-self:start}
.hs-head .step-label{margin:0 0 10px}
.hs-head h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0;color:var(--ink);max-width:880px}
.hs-head h2 em{color:var(--teal)}
.hs-line{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:16px 0 0;max-width:46ch}
.hs-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,6vw,88px);align-items:center}
.hs-copy p{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft);margin:0 0 18px;max-width:62ch}
.hs-copy p b{color:var(--ink)}
.hs-copy ul{list-style:none;padding:0;margin:0 0 28px;max-width:62ch}
.hs-copy li{position:relative;padding:14px 0 14px 26px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft)}
.hs-copy li:last-child{border-bottom:1px solid var(--sand)}
.hs-copy li::before{content:'+';position:absolute;left:2px;top:13px;font-family:var(--font-mono);color:var(--teal)}
.hs-copy li b{color:var(--ink)}
.hs-voice{margin:28px 0 30px;padding:4px 0 4px 22px;border-left:2px solid var(--teal);max-width:56ch}
.hs-voice blockquote{margin:0;font-family:var(--font-display);font-style:italic;font-size:clamp(18px,1.9vw,21px);line-height:1.45;color:var(--ink)}
.hs-voice figcaption{margin-top:10px;font-family:var(--font-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--sand-dark)}
.hs-cta{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:8px}
.hs-cta a.link-sweep{color:var(--ink);font-size:var(--t-small);padding:12px 0}
.hs-copy p.hs-minta{font-family:var(--font-display);font-size:clamp(21px,2.3vw,26px);line-height:1.35;max-width:36ch}
.hs-copy p.hs-minta b{font-weight:400}
.hs-copy p.hs-fine{font-size:var(--t-small);color:var(--sand-dark);font-style:italic;margin-top:22px}
.hs-fig{border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(16px,2.4vw,26px)}
.hs-fig-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 10px;display:flex;justify-content:space-between;gap:10px}
.hs-fig-h span:first-child{color:var(--teal)}
.hs-cp{margin-top:clamp(48px,6vw,80px)}
.hs a.tl{color:var(--teal);text-decoration:underline;text-underline-offset:4px;display:inline-block;padding:10px 0}
.hv p.pv a{display:inline-block;padding:12px 0}
@media (max-width:900px){.hs-cp .cp-tools a{min-height:44px;display:inline-flex;align-items:center}.hs-cp a{min-height:44px;display:inline-flex;align-items:center}}
.syn-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);grid-template-areas:"note card" "intake card" "facts card" "cta card";grid-template-rows:auto auto auto 1fr;gap:0 clamp(32px,6vw,88px);align-items:start}
.syn-nolabs{grid-area:note;margin:0 0 28px;padding:14px 18px;border-left:3px solid var(--teal);background:var(--cream-light);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-nolabs b{color:var(--ink);display:block;font-family:var(--font-display);font-weight:500;font-size:20px;margin-bottom:2px}
.syn-intake{grid-area:intake;margin:-12px 0 28px;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-intake b{color:var(--ink);font-weight:600}
.syn-intake a{color:var(--teal);text-decoration:underline;text-underline-offset:4px}
.syn-card{grid-area:card;min-width:0}
.syn-facts{grid-area:facts;list-style:none;margin:0 0 28px;padding:0;max-width:52ch}
.syn-facts li{position:relative;padding:12px 0 12px 26px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.5;color:var(--ink-soft)}
.syn-facts li:last-child{border-bottom:1px solid var(--sand)}
.syn-facts li::before{content:'+';position:absolute;left:2px;top:11px;font-family:var(--font-mono);color:var(--teal)}
.syn-facts li b{color:var(--ink)}
.syn-cta{grid-area:cta;margin-top:0;flex-wrap:wrap}
.syn-track{flex-basis:100%;margin:0 0 14px;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-track b{color:var(--ink);font-weight:600}
.syn-sec{flex-basis:100%;font-size:var(--t-small);color:var(--sand-dark);text-decoration:underline;text-underline-offset:3px}
@media (max-width:900px){
.hs.syn{padding-top:40px;padding-bottom:36px}
.syn .hs-line{font-size:18px;line-height:1.4;margin-top:10px}
.syn .hs-head{margin-bottom:16px;padding-top:16px}
.syn .hs-num{display:none}
.syn-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:"note" "intake" "card" "facts" "cta";grid-template-rows:auto}
.syn-nolabs{margin-bottom:16px;padding:9px 12px;font-size:var(--t-small);line-height:1.5}
.syn-nolabs b{font-size:18px}
.syn-intake{margin:-6px 0 16px;font-size:var(--t-small);line-height:1.5}
.syn-intake a{display:inline-block;padding:4px 0;margin:-4px 0}
.syn-facts{display:flex;flex-wrap:wrap;gap:4px 14px;margin:16px 0 8px}
.syn-facts li,.syn-facts li:last-child{border:0;padding:0 0 0 16px;font-size:var(--t-small)}
.syn-facts li::before{top:0}
}
.hv{padding:clamp(72px,9vw,128px) 24px;background:var(--cream-light);border-bottom:1px solid var(--sand)}
.hv .eyebrow{text-align:center;margin:0 0 clamp(28px,4vw,44px)}
.hv .voices-feature{margin-bottom:0}
@media (max-width:900px){
.hs,.hv{padding-left:16px;padding-right:16px}
.hs-grid{grid-template-columns:1fr}
.hs-head{grid-template-columns:1fr}
.hs-num{grid-row:auto;font-size:72px;margin:0 0 12px}
.hv .voices-feature{grid-template-columns:1fr;padding:0}
}
`

function StepHead({ n, title, line }: { n: number; title: ReactNode; line?: ReactNode }) {
  const s = INTRO_STEPS[n - 1]
  return (
    <header className="hs-head">
      <p className="hs-num" aria-hidden="true">{String(n).padStart(2, '0')}</p>
      <p className="step-label"><b>{n}</b><span>{s.long}</span><span className="of">&middot; Step {n} of {INTRO_STEPS.length}</span></p>
      <h2>{title}</h2>
      {line && <p className="hs-line">{line}</p>}
    </header>
  )
}

export default function Home() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('in-view')
        })
      },
      { threshold: 0.14, rootMargin: '-40px 0px' },
    )
    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main style={{ background: 'var(--cream)' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <StepStyles />
      <StepRail />

      {/* HERO: the magazine cover (Oct 13 2026, restored 2026-11-29: "Loved the other one"), Rachel's
          own headline under the masthead, the one supporting line, one button. */}
      <section className="cover">
        <div className="cover-top">
          <span>The PANS &amp; PANDAS Issue</span>
          <span className="cover-top-mid">A non-profit research lab</span>
          <span>No. 01 &middot; Free for families</span>
        </div>
        <div className="cover-stage">
          <div className="cover-field" aria-hidden="true" />
          <p className="cover-mast" aria-hidden="true">Plan B<span className="mast-for">for PANS</span></p>
          <div className="cover-kid fade delay-2">
            <img src="/kid-cover.png" alt="Silhouette of a child — Plan B for PANS" width={900} height={1200} fetchPriority="high" />
            <span className="scan" aria-hidden="true" />
            {[
              { top: '24%', left: '52%', t: 'OCD', d: '1.6s' },
              { top: '36%', left: '40%', t: 'ARFID', d: '2.1s' },
              { top: '48%', left: '58%', t: 'Rage', d: '2.6s' },
            ].map((c) => (
              <span key={c.t} className="datapoint" style={{ top: c.top, left: c.left, animationDelay: c.d }}><i />{c.t}</span>
            ))}
          </div>
          <svg className="trace" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 L300 50 L330 50 L345 18 L360 72 L372 40 L385 50 L620 50 L640 50 L652 30 L664 64 L676 50 L1200 50" />
          </svg>
        </div>

        <div className="cover-promise">
          <p className="eyebrow rise delay-3" style={{ marginBottom: 18 }}>A non-profit for PANS, PANDAS &amp; autism families</p>
          <h1 className="rise delay-3 cover-thesis">{POSITIONING}</h1>
          <p className="cover-dek cover-thesis-line rise delay-4">{POSITIONING_LINE}</p>
          <div className="rise delay-5">
            <a href={`${TRACKER_START}&from=home-hero`} rel="noopener" className="cta-teal">Start free</a>
          </div>
        </div>
      </section>

      <IntroVideo />

      {/* STEP 1: THE TRACKER. The phone, shown not described. */}
      <section className="hs alt tracker-show reveal" id="step-1">
        <div className="hs-in">
          <p className="hs-intro" id="how">How Plan B works &middot; four steps, in order</p>
          <StepHead n={1} title={<>The tracker <em>is</em> Plan B.</>} line="Behaviors are symptoms. Become a Pathfinder: track your child’s nights." />
          <div className="tracker-in" style={{ maxWidth: 'none' }}>
            <div className="phone" aria-hidden="true">
              <div className="phone-screen">
                <p className="ph-date">Tonight &middot; Tue</p>
                <p className="ph-title">How was today?</p>
                {[
                  { k: 'Rage', v: 3, w: 30 },
                  { k: 'Sleep', v: 7, w: 70 },
                  { k: 'Food', v: 6, w: 60 },
                  { k: 'Tics', v: 2, w: 20 },
                ].map((r, i) => (
                  <div key={r.k} className="ph-row">
                    <span>{r.k}</span><b>{r.v}</b>
                    <div className="ph-track"><i style={{ ['--w' as string]: `${r.w}%`, animationDelay: `${0.3 + i * 0.25}s` }} /></div>
                  </div>
                ))}
                <p className="ph-note">+ Started magnesium, 100 mg</p>
                <div className="ph-spark">{[8, 7, 8, 6, 7, 5, 6, 4, 5, 3, 4, 3, 2, 3].map((h, i) => <span key={i} style={{ height: `${h * 10}%`, animationDelay: `${1.4 + i * 0.05}s` }} />)}</div>
                <p className="ph-saved">Saved ✓ &nbsp;14 nights in a row</p>
              </div>
            </div>
            <div className="tracker-copy hs-copy">
              <ul>
                <li><b>One minute before bed.</b> A few taps, or let Minta call you and just talk.</li>
                <li><b>Patterns one bad week hides:</b> the meltdowns after a cold, the bad week after a sibling&rsquo;s strep.</li>
                <li><b>What&rsquo;s working</b>, night by night: which treatments help, and which don&rsquo;t.</li>
              </ul>
              <div className="hs-cta">
                <a href="/get-app" className="link-sweep">Get the Plan B app</a>
              </div>
            </div>
          </div>
          <TrackUnlocks variant="compact" from="home-step1" />
        </div>
      </section>

      {/* STEP 2: YOUR FREE SYNTHESIS. Rachel, 2026-11-30: "Right now it looks like decoration." So: one plain
          sentence, the no-labs door right under it, a real cut of a sample (tests to ask for most prominent),
          three facts, one button. Turnaround is the app's own promise once the records are in ("usually within a
          day or two": planb-app GenerateMySynthesisButton and the synthesis "Almost ready" page). */}
      <section className="hs how reveal syn" id="step-2">
        <div className="hs-in">
          <StepHead n={2} title={<>Every test your child needs, <em>with the insurance codes, and how to order it.</em></>} line="Your Synthesis lists every test your child still needs — with the codes and why each one matters. You get the list when your Synthesis is ready." />
          <div className="syn-grid">
            <p className="syn-nolabs"><b>No labs yet? Start anyway.</b> Even if all you have is behaviors, Minta reads your child&rsquo;s story and tracking and tells you which tests to ask for first.</p>
            <p className="syn-intake"><b>First, tell us your child&rsquo;s story</b> &mdash; a short intake. <a href={`${APP}/intake`} rel="noopener">Talk it through</a> out loud with Minta, or chat by typing. Whatever&rsquo;s easiest.</p>
            <div className="syn-card"><SynthesisVideo compact /><SynthesisPreview /></div>
            <ul className="syn-facts">
              <li><b>Free</b></li>
              <li>Every lab, every date, read together</li>
              <li>Usually a day or two once your records are in</li>
            </ul>
            <div className="hs-cta syn-cta">
              <p className="syn-track"><b>Start tracking tonight &mdash; even before your Synthesis.</b> Every night you log makes it sharper, and keeps working after.</p>
              <a href={`${SIGNUP}?from=home-synthesis&next=${encodeURIComponent('/tracker')}`} rel="noopener" className="cta-teal">Start tracking tonight &rarr;</a>
              <a href="/sample-synthesis" className="link-sweep">See a full sample &rarr;</a>
              <a href={`${SIGNUP}?from=home-synthesis`} rel="noopener" className="syn-sec">Or start your free Synthesis</a>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 3: ADDITIONAL LABS. The tubes, then the care path (biology first). */}
      <section className="hs alt how reveal" id="step-3">
        <div className="hs-in">
          <StepHead n={3} title={<>Fill the gaps. <em>Biology first.</em></>} line={PLAN_B_ORDER[2].line} />
          <div className="hs-grid">
            <div className="hs-copy">
              <p>If your doctor pushes back, your Synthesis tells you what to say. Upload the results — you’ll get a fresh, dated Synthesis.</p>
            </div>
            <div className="hs-fig">
              <p className="hs-fig-h"><span>Fig. 03 &middot; What&rsquo;s still missing</span><span>Illustration</span></p>
              <svg className="fig-svg tubes" viewBox="0 0 300 150" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 34 + i * 44
                  const missing = i === 2 || i === 4
                  return (
                    <g key={i}>
                      <rect x={x} y="20" width="22" height="104" rx="11" className="tube" />
                      <rect x={x - 3} y="14" width="28" height="10" rx="2" className={missing ? 'cap cap-miss' : 'cap'} />
                      {!missing && <rect x={x + 2} y="44" width="18" height="78" rx="9" className="liquid" style={{ animationDelay: `${0.2 + i * 0.15}s` }} />}
                      {missing && <text x={x + 11} y="140" textAnchor="middle" className="miss">to run</text>}
                    </g>
                  )
                })}
              </svg>
            </div>
          </div>
          <div className="hs-cp">
            <CarePath fig="Fig. 04 · The care path" />
          </div>
        </div>
      </section>

      {/* STEP 4: KEEP TROUBLESHOOTING WITH MINTA AND TRACKING. The Case Review is not a step any more
          (Rachel, 2026-11-30: "Skip step 4 and put the Case Review in a tab"); it lives in the top nav. */}
      <section className="hs" id="step-4">
        <div className="hs-in">
          <StepHead n={4} title={<>Ask Minta <em>anything.</em> Keep tracking until you&rsquo;re out.</>} line={PLAN_B_ORDER[3].line} />
          <div className="hs-copy">
            <p className="hs-minta"><b>{MINTA_DEF}</b></p>
            <MintaOneExample />
            <figure className="hs-voice"><blockquote>&ldquo;{MINTA_VOICE.quote}&rdquo;</blockquote><figcaption>{MINTA_VOICE.who}</figcaption></figure>
            <div className="hs-cta">
              <a href={`${APP}/try`} rel="noopener" className="cta-teal">Ask Minta now</a>
              <a href="/minta" className="link-sweep">See more examples &rarr;</a>
            </div>
            <p className="hs-fine">Free to try, no sign-up. After that you pay only for your own use: the AI&rsquo;s cost, plus 25% to keep Minta running.</p>
          </div>
        </div>
      </section>

      {/* Free Case Reviews on the podcast (Rachel, 2026-12-01: a BIG "Apply now" so we can get a list going). One calm
          strip below the four steps; the hero stays as it is. No countdowns, no spot counts. */}
      <section className="hs alt apply-strip">
        <div className="hs-in">
          <p className="apply-strip-k">Plan B for PANS, the podcast</p>
          <h2 className="apply-strip-h">Free Case Reviews on the podcast &mdash; <em>apply now.</em></h2>
          <p className="apply-strip-p">Rachel reviews one child&rsquo;s whole case for free, on the show, with names and details changed. One short form.</p>
          <ApplyNow />
        </div>
      </section>

      <AlsoFree />

      <TogetherWeGetOut />

      <WelcomeVideo />

      {/* PARENT VOICES: three, verbatim (voices.ts). */}
      <section className="hv voices">
        <p className="eyebrow">In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
        <p className="pv" style={{ textAlign: 'center', fontSize: 'var(--t-small)', color: 'var(--sand-dark)', margin: 'clamp(36px,5vw,56px) auto 0', maxWidth: '62ch', padding: '0 16px' }}>
          Your child&rsquo;s data is yours: never sold, deleted on request, shared only if you opt in.{' '}
          <a href={`${APP}/privacy`} style={{ color: 'var(--teal)', textDecoration: 'underline' }}>Privacy</a>
        </p>
      </section>

      {/* The totals (or, until 500 Pathfinders, a growth or neutral line) and the last button; becomes the tracking map once the app says so. */}
      <FoundingTotals />
    </main>
  )
}
