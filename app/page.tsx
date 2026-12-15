'use client'

import { useEffect } from 'react'
import { VOICES } from './_components/voices'
import StepRail, { StepStyles } from './_components/StepRail'
import { HERO_HEAD, HERO_LINE, TRACKER_START } from '@/lib/plan-b-order'
import PlanBTrack from './_components/PlanBTrack'
import HomeSteps, { HOME_CSS } from './_components/HomeSteps'

// HOMEPAGE (Rachel, 2026-12-14: "It's all about Minta and getting the tests we want", and "troubleshooting with her").
// Her standing rule: streamlined, one idea per section. Hero + the five steps + the Plan B track + three reviews + footer.
//   hero: the cover, her headline (HERO_HEAD), troubleshooting with Minta (HERO_LINE), one button
//   -> five steps (lib/plan-b-order.ts): sign up, add labs, the tests still needed, troubleshoot with Minta, track
//   -> the Plan B track (the five stops on one line, the quiet $20 Synthesis line, then the calm Case Review band:
//      Rachel 2026-12-15, "make the case review more prominent"; visible, still not a step, no urgency)
//   -> three parents' words -> the footer (SiteChrome).
// The podcast apply strip, Meet Minta and the totals left the homepage: Minta is introduced in the hero and step 4,
// the podcast lives on /podcast and /case-review.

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
          <p className="eyebrow rise delay-3" style={{ marginBottom: 18 }}>Minta &middot; a PANS medical detective, up at 3 AM</p>
          <h1 className="rise delay-3 cover-thesis">{HERO_HEAD}</h1>
          <p className="cover-dek cover-thesis-line rise delay-4">{HERO_LINE}</p>
          <div className="rise delay-5">
            <a href={`${TRACKER_START}&from=home-hero`} rel="noopener" className="cta-teal">Sign up free</a>
          </div>
          <p className="cover-creds rise delay-5">Free &middot; A nonprofit for PANS, PANDAS &amp; autism families</p>
        </div>
      </section>

      <HomeSteps from="home" />

      <PlanBTrack fig="The Plan B track" caseReview />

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
    </main>
  )
}
