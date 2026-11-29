'use client'

import MethodSection from '../_components/MethodSection'
import { useReveal } from '../_components/hooks'
import { StoreBadges, WhatYouUnlock } from '../_components/GetTheApp'
import TrackReward from '../_components/TrackReward'


export default function TrackerPage() {
  const intro = useReveal()
  const close = useReveal()
  const example = useReveal()
  return (
    <main style={{ background: 'var(--cream)' }}>
      {/* Header */}
      <section
        style={{
          padding: '120px 24px 80px',
          borderBottom: '1px solid var(--rule)',
          background: 'var(--cream-light)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="bloom-float"
          style={{
            position: 'absolute',
            top: -180,
            right: -200,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(31,107,107,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          ref={intro}
          className="pb-container reveal"
          style={{ position: 'relative', zIndex: 1, maxWidth: 1080 }}
        >
          <p className="eyebrow" style={{ marginBottom: 22 }}>
            Daily tracker · What it actually does
          </p>
          <h1
            className="serif"
            style={{
              fontSize: 'clamp(48px, 8vw, 96px)',
              fontWeight: 300,
              letterSpacing: '-0.026em',
              lineHeight: 0.98,
              margin: 0,
              color: 'var(--ink)',
              maxWidth: 1000,
            }}
          >
            The log you wish <em style={{ color: 'var(--teal)' }}>you&apos;d been keeping.</em>
          </h1>
          <p
            style={{
              fontSize: 19,
              lineHeight: 1.7,
              color: 'var(--ink-soft)',
              fontWeight: 300,
              maxWidth: 720,
              marginTop: 28,
            }}
          >
            A PANS kid on a protocol generates more variables in a week than anyone can hold in
            their head. The tracker is how you stop guessing — and how Minta gets the signal
            it needs to tell you what&apos;s actually working.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 20,
              marginTop: 56,
            }}
          >
            {[
              {
                k: 'One tap',
                v: 'Log meds, symptoms, reactions in seconds. Works offline.',
              },
              {
                k: 'Weekly roll-up',
                v: 'Rate each symptom 0–10. Spot trends before they become crises.',
              },
              {
                k: 'Analysis on demand',
                v: 'Minta reads your full timeline and flags correlations you&apos;d miss.',
              },
              {
                k: 'Share-ready',
                v: 'Export clean timelines to take into any practitioner appointment.',
              },
            ].map((c) => (
              <div
                key={c.k}
                style={{
                  borderTop: '1px solid var(--ink)',
                  paddingTop: 18,
                }}
              >
                <p
                  className="serif"
                  style={{
                    fontSize: 24,
                    fontWeight: 400,
                    letterSpacing: '-0.01em',
                    color: 'var(--ink)',
                    marginBottom: 10,
                  }}
                >
                  {c.k}
                </p>
                <p
                  style={{
                    fontSize: 13.5,
                    color: 'var(--ink-soft)',
                    lineHeight: 1.7,
                    fontWeight: 300,
                  }}
                  dangerouslySetInnerHTML={{ __html: c.v }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrackReward from="tracker-track7" />

      {/* Method graphic — the 4-step visual already built */}
      <MethodSection />

      {/* The deeper story */}
      <section
        style={{
          padding: '120px 24px',
          background: 'var(--cream)',
        }}
      >
        <div
          ref={close}
          className="pb-container reveal"
          style={{ maxWidth: 960 }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.4fr',
              gap: 64,
              alignItems: 'start',
            }}
            className="tracker-deep"
          >
            <div>
              <p className="eyebrow" style={{ marginBottom: 20 }}>
                Why it matters
              </p>
              <h2
                className="serif"
                style={{
                  fontSize: 'clamp(34px, 5vw, 54px)',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  margin: 0,
                  color: 'var(--ink)',
                }}
              >
                What&apos;s helping? <em style={{ color: 'var(--teal)' }}>What isn&apos;t?</em>
              </h2>
            </div>
            <div>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.9,
                  color: 'var(--ink-soft)',
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                Track your child&apos;s symptoms: rage, OCD, food intake, constipation, sleep,
                whatever you&apos;re watching. Two minutes a night. Log what changed that day,
                too: a new supplement, a dose, a cold in the house.
              </p>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.9,
                  color: 'var(--ink-soft)',
                  fontWeight: 300,
                  marginTop: 18,
                }}
              >
                In a few weeks you can see what&apos;s working and what isn&apos;t, instead of
                guessing. And when things get worse, Minta looks at the nights with you and helps
                you troubleshoot what changed.
              </p>
              <p
                className="serif"
                style={{
                  fontSize: 24,
                  fontStyle: 'italic',
                  color: 'var(--ink)',
                  margin: '32px 0 0',
                  fontWeight: 400,
                  lineHeight: 1.3,
                  borderInlineStart: '3px solid var(--teal)',
                  paddingInlineStart: 22,
                }}
              >
                The log is the protocol.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE EXAMPLE — Rachel, Oct 28: the tracker page never showed what it
          looks like, or why it works. Same phone as the homepage, with the
          payoff spelled out. Illustrative, not a real child. */}
      <div ref={example} className="tracker-show reveal">
        <div className="tracker-in">
          <div className="phone" aria-hidden="true">
            <div className="phone-screen">
              <p className="ph-date">Tonight &middot; Tue</p>
              <p className="ph-title">How was today?</p>
              {[
                { k: 'Rage', v: 3, w: 30 },
                { k: 'OCD', v: 4, w: 40 },
                { k: 'Food', v: 6, w: 60 },
                { k: 'Sleep', v: 7, w: 70 },
              ].map((r, i) => (
                <div key={r.k} className="ph-row">
                  <span>{r.k}</span><b>{r.v}</b>
                  <div className="ph-track"><i style={{ ['--w' as string]: `${r.w}%`, animationDelay: `${0.3 + i * 0.25}s` }} /></div>
                </div>
              ))}
              <p className="ph-note">+ Started magnesium, 100 mg</p>
              <div className="ph-spark">{[8, 7, 8, 7, 8, 6, 7, 5, 5, 4, 4, 3, 3, 3].map((h, i) => <span key={i} style={{ height: `${h * 10}%`, animationDelay: `${1.4 + i * 0.05}s` }} />)}</div>
              <p className="ph-saved">Rage &middot; last 14 nights</p>
            </div>
          </div>
          <div className="tracker-copy">
            <p className="eyebrow" style={{ marginBottom: 14 }}>An example &middot; what it shows you</p>
            <h2>Two minutes a night. <em>Then the pattern shows up.</em></h2>
            <ul>
              <li><b>Every night:</b> rate rage, OCD, food, sleep, constipation &mdash; whatever you&apos;re watching.</li>
              <li><b>What changed that day:</b> a new supplement, a dose, a cold in the house.</li>
              <li><b>Two weeks later:</b> rage drifted down from 8 to 3 after the magnesium started &mdash; and Minta points it out, so you know what to keep.</li>
              <li><b>When it gets worse:</b> Minta looks back at the nights with you and helps you find what changed.</li>
            </ul>
            <p style={{ fontSize: 13, color: 'var(--sand-dark)', fontStyle: 'italic', margin: '0 0 22px' }}>An illustration, not a real child.</p>
            <a href="#install" className="cta-teal">Get the Plan B app</a>
          </div>
        </div>
      </div>

      {/* GET THE PLAN B APP (Rachel, 2026-11-28): the store listings replace the
          old add-to-home-screen walkthrough. id="install" keeps old links working. */}
      <section id="install" style={{ padding: 'clamp(56px, 7vw, 88px) 24px clamp(8px, 2vw, 20px)', background: 'var(--cream)', borderTop: '1px solid var(--rule)', scrollMarginTop: 90 }}>
        <div className="pb-container" style={{ maxWidth: 1200 }}>
          <p className="eyebrow" style={{ marginBottom: 16 }}>Get the Plan B app</p>
          <h2 className="serif" style={{ fontSize: 'clamp(30px, 4.6vw, 52px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.05, color: 'var(--ink)', margin: '0 0 14px' }}>
            On your phone, <em style={{ color: 'var(--teal)' }}>tonight.</em>
          </h2>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink-soft)', fontWeight: 300, margin: '0 0 26px', maxWidth: 640 }}>
            Free. Sign in with the same email, and your child&rsquo;s symptoms are already there.
          </p>
          <StoreBadges />
        </div>
      </section>
      <WhatYouUnlock />

      {/* CTA */}
      <section
        style={{
          padding: '100px 24px 120px',
          background: 'var(--cream-light)',
          borderTop: '1px solid var(--rule)',
          textAlign: 'center',
        }}
      >
        <div className="pb-container" style={{ maxWidth: 700 }}>
          <p className="eyebrow" style={{ marginBottom: 20 }}>
            Start free
          </p>
          <h2
            className="serif"
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 300,
              letterSpacing: '-0.02em',
              lineHeight: 1.05,
              marginBottom: 30,
              color: 'var(--ink)',
            }}
          >
            When the protocols fail,
            <br />
            <em style={{ color: 'var(--teal)' }}>this is your Plan B for PANS.</em>
          </h2>
          <a
            href="https://app.planbforpans.com/signup"
            rel="noopener"
            className="cta-teal"
            style={{ textDecoration: 'none' }}
          >
            Start tracking →
          </a>
        </div>
      </section>
    </main>
  )
}
