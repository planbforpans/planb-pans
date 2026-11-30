'use client'

import { useEffect, Fragment, type ReactNode } from 'react'
import { VOICES } from './_components/voices'
import WelcomeVideo from './_components/WelcomeVideo'
import BucketSection from './_components/BucketSection'
import CarePath from './_components/CarePath'
import Manifesto from './_components/Manifesto'
import TrackReward from './_components/TrackReward'
import Testimonials from './_components/Testimonials'
import SynthesisPreview from './_components/SynthesisPreview'
import StepRail, { INTRO_STEPS, StepStyles } from './_components/StepRail'
import TrackingMap, { MAP_PUBLIC } from './_components/TrackingMap'
import FoundingTotals from './_components/FoundingTotals'
import EverythingInPlanB from './_components/EverythingInPlanB'
import { PLAN_B_ORDER, POSITIONING, POSITIONING_LINE } from '@/lib/plan-b-order'

// HOMEPAGE (Rachel, 2026-11-29): "Streamlined but detailed. Organized." The
// homepage as it was before the streamline (the cover, the figures, the tracker
// phone, the care path, Ask Minta, the parents' words), organized under the one
// order in lib/plan-b-order.ts: a numbered header per step and the step rail.
// The Case Review is one quiet line in step 4, nothing more (no hard sell). The
// newsletter, volunteer and share ladder live on /stay-in-touch and /share.

const SIGNUP = 'https://app.planbforpans.com/signup'
const APP = 'https://app.planbforpans.com'

const CSS = `
.hs{padding:clamp(72px,9vw,128px) 24px;border-bottom:1px solid var(--sand);background:var(--cream)}
.hs.alt{background:var(--cream-light)}
.hs-in{max-width:1200px;margin:0 auto}
.hs-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 clamp(20px,3vw,40px);align-items:end;border-top:1px solid var(--ink);padding-top:22px;margin:0 0 clamp(32px,4.5vw,56px)}
.hs-num{font-family:var(--font-display);font-weight:300;font-size:clamp(72px,10vw,140px);line-height:.8;letter-spacing:-.04em;color:var(--teal);margin:0;grid-row:span 3;align-self:start}
.hs-head .step-label{margin:0 0 10px}
.hs-head h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0;color:var(--ink);max-width:880px}
.hs-head h2 em{color:var(--teal)}
.hs-line{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:16px 0 0;max-width:760px}
.hs-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,6vw,88px);align-items:center}
.hs-copy p{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft);margin:0 0 18px}
.hs-copy p b{color:var(--ink)}
.hs-copy ul{list-style:none;padding:0;margin:0 0 28px}
.hs-copy li{position:relative;padding:14px 0 14px 26px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft)}
.hs-copy li:last-child{border-bottom:1px solid var(--sand)}
.hs-copy li::before{content:'+';position:absolute;left:2px;top:13px;font-family:var(--font-mono);color:var(--teal)}
.hs-copy li b{color:var(--ink)}
.hs-cta{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:8px}
.hs-copy p.hs-fine{font-size:var(--t-small);color:var(--sand-dark);font-style:italic}
.hs-fig{border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(16px,2.4vw,26px)}
.hs-fig-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 10px;display:flex;justify-content:space-between;gap:10px}
.hs-fig-h span:first-child{color:var(--teal)}
.hs-quiet p{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft);margin:0;max-width:760px}
.hs-quiet a{color:var(--teal);text-decoration:underline;text-underline-offset:4px}
.hs-cp{margin-top:clamp(48px,6vw,80px)}
.hs-sp{display:flex;flex-direction:column;gap:14px}
.hs-sp a{align-self:flex-start;color:var(--teal);font-size:var(--t-small);font-weight:600;text-decoration:underline;text-underline-offset:4px}
.hs-sp p.hs-what{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.35;color:var(--ink);margin:0}
.ho-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(12px,2vw,24px)}
.ho-list a{display:block;text-decoration:none;border-top:1px solid var(--ink);padding-top:14px;color:var(--ink);height:100%}
.ho-list a:hover h3{color:var(--teal)}
.ho-list b{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:1px solid var(--teal);color:var(--teal);font-family:var(--font-mono);font-weight:500;font-size:12px;margin:0 0 12px}
.ho-list .step-tag{margin:0 0 6px}
.ho-list h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.12;margin:0;transition:color .2s}
@media (max-width:900px){
.hs{padding-left:16px;padding-right:16px}
.hs-grid{grid-template-columns:1fr}
.ho-list{grid-template-columns:1fr}
.ho-list a{display:grid;grid-template-columns:30px minmax(0,1fr);gap:0 14px}
.ho-list b{grid-row:span 2;margin:0}
.hs-head{grid-template-columns:1fr}
.hs-num{grid-row:auto;font-size:72px;margin:0 0 12px}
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
      <WelcomeVideo />

      {/* HERO: the magazine cover (Oct 13 2026), restored 2026-11-29 (Rachel: "I
          hate the new hero image. Loved the other one."), with the thesis copy. */}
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
          <div className="cover-lines cover-left rise delay-3">
            <p className="cl-kicker">Fig. 01</p>
            <p className="cl-big"><em className="tagline">Together we get out.</em></p>
          </div>
        </div>

        <div className="cover-promise">
          <p className="eyebrow rise delay-3" style={{ marginBottom: 18 }}>A non-profit for PANS, PANDAS &amp; autism families</p>
          <h1 className="rise delay-3 cover-thesis">{POSITIONING}</h1>
          <p className="cover-dek cover-thesis-line rise delay-4">{POSITIONING_LINE}</p>
          <div className="rise delay-5" style={{ display: 'flex', gap: 26, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            <a href={SIGNUP} rel="noopener" className="cta-teal">Start free</a>
            <a href="#how" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>How it works &darr;</a>
          </div>
          <p className="rise delay-5 cover-creds">We&rsquo;re not doctors. Everything we give you is made to take to yours.</p>
        </div>
      </section>

      {/* Patient-monitor strip (Oct 13). Illustrative readings. */}
      <div className="monitor" aria-hidden="true">
        <span className="monitor-live"><i />Live</span>
        <div className="monitor-track">
          <div className="marquee-track monitor-run">
            {[0, 1].map((k) => (
              <Fragment key={k}>
                {['ASO 412 IU/mL ▲', 'Anti-DNase B 680 ▲', 'OCD 7/10 ▼', 'Rage 3/10 ▼', 'Tics 2/10 ▼', 'Food refusals 1', 'Sleep 7.2 h ▲', 'Nights tracked 14', 'Labs read 200', 'Pattern found: 1'].map((t) => <span key={t + k} className="mon-item">{t}</span>)}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* EVERYTHING IN PLAN B (Rachel, 2026-11-30): the sell, before the five steps. */}
      <EverythingInPlanB />

      {/* WHY PLAN B EXISTS (2 Oct 2026): the one thesis. */}
      <section style={{ padding: 'clamp(56px,8vw,96px) 24px', background: 'var(--cream-light)', color: 'var(--ink)', borderBottom: '1px solid var(--rule)' }}>
        <div className="pb-container" style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <p className="eyebrow" style={{ margin: '0 0 24px' }}>Why Plan B for PANS exists</p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 8px' }}>
            PANS has a protocol. When it works, it&apos;s a miracle.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 24px' }}>
            It cured my daughter. It did nothing for my son.
          </p>
          <p className="serif" style={{ fontSize: 'var(--t-h3)', fontStyle: 'italic', color: 'var(--teal)', margin: 0 }}>
            Plan B for PANS is for the second group.
          </p>
        </div>
      </section>

      {/* THE PROBLEM: total load (the bucket). */}
      <BucketSection />

      {/* HOW IT WORKS: the five steps at a glance, each a link down to its section. */}
      <section className="hs" id="how" aria-labelledby="how-title">
        <div className="hs-in">
          <p className="eyebrow" style={{ marginBottom: 14 }}>How Plan B for PANS works</p>
          <h2 id="how-title" className="how-title">Five steps, in order. <em>Get on at the first one.</em></h2>
          <ol className="ho-list">
            {PLAN_B_ORDER.map((s, i) => (
              <li key={s.title}>
                <a href={`#step-${i + 1}`}>
                  <b>{i + 1}</b>
                  <p className="step-tag">{s.tag}</p>
                  <h3>{s.title}</h3>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STEP 1: THE TRACKER. The phone, shown not described, then the 7-night figure. */}
      <section className="hs alt tracker-show reveal" id="step-1">
        <div className="hs-in">
          <StepHead n={1} title={<>The tracker <em>is</em> Plan B for PANS.</>} line={PLAN_B_ORDER[0].line} />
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
                <li><b>One minute</b> before bed. A few taps, or let Minta call you and just talk.</li>
                <li><b>Patterns</b> one bad week hides: the meltdowns after a cold, the bad week after a sibling&rsquo;s strep.</li>
                <li><b>What&rsquo;s working</b>, night by night: which treatments actually help, and which don&rsquo;t.</li>
                <li><b>Research</b> that helps the next family.</li>
              </ul>
              <div className="hs-cta">
                <a href="/get-app" className="cta-teal">Get the Plan B app</a>
                <a href="/why-track" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Why tracking gets us out &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <TrackReward fig="Fig. 02" from="home-track7" />

      {/* STEP 2: YOUR FREE SYNTHESIS, shown (Rachel: "We want to show what the synthesis is too"). */}
      <section className="hs how reveal" id="step-2">
        <div className="hs-in">
          <StepHead n={2} title={<>See the <em>whole picture.</em></>} line={PLAN_B_ORDER[1].line} />
          <div className="hs-grid">
            <div className="hs-copy">
              <p>Share your child&rsquo;s story and labs. Get a written read of what may be driving it, and what&rsquo;s been missed: one integrated read of every lab, every doctor&rsquo;s note, every year of the story.</p>
              <div className="hs-fig">
                <p className="hs-fig-h"><span>Fig. 03 &middot; Connecting the dots</span><span>Illustration</span></p>
                <svg className="fig-svg" viewBox="0 0 300 150" aria-hidden="true">
                  {[[40, 36], [80, 104], [120, 56], [170, 116], [210, 46], [250, 92], [60, 76], [150, 28], [230, 128], [100, 132], [190, 84], [270, 36]].map(([x, y], i) => <circle key={i} className="dot" cx={x} cy={y} r="3.2" style={{ animationDelay: `${i * 0.07}s` }} />)}
                  <path className="draw link" d="M120 56 L150 28 L210 46 L190 84 L120 56" />
                  {[[120, 56], [150, 28], [210, 46], [190, 84]].map(([x, y], i) => <circle key={i} className="hit" cx={x} cy={y} r="5.5" style={{ animationDelay: `${1.5 + i * 0.15}s` }} />)}
                </svg>
              </div>
              <div className="hs-cta" style={{ marginTop: 28 }}>
                <a href={`${SIGNUP}?from=home-synthesis`} rel="noopener" className="cta-teal">Start free</a>
              </div>
            </div>
            <div className="hs-sp">
              <p className="hs-what">What you get, free: your child&rsquo;s labs read together, what&rsquo;s missing, and what to ask for next.</p>
              <SynthesisPreview />
              <a href="/sample-synthesis">See a full sample &rarr;</a>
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
              <p>Your Synthesis lists the tests still missing, with the codes and reasons your doctor needs to order them, and what to say if they push back.</p>
              <div className="hs-cta">
                <a href="/sample-synthesis" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>See the tests in a sample Synthesis &rarr;</a>
              </div>
            </div>
            <div className="hs-fig">
              <p className="hs-fig-h"><span>Fig. 04 &middot; What&rsquo;s still missing</span><span>Illustration</span></p>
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
            <CarePath fig="Fig. 05" />
          </div>
        </div>
      </section>

      {/* STEP 4: THE CASE REVIEW, one quiet line (CORE: no hard sell). */}
      <section className="hs" id="step-4">
        <div className="hs-in">
          <StepHead n={4} title={<>Case Review, <em>if you want it.</em></>} />
          <div className="hs-quiet">
            <p>{PLAN_B_ORDER[3].line} <a href="/case-review">What a Case Review is</a>.</p>
          </div>
        </div>
      </section>

      {/* STEP 5: KEEP TROUBLESHOOTING WITH MINTA AND TRACKING. */}
      <section className="hs alt" id="step-5">
        <div className="hs-in">
          <StepHead n={5} title={<>Ask Minta <em>anything.</em> Keep tracking until you&rsquo;re out.</>} line={PLAN_B_ORDER[4].line} />
          <div className="hs-copy" style={{ maxWidth: 760 }}>
            <p>A question about your kid. A modality you keep hearing about. A symptom that isn&rsquo;t in any textbook. Type it in your own words and Minta, Plan B&rsquo;s AI helper, gives you a straight, plain-English read, with your child&rsquo;s labs and nights in front of her.</p>
            <div className="hs-cta">
              <a href={`${APP}/try`} rel="noopener" className="cta-teal">Ask Minta now &rarr;</a>
              <a href="/minta" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Who is Minta? &rarr;</a>
            </div>
            <p className="hs-fine" style={{ marginTop: 22 }}>Try it free, no sign-up, nothing saved. After that you pay only for your own use: what the AI costs, plus 25% to keep Minta running.</p>
          </div>
        </div>
      </section>

      {/* WE ARE THE RESEARCH (Rachel, 2026-11-26). */}
      <Manifesto fig="Fig. 07" />

      {/* PARENT VOICES (Oct 13 2026), verbatim; see voices.ts. */}
      <section className="voices reveal">
        <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 14 }}>In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
        <div className="voices-row">
          <div className="voices-run">
            {[0, 1].map((k) => (
              <Fragment key={k}>
                {VOICES.filter((_, i) => ![0, 1, 3].includes(i)).map((v) => (
                  <figure key={v.quote + k} className="voice" aria-hidden={k === 1 || undefined} data-dup={k === 1 ? '' : undefined}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* PRIVACY PROMISE: three lines. */}
      <section style={{ padding: '80px 24px', background: 'var(--paper)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="pb-container" style={{ maxWidth: 1080 }}>
          <p className="eyebrow" style={{ marginBottom: 28, textAlign: 'center' }}>Our promise on your kid&apos;s data</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { k: 'Yours, always', v: "Your kid's intake, logs, and conversations are your data. We don't sell it. We don't share it with advertisers, insurance, or schools." },
              { k: 'Deleted on request', v: 'One click and everything your family put into Plan B for PANS is gone, from the tracker, the chat, the aggregate library. No questions asked.' },
              { k: 'Never shared without consent', v: "Aggregate patterns (de-identified) help the next family's read, but only if you opt in. No consent, no contribution. Default is private." },
            ].map((c) => (
              <div key={c.k} style={{ borderTop: '1px solid var(--ink)', paddingTop: 18 }}>
                <p className="serif" style={{ fontSize: 'var(--t-h3)', fontWeight: 400, letterSpacing: '-0.01em', color: 'var(--teal)', fontStyle: 'italic', marginBottom: 10 }}>{c.k}</p>
                <p style={{ fontSize: 'var(--t-small)', lineHeight: 1.75, color: 'var(--ink-soft)', fontWeight: 300 }}>{c.v}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--sand-dark)', textAlign: 'center', marginTop: 28, fontStyle: 'italic' }}>
            Read the full <a href="https://app.planbforpans.com/privacy" style={{ color: 'var(--teal)', textDecoration: 'underline' }}>privacy policy</a>.
          </p>
        </div>
      </section>

      {/* The true totals (PR #36); becomes the tracking map on its own once the app says map_public. */}
      {MAP_PUBLIC ? <TrackingMap fig="Fig. 08" /> : <FoundingTotals />}
    </main>
  )
}
