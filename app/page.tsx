'use client'

import { useEffect } from 'react'
import { VOICES } from './_components/voices'
import WelcomeVideo from './_components/WelcomeVideo'
import IntroVideo from './_components/IntroVideo'
import StepRail, { StepStyles } from './_components/StepRail'
import FoundingTotals from './_components/FoundingTotals'
import { AlsoFree } from './_components/EverythingInPlanB'
import TogetherWeGetOut from './_components/TogetherWeGetOut'
import ApplyNow from './_components/ApplyNow'
import { HERO_LINE, POSITIONING, TRACKER_START } from '@/lib/plan-b-order'

// HOMEPAGE. Rachel, 2026-11-30: "Nothing that isn't deliberate and on task", and "it kind of says the
// same thing three times." Each idea has exactly one home:
//   hero (the cover she loves + her headline + what Plan B is, in one line + one button)
//   -> Meet Minta (2026-12-11, Rachel: "no one knows who minta is"; who she is, in Rachel's words, before anything she does)
//   -> "Plan B for PANS in two minutes" (the intro video, v6, 2026-12-01)
//   -> the four steps, in lib/plan-b-order.ts order: Minta, Synthesis, Labs, Hypothesis (the Case Review is a nav tab, not a step)
//   -> "Also free" (only the tools the steps don't explain)
//   -> "Together we get out" (the one place the research idea is explained)
//   -> Rachel's video -> three parents' words -> the totals and the last button -> slim footer.
// The overview list of the steps is now only the sticky step indicator (StepRail).

import HomeSteps, { HOME_CSS, MeetMinta } from './_components/HomeSteps'

const APP = 'https://app.planbforpans.com'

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
      <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />
      <StepStyles />
      <StepRail />

      {/* HERO: the magazine cover (Oct 13 2026, restored 2026-11-29: "Loved the other one"), Rachel's
          own headline under the masthead, one line on what Plan B is (free, for whom, what we do), one button. */}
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
          <p className="cover-dek cover-thesis-line rise delay-4">{HERO_LINE}</p>
          <div className="rise delay-5">
            <a href={`${TRACKER_START}&from=home-hero`} rel="noopener" className="cta-teal">Start free</a>
          </div>
        </div>
      </section>

      <MeetMinta from="home" />

      <IntroVideo />

      <HomeSteps from="home" />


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
