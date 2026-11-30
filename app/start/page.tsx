import type { Metadata } from 'next'
import CaseReviewVoices from '../_components/CaseReviewVoices'
import TrackReward from '../_components/TrackReward'
import StepRail, { StepLabel, StepNext } from '../_components/StepRail'
import { LADDER_LINE } from '../_components/ShareLadder'
import PlanBTrack from '../_components/PlanBTrack'

// REWRITTEN 2 Oct 2026. The old /start taught people about PANS protocols —
// antibiotics, panels, the Field Guide — and never once said what Plan B does
// or asked anyone to sign up. Rachel: "It says start here but when people go
// here they know nothing about what Plan B for PANS does."
//
// The actual offer, in her words: a free synthesis to help you understand your
// child's drivers. Upload labs, Minta reads everything, you get back the drivers,
// a plan, and a comprehensive list of bloodwork to run. Run it, upload the
// results, get a suggested plan. If the AI missed something, or you want a
// person, book a Case Review — and she only has time for a handful a week.

export const metadata: Metadata = {
  title: 'Start Here — Plan B for PANS',
  description:
    'Plan B for PANS, step by step: what Plan B is, Minta and your free Synthesis, the nightly tracker, what tracking unlocks, and the Case Review. Free, from a non-profit.',
}

const ink = 'var(--ink)'
const teal = 'var(--teal)'
const soft = 'var(--sand-dark)'
const sand = 'var(--sand)'
const APP = 'https://app.planbforpans.com'

const MINTA_STEPS = [
  {
    title: 'Upload everything you have',
    body: 'Every lab and doctor’s note, old ones too, and especially the results you were told were normal. Phone photos are fine. No limit, no charge.',
  },
  {
    title: 'Tell us the story',
    body: 'When things changed, what your child was like before, what illnesses came first, what you’ve tried. This is what makes the labs mean something.',
  },
  {
    title: 'Get your Synthesis, free',
    body: 'Minta reads all of it together and writes it up: what the results show, what may be driving the symptoms, and the tests still worth running, each with its insurance code.',
  },
]

const h2 = { fontFamily: 'var(--font-cormorant)', fontWeight: 300, fontSize: 'clamp(30px,5vw,48px)', lineHeight: 1.02, letterSpacing: '-0.022em', margin: '0 0 22px' } as const
const lede = { fontSize: 18, lineHeight: 1.7, color: soft, maxWidth: 620, margin: '0 0 16px' } as const
const pad = 'clamp(80px,10vw,136px) 24px'

// Reordered 2026-11-29 (Rachel): "every feature introduced IN ORDER… keep it
// deliberate… step by step." 1 Plan B · 2 Minta · 3 behaviors are symptoms /
// the tracker · 4 rewards · 5 the Case Review. One idea per step; only step 1
// carries the main signup button.
export default function StartHere() {
  return (
    <main style={{ background: 'var(--cream)', color: ink }}>
      <StepRail />

      {/* STEP 1 — What Plan B is */}
      <section id="step-1" style={{ padding: 'clamp(56px,9vw,104px) 24px clamp(64px,9vw,110px)', textAlign: 'center', borderBottom: `1px solid ${sand}` }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <StepLabel n={1} center />
          <h1 style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300, fontSize: 'clamp(34px,6.4vw,58px)', lineHeight: 1.0, letterSpacing: '-0.026em', margin: '0 0 22px' }}>
            Start here. <em style={{ color: teal, fontStyle: 'italic' }}>One step at a time.</em>
          </h1>
          <p style={{ fontSize: 19, lineHeight: 1.7, color: soft, maxWidth: 620, margin: '0 auto 14px' }}>
            Plan B for PANS is a free non-profit, built by a mother whose own three children have PANS. The
            standard protocol cured her daughter. It did nothing for her son. Plan B is for the families the
            protocol hasn&rsquo;t gotten all the way better.
          </p>
          <p style={{ fontSize: 19, lineHeight: 1.7, color: soft, maxWidth: 620, margin: '0 auto 30px' }}>
            We&rsquo;re not doctors. Everything we give you is made to take to yours.
          </p>
          <a href={`${APP}/signup`} rel="noopener" style={{ display: 'inline-block', background: teal, color: '#FFFFFF', fontSize: 17, fontWeight: 700, padding: '16px 38px', borderRadius: 2, textDecoration: 'none' }}>
            Start free →
          </a>
          <div><StepNext from={1} /></div>
        </div>
      </section>

      {/* STEP 2 — Minta, and the free Synthesis she writes from the labs */}
      <section id="step-2" style={{ padding: pad, borderBottom: `1px solid ${sand}` }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <StepLabel n={2} />
          <h2 style={h2}>Meet Minta. <em style={{ color: teal, fontStyle: 'italic' }}>She reads everything.</em></h2>
          <p style={lede}>
            Minta is Plan B&rsquo;s AI helper. Ask her anything, any time, in your own words. And she writes your
            child&rsquo;s free Synthesis, in three steps:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 26 }}>
            {MINTA_STEPS.map((s, i) => (
              <div key={s.title} style={{ display: 'flex', gap: 'clamp(16px,3vw,34px)', alignItems: 'flex-start', borderTop: `1px solid ${sand}`, padding: 'clamp(18px,3vw,24px) 0' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', color: 'var(--mute)', lineHeight: 1.9, flexShrink: 0, width: 28 }}>{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span style={{ display: 'block', fontFamily: 'var(--font-cormorant)', fontWeight: 300, fontSize: 'clamp(23px,3.2vw,30px)', letterSpacing: '-0.02em', color: ink, margin: '0 0 8px', lineHeight: 1.08 }}>{s.title}</span>
                  <span style={{ display: 'block', fontSize: 15.5, color: soft, lineHeight: 1.75, maxWidth: 600 }}>{s.body}</span>
                </span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 15.5, lineHeight: 1.75, color: soft, margin: '18px 0 0' }}>
            Run the tests, upload the results, and the picture sharpens into a suggested plan.{' '}
            <a href="/sample-synthesis" className="link-sweep" style={{ color: teal }}>See a sample Synthesis &rarr;</a>
          </p>
          <StepNext from={2} />
        </div>
      </section>

      {/* STEP 3 — behaviors are symptoms: the tracker (approved copy) */}
      <TrackReward part="tracker" step={3} next from="start-track7" />

      {/* STEP 4 — the rewards */}
      <TrackReward part="rewards" step={4} from="start-track7-rewards" />
      <section style={{ padding: `0 24px clamp(64px,9vw,110px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', borderTop: `1px solid ${sand}`, paddingTop: 22 }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: teal, margin: '0 0 10px' }}>And when you share Plan B</p>
          <p style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(21px,2.8vw,27px)', lineHeight: 1.35, color: ink, margin: '0 0 12px', maxWidth: 820 }}>{LADDER_LINE}</p>
          <a href="/share" className="link-sweep" style={{ color: teal, fontSize: 15.5 }}>How sharing works &rarr;</a>
          <div><StepNext from={4} /></div>
        </div>
      </section>

      {/* STEP 5 — the Case Review. Confident, not hedged. */}
      <section id="step-5" style={{ background: teal, color: '#FFFFFF', padding: 'clamp(64px,9vw,110px) 24px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#cfe3e0', margin: '0 0 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <b style={{ display: 'inline-grid', placeItems: 'center', width: 28, height: 28, borderRadius: '50%', border: '1px solid #cfe3e0', fontWeight: 500, letterSpacing: 0, fontSize: 12 }}>5</b>
            The Case Review &middot; Step 5 of 5
          </p>
          <h2 style={{ ...h2, color: '#FFFFFF' }}>
            The free tools get you started. <em style={{ fontStyle: 'italic' }}>The Case Review gets you to the bottom of it.</em>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.72, color: '#e6f0ee', margin: '0 0 16px' }}>
            Rachel goes through your child&rsquo;s entire record herself, birth to now. She built the system behind
            every Synthesis, so she catches what it missed and sets it right.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.72, color: '#e6f0ee', margin: '0 0 16px' }}>
            Together you work out the triggers and the order of operations: what to do first, what can wait,
            and what could make things worse if done too early. You leave with the testing to run, coded for
            insurance.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.72, color: '#FFFFFF', margin: '0 0 26px', fontWeight: 600 }}>
            She does a handful a week.
          </p>
          <a href="/packages" style={{ display: 'inline-block', background: '#FFFFFF', color: teal, fontSize: 16, fontWeight: 700, padding: '14px 32px', borderRadius: 2, textDecoration: 'none' }}>
            See what a Case Review is →
          </a>
        </div>
      </section>

      {/* The whole journey, one station at a time (Rachel, 2026-11-29) */}
      <PlanBTrack />

      {/* Close — the signup, repeated softly */}
      <section style={{ padding: 'clamp(56px,8vw,90px) 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300, fontSize: 'clamp(22px,3.8vw,32px)', color: ink, lineHeight: 1.3, margin: '0 0 18px' }}>
            Start with step one. <em style={{ color: teal, fontStyle: 'italic' }}>Each step opens the next.</em>
          </p>
          <a href={`${APP}/signup`} rel="noopener" className="link-sweep" style={{ color: teal, fontSize: 17, fontWeight: 600 }}>
            Start free &rarr;
          </a>
        </div>
      </section>
      <CaseReviewVoices />
    </main>
  )
}
