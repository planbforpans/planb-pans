'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { APP_STORE_URL } from './GetTheApp'
import { StepLabel, StepNext, StepStyles } from './StepRail'
import { PATH, BEACON_LINE, LADDER_KEEP } from '@/lib/pathfinder-ladder'

// "On the website we have to specifically tell families: when they track for
// seven days they get rewarded with our behind-the-scenes research." / "They
// have to understand that tracking gets them behind-the-scenes secrets."
// (Rachel, 2026-11-28.) Drawn as one of the site's figures, not a card: a plate
// of one child's first seven nights (an illustration, never a real child) whose
// seventh point opens onto the list of what unlocks. No numbers, no outcomes.
// Nights and wording match the app (planb-app src/lib/insight-tiers.ts).
// Lead rewritten 2026-11-29 to Rachel's approved flow: behaviors are symptoms ->
// clues and the unlock -> one minute a night -> 7 nights, first pattern -> keep
// tracking to keep access. The homepage splits it into step 3 (part="tracker")
// and step 4 (part="rewards"); every other page shows it whole.
// 2026-11-30: the old 7/14/21-night "behind the scenes" tiers are replaced by
// the one Pathfinder ladder (lib/pathfinder-ladder.ts). Total nights, never a streak.

export const FLOW = [
  { h: 'Behaviors are symptoms.', p: 'The rage, the sudden fears, the tics, the not sleeping, the refusing food. In PANS, these aren’t “bad behavior.” They’re signs of what’s happening in your child’s body, often an infection or inflammation.' },
  { h: 'That makes them clues, and the unlock.', p: 'When you write them down, patterns appear: the meltdowns that follow a cold, the bad week after a sibling’s strep, the evenings that crash after a long school day, what changed when a medicine started or stopped. Labs give a snapshot. Behaviors, tracked night after night, show the movie.' },
  { h: 'It takes one minute a night.', p: 'A few taps: how today went, sleep, anything new, anyone sick at home. Or let Minta call you and just talk.' },
  { h: 'Track 3 nights for a first look at your child’s trends. At 7, full analytics.', p: 'And you join the families who see what we’re finding before anyone else: which behaviors go with which infections, what other parents tried, and what moved.' },
  { h: 'Every night moves you up the Pathfinder ladder.', p: `${LADDER_KEEP} Every night you log helps your child, and helps the next family find their way faster.` },
]

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'


// One child's nights, 1-7 (illustration). Not trending anywhere on purpose.
const X0 = 50, DX = 54, Y = (v: number) => 252 - v * 22
const VALS = [5, 7, 4.5, 8, 6, 6.8, 5.2]
const PTS = VALS.map((v, i) => [X0 + i * DX, Y(v)] as const)
// A slightly unsteady, hand-inked line through the points.
const INK = PTS.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`
  const [px, py] = PTS[i - 1]
  const mx = (px + x) / 2 + (i % 2 ? 2.5 : -2), my = (py + y) / 2 + (i % 2 ? -3 : 2.5)
  return `Q${mx} ${my} ${x} ${y}`
}).join(' ')

export default function TrackReward({
  fig = 'Fig. 02',
  from,
  storeDirect = false,
  part = 'all',
  step,
  next = false,
  aside,
}: {
  fig?: string
  from?: string
  storeDirect?: boolean
  part?: 'all' | 'tracker' | 'rewards'
  step?: number
  next?: boolean
  aside?: ReactNode
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const browser = `${APP}/signup?from=${from || 'track7'}&next=/tracker`
  const [x7, y7] = PTS[6]
  const showTracker = part !== 'rewards'
  const showRewards = part !== 'tracker'
  const lead = showTracker ? FLOW[0] : FLOW[3]
  const id = step != null ? `step-${step}` : part === 'tracker' ? 'tracker' : 'track-7'

  return (
    <section ref={ref} className={`tr${on ? ' on' : ''}${step != null ? ' tr-step' : ''}`} id={id} aria-labelledby={`tr-title-${part}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {step != null && <StepStyles />}
      <div className="tr-in">
        {step != null
          ? <StepLabel n={step} />
          : <div className="tr-head"><p className="tr-fig">{`${fig} — ${showTracker ? 'Behaviors are symptoms' : 'What 7 nights unlocks'}`}</p><p className="tr-by">For families who track</p></div>}
        <h2 className="tr-title" id={`tr-title-${part}`}>
          {showTracker ? <>Behaviors are symptoms. <em>And they&rsquo;re the unlock.</em></> : <>Track 7 nights. <em>See your child&rsquo;s full analytics.</em></>}
        </h2>
        <p className="tr-sub">{lead.p}</p>

        {showTracker && (
          <div className={`tr-flow${aside ? ' has-aside' : ''}`}>
            <ol className="tr-steps">
              {FLOW.slice(1, 3).map((f, i) => (
                <li key={f.h} style={{ transitionDelay: `${0.2 + i * 0.16}s` }}>
                  <span className="tr-n">{String(i + 2).padStart(2, '0')}</span>
                  <div><h3>{f.h}</h3><p className="tr-line-t">{f.p}</p></div>
                </li>
              ))}
            </ol>
            {aside && <div className="tr-aside">{aside}</div>}
          </div>
        )}

        {showRewards && (
          <>
            {showTracker && (
              <div className="tr-unlock">
                <span className="tr-n">04</span>
                <div><h3>{FLOW[3].h}</h3><p className="tr-line-t">{FLOW[3].p}</p></div>
              </div>
            )}
            <div className="tr-grid">
              <figure className="tr-plate">
                <div className="tr-plate-h"><span className="tr-k">One child, night by night</span><span className="tr-ill">Illustration</span></div>
                <svg viewBox="0 0 452 306" direction="ltr" style={{ direction: 'ltr' }} role="img" aria-label="Illustration: seven nights of one child's symptoms logged; on the seventh night the full analytics open.">
                  <defs>
                    <pattern id={`tr-grid-${part}`} width="13" height="13" patternUnits="userSpaceOnUse"><path d="M13 0 H0 V13" fill="none" stroke="var(--sand-light)" strokeWidth="1" /></pattern>
                  </defs>
                  <rect x="30" y="20" width="400" height="244" fill={`url(#tr-grid-${part})`} />
                  <line x1="30" y1="264" x2="430" y2="264" stroke="var(--ink)" strokeWidth="1" />
                  <line x1="30" y1="20" x2="30" y2="264" stroke="var(--ink)" strokeWidth="1" />
                  <text x="36" y="32" className="tr-tag">Symptoms ↑</text>
                  {PTS.map(([x], i) => (
                    <g key={i}>
                      <line x1={x} y1="264" x2={x} y2="269" stroke="var(--ink)" strokeWidth="1" />
                      <text x={x} y="284" textAnchor="middle" className="tr-tag">{String(i + 1)}</text>
                    </g>
                  ))}
                  <text x="30" y="302" className="tr-tag">Nights</text>

                  <path className="tr-line" d={INK} />
                  {PTS.map(([x, y], i) => <circle key={i} className="tr-pt" cx={x} cy={y} r="3.6" style={{ transitionDelay: `${0.35 + i * 0.26}s` }} />)}

                  <g className="tr-open">
                    <line x1={x7} y1="20" x2={x7} y2="264" stroke="var(--teal)" strokeWidth="1.2" strokeDasharray="3 4" />
                    <circle cx={x7} cy={y7} r="9" fill="none" stroke="var(--teal)" strokeWidth="1.2" />
                    <circle cx={x7} cy={y7} r="3.6" fill="var(--teal)" />
                    <path className="tr-lead" d={`M${x7 + 9} ${y7} L430 ${y7}`} />
                    <text x={x7 + 16} y={y7 - 10} className="tr-tag" style={{ fill: 'var(--teal)' }}>Night 7</text>
                    <text x={x7 + 16} y={y7 + 20} className="tr-tag" style={{ fill: 'var(--teal)' }}>Opens →</text>
                  </g>
                </svg>
                <figcaption className="tr-cap">An illustration, not a real child. One minute a night, on your phone or with Minta.</figcaption>
              </figure>

              <div className="tr-list-w">
                <p className="tr-list-h">The Pathfinder path</p>
                <ol className="tr-list">
                  {PATH.map((r, i) => (
                    <li key={r.rank ?? r.unlock} className={r.nights === 7 ? 'is-open' : ''} style={{ transitionDelay: `${1.9 + i * 0.14}s` }}>
                      <span className="tr-n">{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <p className="tr-tagline">{r.every ?? (r.years ? `${r.years} ${r.years === 1 ? 'year' : 'years'}` : `${r.nights} ${r.nights === 1 ? 'night' : 'nights'}`)}</p>
                        <h3>{r.rank ?? r.unlock}</h3>
                        {r.rank && <p className="tr-line-t">{r.unlock}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="tr-beacon"><b>Beacon</b> {BEACON_LINE.replace(/^Beacon /, '')}</p>
              </div>
            </div>
            <div className="tr-keep-w">
              <p className="tr-keep">{FLOW[4].h}</p>
              <p className="tr-line-t">{FLOW[4].p}</p>
            </div>
          </>
        )}

        <div className="tr-cta">
          <a href={storeDirect ? APP_STORE_URL : '/get-app'} rel="noopener" className={step != null ? 'link-sweep tr-soft' : 'cta-teal'}>
            {step != null ? <>Start tracking tonight, free &rarr;</> : <>Start tracking tonight &mdash; free</>}
          </a>
          <a href={browser} rel="noopener" className="link-sweep tr-alt">or in your browser</a>
          <a href="/why-track" className="link-sweep tr-alt">Why tracking gets us out &rarr;</a>
        </div>
        {showRewards && <p className="tr-note">Only groups of 5 or more families. Patterns that show up together, not proof that one thing causes another.</p>}
        {step != null && next && <StepNext from={step} />}
      </div>
    </section>
  )
}

const CSS = `
section.tr{padding:clamp(56px,7vw,96px) 24px;background:var(--cream,#fff);color:var(--ink)}
.tr-in{max-width:1200px;margin:0 auto;border-top:1px solid var(--ink);padding-top:20px}
.tr-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;margin:0 0 18px}
.tr-fig{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0}
.tr-by{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0}
section.tr h2.tr-title{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 16px;max-width:900px;color:var(--ink)}
section.tr h2.tr-title em{color:var(--teal)}
.tr-sub{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:0 0 clamp(26px,4vw,40px);max-width:760px}
.tr-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:0;align-items:stretch;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand)}
.tr-plate{margin:0;padding:16px 0 14px;border-inline-end:1px solid var(--sand);padding-inline-end:clamp(0px,2vw,24px)}
.tr-plate-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 8px}
.tr-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark)}
.tr-ill{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--signal);border:1px solid var(--signal);padding:3px 7px;border-radius:2px}
.tr-plate svg{width:100%;height:auto;display:block;overflow:visible}
.tr-tag{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;fill:var(--sand-dark)}
.tr-line{fill:none;stroke:var(--ink);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:520;stroke-dashoffset:520}
.tr.on .tr-line{animation:trDraw 1.9s .3s cubic-bezier(.4,.1,.2,1) forwards}
.tr-pt{fill:var(--cream,#fff);stroke:var(--ink);stroke-width:1.4;opacity:0;transition:opacity .3s ease}
.tr.on .tr-pt{opacity:1}
.tr-open{opacity:0;transition:opacity .6s ease 2.1s}
.tr.on .tr-open{opacity:1}
.tr-lead{fill:none;stroke:var(--teal);stroke-width:1.2;stroke-dasharray:140;stroke-dashoffset:140}
.tr.on .tr-lead{animation:trDraw .7s 2.3s ease-out forwards}
.tr-cap{font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;margin:10px 0 0}
.tr-list-w{padding:16px 0 14px;padding-inline-start:clamp(18px,2.6vw,32px)}
.tr-list-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--teal);margin:0 0 8px}
.tr-list{list-style:none;margin:0;padding:0}
.tr-list li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;padding:14px 0;border-top:1px solid var(--sand);opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
.tr-list li:first-child{border-top:1px solid var(--ink)}
.tr.on .tr-list li{opacity:1;transform:none}
.tr-n{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;color:var(--sand-dark);padding-top:3px}
.tr-list li.is-open .tr-n{color:var(--teal)}
.tr-tagline{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 4px}
.tr-list li.is-open .tr-tagline{color:var(--teal)}
section.tr .tr-list h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.16;margin:0 0 4px;color:var(--ink)}
.tr-line-t{font-size:var(--t-body);line-height:1.55;color:var(--ink-soft);margin:0}
.tr-beacon{font-size:var(--t-small);line-height:1.55;color:var(--ink-soft);margin:0;padding:12px 0 0;border-top:1px solid var(--sand)}
.tr-beacon b{font-family:var(--font-display);font-weight:500;font-style:italic;color:var(--teal);margin-inline-end:4px}
.tr-keep-w{margin-top:clamp(20px,3vw,28px);max-width:760px}
.tr-keep{font-family:var(--font-display);font-style:italic;font-size:var(--t-h3);color:var(--teal);margin:0 0 6px}
.tr-flow{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:start;margin:0 0 clamp(26px,4vw,40px)}
.tr-flow.has-aside{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr)}
.tr-steps{list-style:none;margin:0;padding:0}
.tr-steps li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;padding:18px 0;border-top:1px solid var(--sand);opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
.tr-steps li:first-child{border-top:1px solid var(--ink)}
.tr-steps li:last-child{border-bottom:1px solid var(--sand)}
.tr.on .tr-steps li{opacity:1;transform:none}
section.tr .tr-steps h3,section.tr .tr-unlock h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.16;margin:0 0 6px;color:var(--ink)}
.tr-unlock{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;padding:18px 0;margin:0 0 18px;max-width:860px;border-top:1px solid var(--ink)}
.tr-unlock .tr-n{color:var(--teal)}
.tr-aside .phone{margin:0 auto}
.tr.on .tr-aside .ph-track i{animation:slide 1s cubic-bezier(.2,.7,.2,1) forwards}
.tr.on .tr-aside .ph-spark span{animation:grow .7s ease-out forwards}
section.tr a.tr-soft{color:var(--teal);font-size:var(--t-body);font-weight:600}
section.tr-step{padding-top:clamp(80px,10vw,140px);padding-bottom:clamp(80px,10vw,140px)}
section.tr-step .tr-in{border-top:0;padding-top:0}
.tr-cta{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:clamp(24px,3.6vw,34px)}
section.tr a.cta-teal{color:#fff}
section.tr a.tr-alt{color:var(--ink);font-size:var(--t-small)}
.tr-note{font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;margin:14px 0 0}
@keyframes trDraw{to{stroke-dashoffset:0}}
@media (max-width:860px){.tr-flow.has-aside{grid-template-columns:1fr}.tr-grid{grid-template-columns:1fr}.tr-plate{border-inline-end:0;padding-inline-end:0;border-bottom:1px solid var(--sand)}.tr-list-w{padding-inline-start:0}}
@media (max-width:760px){section.tr{padding-left:16px;padding-right:16px}.tr-cta .cta-teal{width:100%;text-align:center}.tr-cta{justify-content:center}}
@media (prefers-reduced-motion:reduce){.tr-line,.tr-lead{animation:none!important;stroke-dashoffset:0}.tr-pt,.tr-open,.tr-list li,.tr-steps li{opacity:1;transform:none;transition:none}}
`
