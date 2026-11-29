'use client'

import { useEffect, useRef, useState } from 'react'

// "We need to incentivize people to share and help us grow." (Rachel, 2026-11-29.)
// The referral ladder, drawn as one of the site's figures: a staircase on graph
// paper whose landings are the rewards, beside a numbered list of the rungs.
// Homepage shows the short lines; /share shows the long ones. Static on purpose:
// no counts, no API. The rungs match the app's referral tiers (5 / +5 / 15).

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'
export const SHARE_SIGN_IN = `${APP}/sign-in?next=%2Fshare`
export const SHARE_SIGNUP = `${APP}/signup`

export const LADDER_LINE = '1 family → 1,000 free Minta credits for you both · 5 → your free Case Review · every 5 more → give one · 15 → Ambassador.'

type Rung = { n: string; tag: string; title: string; short: string; long: string }

const RUNGS: Rung[] = [
  {
    n: '1',
    tag: '1 family',
    title: '1,000 free Minta credits, for you both',
    short: 'When a family joins with your link and logs their first real night of tracking.',
    long: 'When a family you invite signs up with your link and logs their first real night of tracking, you both get 1,000 free Minta credits. That is about three nightly calls with Minta, Plan B’s AI helper. No link handy? They can type your short code, or your name or email, at signup.',
  },
  {
    n: '5',
    tag: '5 families',
    title: 'Your Case Review, free',
    short: 'When five families you invited have their child’s Synthesis released. Normally $400.',
    long: 'When five families you invited have their child’s Synthesis released (Plan B’s plan for their child), your own Case Review with Rachel is free. It is normally $400. One free Case Review per family, ever.',
  },
  {
    n: '+5',
    tag: 'Every 5 more',
    title: 'Give one',
    short: 'A free Case Review you give to another family, or let Rachel choose.',
    long: 'Every five families after that, you get a gift: a free Case Review you give to another family. Or let Rachel choose a family who needs it.',
  },
  {
    n: '15',
    tag: '15 families',
    title: 'Plan B Ambassador',
    short: 'A badge, the Ambassadors’ call with Rachel, early access, and The Healing Bracelet.',
    long: 'A badge, the Ambassadors’ call with Rachel, early access to what we build next, and Rachel’s mother makes you The Healing Bracelet.',
  },
]

// The staircase: x = families who joined with your link (0-15), risers at 1, 5, 10, 15.
const FX = (f: number) => 40 + f * 25
const LAND = [
  { f: 1, y: 222, a: '1 family', b: '1,000 credits' },
  { f: 5, y: 170, a: '5', b: 'Your Case Review' },
  { f: 10, y: 112, a: '10', b: 'Give one' },
  { f: 15, y: 52, a: '15', b: 'Ambassador' },
]
const STAIR = `M${FX(0)} 264 ` + LAND.map((l, i) => `H${FX(l.f)} V${l.y}` + (i === LAND.length - 1 ? ` H${FX(16)}` : '')).join(' ')

export default function ShareLadder({
  fig = 'Fig. 06',
  long = false,
  cta = true,
  as = 'h2',
}: { fig?: string; long?: boolean; cta?: boolean; as?: 'h1' | 'h2' }) {
  const ref = useRef<HTMLElement | null>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const Heading = as
  return (
    <section ref={ref} className={`sl${on ? ' on' : ''}${long ? ' sl-long' : ''}`} id="share-plan-b" aria-labelledby="sl-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sl-in">
        <div className="sl-head"><p className="sl-fig">{`${fig} — Share Plan B`}</p><p className="sl-by">Every family who joins helps the next</p></div>
        <Heading className="sl-title" id="sl-title">Share Plan B. <em>Help the next family find us.</em></Heading>
        <p className="sl-sub">Most families find Plan B because another parent told them. When you pass it on, you both get something back.</p>
        <p className="sl-line">{LADDER_LINE}</p>

        <div className="sl-grid">
          <figure className="sl-plate">
            <div className="sl-plate-h"><span className="sl-k">Families who join with your link</span><span className="sl-ill">The ladder</span></div>
            <svg viewBox="0 0 452 306" direction="ltr" style={{ direction: 'ltr' }} role="img" aria-label="A staircase: one family brings Minta credits for you both, five a free Case Review, every five more a Case Review to give, fifteen makes you an Ambassador.">
              <defs>
                <pattern id="sl-grid" width="12.5" height="13" patternUnits="userSpaceOnUse"><path d="M12.5 0 H0 V13" fill="none" stroke="var(--sand-light)" strokeWidth="1" /></pattern>
              </defs>
              <rect x="40" y="20" width="400" height="244" fill="url(#sl-grid)" />
              <line x1="40" y1="264" x2="440" y2="264" stroke="var(--ink)" strokeWidth="1" />
              <line x1="40" y1="20" x2="40" y2="264" stroke="var(--ink)" strokeWidth="1" />
              {[0, 1, 5, 10, 15].map((f) => (
                <g key={f}>
                  <line x1={FX(f)} y1="264" x2={FX(f)} y2="269" stroke="var(--ink)" strokeWidth="1" />
                  <text x={FX(f)} y="284" textAnchor="middle" className="sl-tag">{String(f)}</text>
                </g>
              ))}
              <text x="40" y="302" className="sl-tag">Families →</text>
              <path className="sl-stair-fill" d={`${STAIR} V264 Z`} />
              <path className="sl-stair" d={STAIR} />
              {LAND.map((l, i) => {
                const x = FX(l.f), last = i === LAND.length - 1
                const tx = last ? FX(16) : x + 8
                return (
                  <g key={l.f} className="sl-land" style={{ transitionDelay: `${0.7 + i * 0.35}s` }}>
                    <circle cx={x} cy={l.y} r="8" fill="none" stroke="var(--teal)" strokeWidth="1.2" />
                    <circle cx={x} cy={l.y} r="3.4" fill="var(--teal)" />
                    <text x={tx} y={l.y - 24} textAnchor={last ? 'end' : 'start'} className="sl-tag" style={{ fill: 'var(--teal)' }}>{l.a}</text>
                    <text x={tx} y={l.y - 11} textAnchor={last ? 'end' : 'start'} className="sl-tag sl-tag-ink">{l.b}</text>
                  </g>
                )
              })}
              <g className="sl-you">
                <line x1={FX(2)} y1="222" x2={FX(2)} y2="264" stroke="var(--signal)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx={FX(2)} cy="222" r="4" fill="var(--cream,#fff)" stroke="var(--signal)" strokeWidth="1.4" />
                <text x={FX(2) + 8} y="246" className="sl-tag" style={{ fill: 'var(--signal)' }}>You · e.g.</text>
              </g>
            </svg>
            <div className="sl-prog" aria-label="Example progress: 2 of 5 families toward your free Case Review">
              <span className="sl-ex">Example</span>
              <span className="sl-bar" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < 2 ? 'is-on' : ''} />)}</span>
              <span className="sl-prog-t">2 of 5 families toward your free Case Review</span>
            </div>
            <figcaption className="sl-cap">You see a number, never a name. We never tell a family it was you.</figcaption>
          </figure>

          <div className="sl-list-w">
            <p className="sl-list-h">The rungs</p>
            <ol className="sl-list">
              {RUNGS.map((r, i) => (
                <li key={r.n} style={{ transitionDelay: `${0.5 + i * 0.14}s` }}>
                  <span className="sl-n">{r.n}</span>
                  <div>
                    <p className="sl-tagline">{r.tag}</p>
                    <h3>{r.title}</h3>
                    <p className="sl-line-t">{long ? r.long : r.short}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {cta && (
          <div className="sl-cta">
            <a href={SHARE_SIGN_IN} rel="noopener" className="cta-teal">Sign in to get your link</a>
            <a href="/share" className="link-sweep sl-alt">How sharing works &rarr;</a>
          </div>
        )}
      </div>
    </section>
  )
}

const CSS = `
section.sl{padding:clamp(56px,7vw,96px) 24px;background:var(--cream,#fff);color:var(--ink)}
.sl-in{max-width:1200px;margin:0 auto;border-top:1px solid var(--ink);padding-top:20px}
.sl-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;margin:0 0 18px}
.sl-fig{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0}
.sl-by{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0}
section.sl .sl-title{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 16px;max-width:1080px;color:var(--ink)}
section.sl.sl-long .sl-title{font-size:var(--t-display);line-height:.95;letter-spacing:-.03em}
section.sl .sl-title em{color:var(--teal)}
.sl-sub{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:0 0 18px;max-width:760px}
.sl-line{font-family:var(--font-mono);font-size:var(--t-small);line-height:1.6;letter-spacing:.02em;color:var(--ink);margin:0 0 clamp(26px,4vw,40px);padding:12px 0;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand);max-width:900px}
.sl-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:0;align-items:stretch;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand)}
.sl-plate{margin:0;padding:16px 0 14px;border-inline-end:1px solid var(--sand);padding-inline-end:clamp(0px,2vw,24px)}
.sl-plate-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 8px}
.sl-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark)}
.sl-ill{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);border:1px solid var(--teal);padding:3px 7px;border-radius:2px}
.sl-plate svg{width:100%;height:auto;display:block;overflow:visible}
.sl-tag{font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;fill:var(--sand-dark)}
.sl-tag-ink{fill:var(--ink)}
.sl-stair{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:miter;stroke-dasharray:820;stroke-dashoffset:820}
.sl.on .sl-stair{animation:slDraw 2s .3s cubic-bezier(.4,.1,.2,1) forwards}
.sl-stair-fill{fill:var(--teal);opacity:0;transition:opacity 1s ease 1.8s}
.sl.on .sl-stair-fill{opacity:.06}
.sl-land{opacity:0;transition:opacity .5s ease}
.sl.on .sl-land{opacity:1}
.sl-you{opacity:0;transition:opacity .5s ease 2.4s}
.sl.on .sl-you{opacity:1}
.sl-prog{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:12px 0 0;padding:10px 0 0;border-top:1px solid var(--sand)}
.sl-ex{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--signal);border:1px solid var(--signal);padding:3px 7px;border-radius:2px}
.sl-bar{display:inline-flex;gap:3px}
.sl-bar i{display:block;width:22px;height:8px;border:1px solid var(--ink);background:transparent}
.sl-bar i.is-on{background:var(--teal);border-color:var(--teal)}
.sl-prog-t{font-family:var(--font-mono);font-size:var(--t-small);color:var(--ink)}
.sl-cap{font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;margin:10px 0 0}
.sl-list-w{padding:16px 0 14px;padding-inline-start:clamp(18px,2.6vw,32px)}
.sl-list-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--teal);margin:0 0 8px}
.sl-list{list-style:none;margin:0;padding:0}
.sl-list li{display:grid;grid-template-columns:56px minmax(0,1fr);gap:12px;padding:14px 0;border-top:1px solid var(--sand);opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
.sl-list li:first-child{border-top:1px solid var(--ink)}
.sl.on .sl-list li{opacity:1;transform:none}
.sl-n{font-family:var(--font-display);font-weight:400;font-size:clamp(30px,3.4vw,40px);line-height:.9;letter-spacing:-.03em;color:var(--teal)}
.sl-tagline{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 4px}
section.sl .sl-list h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.16;margin:0 0 4px;color:var(--ink)}
.sl-line-t{font-size:var(--t-body);line-height:1.55;color:var(--ink-soft);margin:0}
.sl-cta{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:clamp(24px,3.6vw,34px)}
section.sl a.cta-teal{color:#fff}
section.sl a.sl-alt{color:var(--ink);font-size:var(--t-small)}
@keyframes slDraw{to{stroke-dashoffset:0}}
@media (max-width:860px){.sl-grid{grid-template-columns:1fr}.sl-plate{border-inline-end:0;padding-inline-end:0;border-bottom:1px solid var(--sand)}.sl-list-w{padding-inline-start:0}}
@media (max-width:760px){section.sl{padding-left:16px;padding-right:16px}.sl-cta .cta-teal{width:100%;text-align:center}.sl-cta{justify-content:center}.sl-list li{grid-template-columns:46px minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.sl-stair{animation:none!important;stroke-dashoffset:0}.sl-stair-fill{opacity:.06;transition:none}.sl-land,.sl-you,.sl-list li{opacity:1;transform:none;transition:none}}
`
