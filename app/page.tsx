'use client'

import { useEffect, useRef, useState, Fragment } from 'react'
import BucketSection from './_components/BucketSection'
import { VOICES } from './_components/voices'
import { CaseReviewLong } from './_components/CaseReviewVoices'
import WelcomeVideo from './_components/WelcomeVideo'
import CarePath from './_components/CarePath'
import Manifesto from './_components/Manifesto'
import TrackReward from './_components/TrackReward'
import ShareLadder from './_components/ShareLadder'
import NonspeakerBanner from './_components/NonspeakerBanner'
import Testimonials from './_components/Testimonials'
import StepRail, { StepLabel, StepNext } from './_components/StepRail'
import PlanBTrack from './_components/PlanBTrack'

export default function Home() {
  const revealRef = useRef<HTMLElement | null>(null)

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
    <main ref={revealRef} style={{ background: 'var(--cream)' }}>
      <WelcomeVideo />
      {/* HERO — the cover (Oct 13 2026). Rachel: "lean more into Vogue",
          "black is too hard", "clean like Goop tied with medical vibes".
          A magazine cover: giant masthead, the child overlapping it the way a
          cover model does, cover lines either side, then the promise. */}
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
            <p className="cl-big"><em>See the whole picture.</em></p>
            <p className="cl-small">One integrated read of every lab, every doctor&apos;s note, every year of the story.</p>
          </div>
        </div>

        <div className="cover-promise">
          <h1 className="rise delay-3">
            See the <em>whole picture</em> of your child&apos;s PANS &mdash; and the <em>next step</em> to take to their doctor.
          </h1>
          <div className="rise delay-5" style={{ display: 'flex', gap: 26, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            <a href="https://app.planbforpans.com/signup" rel="noopener" className="cta-teal">Start your free Synthesis</a>
            <a href="#step-1" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>How it works, step by step &darr;</a>
          </div>
          <p className="rise delay-5 cover-creds">We&apos;re not doctors. Everything we give you is made to take to yours.</p>
        </div>
      </section>

      <NonspeakerBanner />

      {/* Patient-monitor strip — medical flair (Oct 13). Illustrative readings. */}
      <div className="monitor" aria-hidden="true">
        <span className="monitor-live"><i />Live</span>
        <div className="monitor-track">
          <div className="marquee-track monitor-run">
            {[0, 1].map((k) => (
              <Fragment key={k}>
                {["ASO 412 IU/mL ▲", "Anti-DNase B 680 ▲", "OCD 7/10 ▼", "Rage 3/10 ▼", "Tics 2/10 ▼", "Food refusals 1", "Sleep 7.2 h ▲", "Nights tracked 14", "Labs read 200", "Pattern found: 1"].map((t) => <span key={t + k} className="mon-item">{t}</span>)}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* THE FIVE STEPS (Rachel, 2026-11-29): "every feature introduced IN ORDER",
          "keep it deliberate… step by step". Plan B → Minta → the tracker
          (behaviors are symptoms) → rewards → the Case Review. One idea per
          step, each ends with a gentle Next. Only step 1 carries the main
          signup button; later steps repeat it softly. */}
      <StepRail />

      {/* STEP 1 — What Plan B is. The thesis (2 Oct 2026): the protocol is a
          miracle when it works; Plan B is for the families it fails. */}
      <section id="step-1" style={{ padding: 'clamp(80px,10vw,140px) 24px', background: 'var(--cream-light)', color: 'var(--ink)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="pb-container reveal" style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <StepLabel n={1} center />
          <h2 className="serif" style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.022em', lineHeight: 1.05, margin: '0 0 28px', color: 'var(--ink)' }}>
            A non-profit research lab, <em style={{ color: 'var(--teal)' }}>free for families.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 8px' }}>
            PANS has a protocol. When it works, it&apos;s a miracle.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 24px' }}>
            It cured my daughter. It did nothing for my son.
          </p>
          <p className="serif" style={{ fontSize: 'var(--t-h3)', fontStyle: 'italic', color: 'var(--teal)', margin: '0 0 24px' }}>
            Plan B for PANS is for the second group.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', maxWidth: 600, margin: '0 auto 34px' }}>
            We help you see your child&apos;s whole story in one place, follow it night by night, and learn from
            what other families are finding. We&apos;re not doctors. Everything we give you is made to take to yours.
          </p>
          <a href="https://app.planbforpans.com/signup" rel="noopener" className="cta-teal">Start free</a>
          <p style={{ marginTop: 22 }}>
            <a href="/method" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>See how the Plan B Method works &rarr;</a>
          </p>
          <div><StepNext from={1} /></div>
        </div>
      </section>

      {/* STEP 2 — Minta. The free Synthesis lives here: it is Minta reading the labs. */}
      <section
        id="step-2"
        aria-label="Meet Minta"
        style={{
          padding: 'clamp(80px, 10vw, 140px) 24px',
          background: 'var(--cream)',
          borderBottom: '1px solid var(--rule)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          className="bloom-float"
          style={{
            position: 'absolute',
            top: -180,
            right: -160,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(31,107,107,0.10) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div className="pb-container reveal" style={{ maxWidth: 780, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <StepLabel n={2} center />
          <h2 className="serif" style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.022em', lineHeight: 1.05, margin: '0 0 24px', color: 'var(--ink)' }}>
            Meet Minta. <em style={{ color: 'var(--teal)', fontStyle: 'italic', fontWeight: 400 }}>Ask her anything.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', fontWeight: 300, maxWidth: 640, margin: '0 auto 18px' }}>
            Minta is Plan B&apos;s AI helper. Ask her about a symptom, a test, or a treatment you keep hearing
            about, in your own words, and get a straight, plain-English answer.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', fontWeight: 300, maxWidth: 640, margin: '0 auto 34px' }}>
            Share your child&apos;s labs and story, and Minta reads it all together and writes your free
            Synthesis: what may be driving the symptoms, and the tests still missing, coded for your doctor.
          </p>
          <div style={{ display: 'flex', gap: '12px 28px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
            <a href="https://app.planbforpans.com/try" rel="noopener" className="link-sweep" style={{ color: 'var(--teal)', fontWeight: 600 }}>Ask Minta now, no sign-up &rarr;</a>
            <a href="/sample-synthesis" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>See a sample Synthesis &rarr;</a>
            <a href="/minta" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Who is Minta? &rarr;</a>
          </div>
          <div><StepNext from={2} /></div>
        </div>
      </section>

      {/* STEP 3 — the tracker, introduced by the idea that behaviors ARE symptoms
          (approved copy, 2026-11-29). The phone shows it, not describes it. */}
      <TrackReward
        part="tracker"
        step={3}
        next
        from="home-track7"
        aside={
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
        }
      />

      {/* STEP 4 — the rewards: 7 nights → first pattern + behind the scenes;
          keep tracking to keep access; then the referral ladder. */}
      <TrackReward part="rewards" step={4} from="home-track7-rewards" />
      <ShareLadder fig="Step 4" />
      <div style={{ padding: '0 24px clamp(64px,8vw,100px)', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}><StepNext from={4} /></div>
      </div>

      {/* STEP 5 — the Case Review. Confident, not hedged (Rachel, 2026-11-29). */}
      <section id="step-5" style={{ padding: 'clamp(80px,10vw,140px) 24px', background: 'var(--cream-light)', color: 'var(--ink)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="pb-container reveal" style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <StepLabel n={5} center />
          <h2 className="serif" style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.022em', lineHeight: 1.05, margin: '0 0 28px', color: 'var(--ink)' }}>
            The free tools get you started. <em style={{ color: 'var(--teal)' }}>The Case Review gets you to the bottom of it.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', maxWidth: 620, margin: '0 auto 18px' }}>
            Rachel goes through your child&apos;s whole record herself, birth to now. She built the system behind
            every Synthesis, so she catches what it missed and sets it right.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', maxWidth: 620, margin: '0 auto 34px' }}>
            You leave with the order of operations: what to do first, what can wait, and the testing to run,
            coded for insurance.
          </p>
          <div style={{ display: 'flex', gap: '12px 28px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
            <a href="/case-review" className="link-sweep" style={{ color: 'var(--teal)', fontWeight: 600 }}>What a Case Review is &rarr;</a>
            <a href="https://app.planbforpans.com/signup" rel="noopener" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Or start free &rarr;</a>
          </div>
        </div>
      </section>

      {/* THE PLAN B TRACK (Rachel, 2026-11-29): the whole journey, one station at a time. */}
      <PlanBTrack />

      {/* Rachel, 2026-11-17: "put more case reviews on the main webpage" — the full letter from one mother. */}
      <CaseReviewLong />

      {/* Unsolicited family testimonials (anonymized) */}
      {/* PARENT VOICES — Oct 13 2026. Rachel: "pull up all the quotes from my
          email and use them all… also from reviews." Verbatim; see voices.ts. */}
      <section className="voices reveal">
        <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 14 }}>In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
        {[0].map((row) => (
          <div key={row} className="voices-row">
            <div className={`voices-run ${row ? 'rev' : ''}`}>
              {[0, 1].map((k) => (
                <Fragment key={k}>
                  {/* k=1 is the seamless-loop copy — hidden from AT and crawlers */}
                  {VOICES.filter((_, i) => ![0, 1, 3].includes(i)).map((v) => (
                    <figure key={v.quote + k} className="voice" aria-hidden={k === 1 || undefined} data-dup={k === 1 ? '' : undefined}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
                  ))}
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </section>


      {/* Rachel, 2026-11-29: "Add them all" — the reviews block, initials only. */}
      <Testimonials />

      {/* THE CARE PATH — moved below the five steps (2026-11-29): biology first, then whatever helps. */}
      <section className="how reveal" id="how">
        <div className="how-in">
          <CarePath fig="Fig. 03" />
        </div>
      </section>

      {/* WE ARE THE RESEARCH (Rachel, 2026-11-26). */}
      <Manifesto fig="Fig. 04" />

      {/* BUCKET — the total load */}
      <BucketSection />

      {/* PRIVACY PROMISE — three lines */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--paper)',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <div className="pb-container" style={{ maxWidth: 1080 }}>
          <p
            className="eyebrow"
            style={{ marginBottom: 28, textAlign: 'center' }}
          >
            Our promise on your kid&apos;s data
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {[
              {
                k: 'Yours, always',
                v: "Your kid's intake, logs, and conversations are your data. We don't sell it. We don't share it with advertisers, insurance, or schools.",
              },
              {
                k: 'Deleted on request',
                v: 'One click and everything your family put into Plan B for PANS is gone — from the tracker, the chat, the aggregate library. No questions asked.',
              },
              {
                k: 'Never shared without consent',
                v: "Aggregate patterns (de-identified) help the next family's read — but only if you opt in. No consent, no contribution. Default is private.",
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
                    fontSize: 'var(--t-h3)',
                    fontWeight: 400,
                    letterSpacing: '-0.01em',
                    color: 'var(--teal)',
                    fontStyle: 'italic',
                    marginBottom: 10,
                  }}
                >
                  {c.k}
                </p>
                <p
                  style={{
                    fontSize: 'var(--t-small)',
                    lineHeight: 1.75,
                    color: 'var(--ink-soft)',
                    fontWeight: 300,
                  }}
                >
                  {c.v}
                </p>
              </div>
            ))}
          </div>
          <p
            style={{
              fontSize: 'var(--t-small)',
              color: 'var(--sand-dark)',
              textAlign: 'center',
              marginTop: 28,
              fontStyle: 'italic',
            }}
          >
            Read the full{' '}
            <a
              href="https://app.planbforpans.com/privacy"
              style={{ color: 'var(--teal)', textDecoration: 'underline' }}
            >
              privacy policy
            </a>
            .
          </p>
        </div>
      </section>

      {/* EMAIL CAPTURE — stay in the loop */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--cream-light)',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <div className="pb-container" style={{ maxWidth: 680, textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            Stay in the loop
          </p>
          <h2
            className="serif"
            style={{
              fontSize: 'var(--t-h2)',
              fontWeight: 300,
              letterSpacing: '-0.018em',
              lineHeight: 1.1,
              marginBottom: 20,
              color: 'var(--ink)',
            }}
          >
            Not ready yet? <em style={{ color: 'var(--teal)' }}>Stay in touch.</em>
          </h2>
          <p
            style={{
              fontSize: 'var(--t-body)',
              lineHeight: 1.75,
              color: 'var(--ink-soft)',
              fontWeight: 300,
              marginBottom: 28,
              maxWidth: 520,
              margin: '0 auto 28px',
            }}
          >
            A monthly note on what we&apos;re learning across families, and what&apos;s emerging
            in PANS care. No spam. One-click unsubscribe.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* VOLUNTEER (Rachel, 2026-10-21: "share it on the website") */}
      <section style={{ padding: '72px 24px', background: 'var(--cream)' }}>
        <div className="pb-container" style={{ maxWidth: 760, textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            We need help
          </p>
          <h2
            className="serif"
            style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.018em', lineHeight: 1.1, marginBottom: 18, color: 'var(--ink)' }}
          >
            Volunteer with <em style={{ color: 'var(--teal)' }}>Plan B for PANS.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.75, color: 'var(--ink-soft)', fontWeight: 300, maxWidth: 580, margin: '0 auto 26px' }}>
            We&apos;re a very small nonprofit doing big work. Grants, software, design, outreach, research,
            clinical review, supporting other parents: tell us what you&apos;re good at and how much time you
            have. A few hours a month makes a real difference.
          </p>
          <a href="https://app.planbforpans.com/volunteer" rel="noopener" className="cta-teal">
            Apply to volunteer
          </a>
        </div>
      </section>

    </main>
  )
}

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    const subject = encodeURIComponent('Subscribe to Plan B for PANS updates')
    const body = encodeURIComponent(`Please add me to the Plan B for PANS mailing list: ${email.trim()}`)
    window.location.href = `mailto:rachel@planbforpans.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }
  if (submitted) {
    return (
      <p
        className="serif"
        style={{
          fontSize: 'var(--t-body)',
          fontStyle: 'italic',
          color: 'var(--teal)',
          fontWeight: 400,
        }}
      >
        Your email client just opened. Send that email and you&apos;re on the list.
      </p>
    )
  }
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        gap: 10,
        maxWidth: 440,
        margin: '0 auto',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        style={{
          flex: '1 1 220px',
          padding: '14px 16px',
          fontSize: 'var(--t-body)',
          border: '1px solid var(--sand)',
          borderRadius: 4,
          background: 'var(--paper)',
          color: 'var(--ink)',
          fontFamily: 'var(--font-inter)',
          outline: 'none',
        }}
      />
      <button
        type="submit"
        className="cta-teal"
        style={{ border: 'none', cursor: 'pointer', flexShrink: 0 }}
      >
        Subscribe →
      </button>
    </form>
  )
}

function InstallCard({ device, steps }: { device: string; steps: React.ReactNode[] }) {
  return (
    <div
      className="card-hover"
      style={{
        background: 'var(--paper)',
        border: '1px solid var(--sand)',
        borderRadius: 4,
        padding: 28,
      }}
    >
      <p className="eyebrow" style={{ marginBottom: 14 }}>
        {device}
      </p>
      <ol
        style={{
          fontFamily: 'var(--font-inter)',
          fontSize: 'var(--t-body)',
          color: 'var(--ink)',
          lineHeight: 1.9,
          paddingInlineStart: 22,
          margin: 0,
          fontWeight: 300,
        }}
      >
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  )
}
