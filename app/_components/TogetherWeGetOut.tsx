'use client'

import { useEffect, useState } from 'react'

// "They need to understand the TOGETHER we get out concept." (Rachel, 2026-11-30.) The one place the
// homepage explains it: after the four steps, before the reviews. It replaces the separate research-engine
// band and the "We are the research" manifesto. The figure: many families' dotted nights, each one a
// small heartbeat, joining into one path out. The live count is aggregate only and stays hidden until
// the app returns a real number and says public counts are on (public_counts_visible, 500+ Pathfinders).

type Counter = { families_tracking: number; nights_logged: number } | null

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'

const BEATS = [
  'Your tracking helps your child: you see what sets off a flare and what calms it.',
  'It also helps every other child. With names removed, each family’s nights add up, so patterns show that no single family could see.',
  'What one family learns, the next family starts with. That’s how we find the way out — together.',
]

// Seven families' lines, each with its own blip, converging on one path at x=820.
const LANES = [18, 44, 70, 96, 122, 148, 174]

const CSS = `
.tg{padding:clamp(72px,9vw,128px) 24px;background:var(--cream-light);color:var(--ink);position:relative;overflow:hidden;border-bottom:1px solid var(--sand)}
.tg::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(800px 380px at 90% 0%,rgba(156,199,195,.28),transparent 60%)}
.tg-in{position:relative;max-width:1200px;margin:0 auto}
.tg-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 14px}
.tg h2{font-family:var(--font-display);font-style:italic;font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 clamp(26px,4vw,44px);color:var(--ink)}
.tg-fig{width:100%;height:auto;display:block;margin:0 0 clamp(26px,4vw,44px)}
.tg-fig .ln{fill:none;stroke:rgba(31,36,36,.35);stroke-width:1.3;vector-effect:non-scaling-stroke;stroke-dasharray:1400;stroke-dashoffset:1400}
.tg-fig .out{fill:none;stroke:var(--teal);stroke-width:3;vector-effect:non-scaling-stroke;stroke-dasharray:400;stroke-dashoffset:400}
.tg-fig .fam{fill:var(--ink-soft);opacity:0}
.tg.on .ln{animation:tgDraw 2.2s cubic-bezier(.4,.1,.2,1) forwards}
.tg.on .out{animation:tgDraw 1s 2s ease-out forwards}
.tg.on .fam{animation:tgFade .5s forwards}
.tg-beats{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,3vw,40px);counter-reset:tg}
.tg-beats li{counter-increment:tg;border-top:1px solid var(--ink);padding-top:16px;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:42ch}
.tg-beats li::before{content:counter(tg,decimal-leading-zero);display:block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;color:var(--teal);margin:0 0 8px}
.tg-beats li:last-child{color:var(--ink)}
.tg-foot{display:flex;flex-wrap:wrap;gap:10px 28px;align-items:baseline;margin-top:clamp(26px,4vw,40px);font-size:var(--t-small);color:var(--sand-dark)}
.tg-foot a{color:var(--teal);text-decoration:underline;text-underline-offset:3px;display:inline-block;padding:12px 0}
.tg-count{font-family:var(--font-mono);letter-spacing:.06em;color:var(--ink)}
.tg-count b{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);margin-right:6px}
@keyframes tgDraw{to{stroke-dashoffset:0}}
@keyframes tgFade{to{opacity:1}}
@media (max-width:820px){.tg{padding-left:16px;padding-right:16px}.tg-beats{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.tg .ln,.tg .out{animation:none;stroke-dashoffset:0}.tg .fam{animation:none;opacity:1}}
`

export default function TogetherWeGetOut() {
  const [counter, setCounter] = useState<Counter>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    fetch(`${APP}/api/public/findings?limit=1`)
      .then((r) => r.json())
      .then((d) => { if (d?.public_counts_visible === true && d.counter && typeof d.counter.families_tracking === 'number' && d.counter.families_tracking > 0) setCounter(d.counter) })
      .catch(() => {})
  }, [])
  useEffect(() => {
    const el = document.getElementById('together')
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={`tg${on ? ' on' : ''}`} id="together" aria-labelledby="tg-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="tg-in">
        <p className="tg-k">Why every family&rsquo;s nights matter</p>
        <h2 id="tg-title">Together we get out.</h2>
        <svg className="tg-fig" viewBox="0 0 1200 192" aria-hidden="true">
          {LANES.map((y, i) => {
            const bx = 120 + i * 70
            return (
              <path key={y} className="ln" style={{ animationDelay: `${i * 0.12}s` }}
                d={`M0 ${y} L${bx} ${y} L${bx + 10} ${y - 12} L${bx + 20} ${y + 10} L${bx + 30} ${y} L620 ${y} C720 ${y} 740 96 820 96`} />
            )
          })}
          {LANES.map((y, i) => <circle key={y} className="fam" cx="0" cy={y} r="4" style={{ animationDelay: `${i * 0.12}s` }} transform="translate(6 0)" />)}
          <path className="out" d="M820 96 L1200 96" />
        </svg>
        <ol className="tg-beats">
          {BEATS.map((b) => <li key={b}>{b}</li>)}
        </ol>
        <p className="tg-foot">
          <span>You choose what&rsquo;s shared. No names, ever. <a href="/why-track">How it works</a></span>
          {counter && (
            <span className="tg-count" aria-label="Live tracking count">
              <b>{counter.families_tracking.toLocaleString('en-US')}</b>Pathfinders tracking &middot; <b>{counter.nights_logged.toLocaleString('en-US')}</b>nights logged
            </span>
          )}
        </p>
      </div>
    </section>
  )
}
