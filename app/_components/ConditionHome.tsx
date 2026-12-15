'use client'

// The homepage's layout and visual system for each condition page (Rachel, 2026-11-26: "Use the same format
// as planbforpans, just swap out the PANS stuff." / "All websites should be the same color as Plan B for PANS.")
// Same order as app/page.tsx: cover, monitor, Case Review voices, then the condition figures, how it works +
// care path, tracker, the research band, Minta, voices. The site header and footer come from the layout.
import { useEffect, Fragment } from 'react'
import { VOICES } from './voices'
import { CaseReviewLong } from './CaseReviewVoices'
import PlanBTrack from './PlanBTrack'
import { POSITIONING } from '@/lib/plan-b-order'
import { LADDER_LINE } from '@/lib/pathfinder-ladder'
import TrackReward from './TrackReward'
import { CONDITIONS, type ConditionKey } from './conditions'
import { FiguresStyle, StrepConnection, EarlySigns, BugPersonalities } from './ConditionFigures'
import { DepthStyle, SelfCheck, Compare, Mechanism, DoctorReplies, Research, Faq } from './ConditionDepth'
import { RootCause, RachelClose } from './RootCause'

const APP = 'https://app.planbforpans.com'

const STREP_ON: Record<ConditionKey, string[]> = {
  ocd: ['Worries that won’t let go', 'Tics'],
  arfid: ['Food refusal'],
  adhd: ['Focus falling apart'],
  constipation: ['Constipation'],
}

const CSS = `
.tx { width: 100%; border-collapse: collapse; margin-top: 8px; }
.tx td { border-top: 1px solid var(--sand); padding: 16px 14px 16px 0; vertical-align: top; font-size:var(--t-body); line-height: 1.6; color: var(--ink-soft); }
.tx td:first-child { width: 38%; color: var(--ink); font-family: var(--font-display); font-size:var(--t-h3); line-height: 1.3; }
.tx code { display: block; font-family: var(--font-mono); font-size:var(--t-label); color: var(--sand-dark); margin-top: 4px; }
.cx-note { border-inline-start: 3px solid var(--teal); padding: 6px 0 6px 16px; margin: 22px 0 0; font-size:var(--t-body); color: var(--ink-soft); max-width: 780px; }
.cx-warn { border: 1px solid var(--ink); background: var(--cream-light); padding: 14px 18px; margin: 18px 0 0; font-size:var(--t-body); color: var(--ink); max-width: 780px; }
.cx-reads { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
.cx-reads a { display: block; border: 1px solid var(--sand); background: var(--cream-light); padding: 18px; text-decoration: none; color: var(--ink); transition: border-color .2s; }
.cx-reads a:hover { border-color: var(--teal); }
.cx-reads b { display: block; font-family: var(--font-display); font-weight: 500; font-size:var(--t-h3); line-height: 1.2; margin: 6px 0; }
.cx-reads span { font-size:var(--t-small); color: var(--ink-soft); }
@media (max-width: 760px) { .tx td { display: block; width: auto !important; padding: 4px 0; } .tx td:first-child { padding-top: 16px; } .tx td + td { border-top: 0; padding-bottom: 16px; } }
`

export default function ConditionHome({ k }: { k: ConditionKey }) {
  const c = CONDITIONS[k]
  const from = `?from=${k}`

  useEffect(() => {
    if (typeof window === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.14, rootMargin: '-40px 0px' },
    )
    document.querySelectorAll('.reveal, .reveal-stagger').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main style={{ background: 'var(--cream)' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <FiguresStyle />
      <DepthStyle />

      <section className="cover">
        <div className="cover-top">
          <span>{c.issue}</span>
          <span className="cover-top-mid">A non-profit research lab</span>
          <span>No. 01 &middot; Free for families</span>
        </div>
        <div className="cover-stage">
          <div className="cover-field" aria-hidden="true" />
          <p className="cover-mast" aria-hidden="true">Plan B<span className="mast-for">for {c.name}</span></p>
          <div className="cover-kid fade delay-2">
            <img src={c.kid.src} alt={c.kid.alt} width={c.kid.w} height={c.kid.h} fetchPriority="high" />
            <span className="scan" aria-hidden="true" />
            {c.pins.map((p, i) => (
              <span key={p.t} className="datapoint" style={{ top: p.top, left: p.left, animationDelay: `${1.6 + i * 0.5}s` }}><i />{p.t}</span>
            ))}
          </div>
          <svg className="trace" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 L300 50 L330 50 L345 18 L360 72 L372 40 L385 50 L620 50 L640 50 L652 30 L664 64 L676 50 L1200 50" />
          </svg>
          <div className="cover-lines cover-left rise delay-3">
            <p className="cl-kicker">Fig. 01</p>
            <p className="cl-big"><em>Talk to Minta tonight.</em></p>
            <p className="cl-small">She remembers everything about your child, and tells you which tests to get, free.</p>
          </div>
        </div>

        <div className="cover-promise">
          <h1 className="rise delay-3">{c.h1[0]}<em>{c.h1[1]}</em>{c.h1[2]}<em>{c.h1[3]}</em>{c.h1[4]}</h1>
          <p className="cover-dek rise delay-4">{c.dek} <strong>Often it&rsquo;s the same pattern as PANS, just quieter.</strong></p>
          <div className="rise delay-5" style={{ display: 'flex', gap: 26, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            <a href={`${APP}/signup${from}&next=/tracker`} rel="noopener" className="cta-teal">Sign up free</a>
            <a href="#how" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>How it works &darr;</a>
          </div>
          <p className="rise delay-5 cover-creds" style={{ fontStyle: 'normal', color: 'var(--ink)' }}>{POSITIONING}</p>
          <p className="rise delay-5 cover-creds">We&apos;re not doctors. Everything we give you is made to take to yours.</p>
        </div>
      </section>

      <div className="monitor" aria-hidden="true">
        <span className="monitor-live"><i />Live</span>
        <div className="monitor-track">
          <div className="marquee-track monitor-run">
            {[0, 1].map((n) => (
              <Fragment key={n}>
                {c.monitor.map((t) => <span key={t + n} className="mon-item">{t}</span>)}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      <RootCause c={c} />

      <TrackReward from={`${k}-track7`} />


      <StrepConnection fig="Fig. 02" signs={STREP_ON[k]} />
      <SelfCheck fig="Fig. 03" c={c} />
      <EarlySigns fig="Fig. 04" current={c.signs} lead={c.lead} />
      <Compare fig="Fig. 05" c={c} />
      <Mechanism fig="Fig. 06" c={c} />
      <BugPersonalities fig="Fig. 07" order={c.bugs} hot={c.hot} hotLabel={c.hotLabel} notes={c.bugNotes} />

      <section className="fx reveal" aria-label="The tests">
        <div className="fx-in">
          <div className="fx-head"><p className="fx-fig">Fig. 08 &middot; The tests</p><p className="fx-by">Bring this list to your doctor</p></div>
          <h2 className="fx-title">What to ask for, <em>and why.</em></h2>
          <p className="fx-p">Start with the strep and Mycoplasma tests above. Then these.</p>
          <table className="tx"><tbody>
            {c.tests.map(([n, code, why]) => <tr key={n}><td>{n}{code && <code>{code}</code>}</td><td>{why}</td></tr>)}
          </tbody></table>
          {c.testsNote && <p className="cx-note">{c.testsNote}</p>}
          {c.warn && <p className="cx-warn"><b>{c.warn.split(',')[0]},</b>{c.warn.slice(c.warn.indexOf(',') + 1)}</p>}
          <p style={{ margin: '14px 0 0' }}><a className="fx-link" href="/labs">Add your child&rsquo;s labs and Minta makes your own list, free →</a> &nbsp; <a className="fx-link" href="/tests">Every test, with costs →</a></p>
        </div>
      </section>

      <DoctorReplies fig="Fig. 09" c={c} />

      <PlanBTrack id="how" fig={`How families use Plan B for ${c.name}`} />

      <section style={{ padding: 'clamp(56px,8vw,96px) 24px', background: 'var(--cream-light)', color: 'var(--ink)', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)' }}>
        <div className="pb-container" style={{ maxWidth: 780, margin: '0 auto', textAlign: 'center' }}>
          <p className="eyebrow" style={{ margin: '0 0 24px' }}>
            We are the research
          </p>
          <p className="serif" style={{ fontSize: 'var(--t-h2)', lineHeight: 1.12, margin: '0 0 24px' }}>
            The more families track, <em>the more we learn.</em>
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 8px' }}>
            Much is still unknown about how infections and the immune system change a child&apos;s brain.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: '0 0 24px' }}>
            Every family that tracks helps us find what makes symptoms rise and fall, and the way out.
          </p>
          <p style={{ fontSize: 'var(--t-small)', lineHeight: 1.6, color: 'var(--ink-soft)', margin: '0 0 24px' }}>
            {LADDER_LINE}
          </p>
          <p className="serif" style={{ fontSize: 'var(--t-h3)', fontStyle: 'italic', color: 'var(--teal)', margin: 0 }}>
            Together we get out.
          </p>
        </div>
      </section>

      <Research fig="Fig. 12" c={c} />

      <section aria-label="Try Minta" style={{ padding: 'clamp(72px, 10vw, 120px) 24px', background: 'var(--cream-light)', borderBottom: '1px solid var(--rule)', position: 'relative', overflow: 'hidden' }}>
        <div className="bloom-float" style={{ position: 'absolute', top: -180, right: -160, width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle, rgba(31,107,107,0.10) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="pb-container reveal" style={{ maxWidth: 900, textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p className="eyebrow" style={{ color: 'var(--teal)', fontWeight: 600, marginBottom: 22 }}>Troubleshoot with Minta &middot; Free to start &middot; Any hour</p>
          <h2 className="serif" style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.022em', lineHeight: 1.05, margin: '0 0 24px', color: 'var(--ink)' }}>
            Ask Minta <em style={{ color: 'var(--teal)', fontStyle: 'italic', fontWeight: 400 }}>anything.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', fontWeight: 300, maxWidth: 680, margin: '0 auto 44px' }}>{c.minta}</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href={`${APP}/ask${from}&q=${encodeURIComponent(c.mintaQ)}`} rel="noopener" className="cta-teal" style={{ textDecoration: 'none', display: 'inline-block' }}>Ask Minta about your child&rsquo;s {c.name === 'Constipation' ? 'constipation' : c.name} &rarr;</a>
            <a href={`${APP}/try${from}`} rel="noopener" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)', alignSelf: 'center' }}>Or ask anything &rarr;</a>
          </div>
          <p style={{ marginTop: 26, fontSize: 'var(--t-small)', color: 'var(--sand-dark)', fontStyle: 'italic', lineHeight: 1.6 }}>Minta is an AI and can be wrong. Plan B is not a doctor and this isn&rsquo;t medical advice. In an emergency, call 911 or 988.</p>
          <p style={{ marginTop: 10, fontSize: 'var(--t-small)' }}><a href="/minta" style={{ color: 'var(--teal)', textDecoration: 'underline', textUnderlineOffset: 4 }}>Who is Minta? &rarr;</a></p>
        </div>
      </section>

      <Faq fig="Fig. 13" c={c} />

      <section className="fx reveal" aria-label="From the Field Guide" style={{ paddingBottom: 'clamp(56px, 7vw, 96px)' }}>
        <div className="fx-in">
          <div className="fx-head"><p className="fx-fig">From the Field Guide</p><p className="fx-by">Read more</p></div>
          <div className="cx-reads">
            {c.reads.map(([href, t, d]) => <a key={href} href={href}><span className="fx-tag">Guide</span><b>{t}</b><span>{d}</span></a>)}
          </div>
        </div>
      </section>

      <CaseReviewLong />

      <section className="voices reveal">
        <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 14 }}>In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
        <div className="voices-row">
          <div className="voices-run">
            {[0, 1].map((n) => (
              <Fragment key={n}>
                {VOICES.filter((_, i) => ![0, 1, 3].includes(i)).map((v) => (
                  <figure key={v.quote + n} className="voice" aria-hidden={n === 1 || undefined} data-dup={n === 1 ? '' : undefined}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {c.root && <RachelClose />}
    </main>
  )
}
