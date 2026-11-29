'use client'

import { useEffect, useRef, useState } from 'react'
import { APP_STORE_URL } from './GetTheApp'

// "On the website we have to specifically tell families: when they track for
// seven days they get rewarded with our behind-the-scenes research." / "They
// have to understand that tracking gets them behind-the-scenes secrets."
// (Rachel, 2026-11-28.) One banner, placed high on the homepage, /get-app, every
// condition page, /research and /daily-tracker. The teaser cards are example
// headlines only: no numbers, no outcomes. The 7 nights match the app's Week 1
// rung (planb-app src/lib/insight-tiers.ts).

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'

const TEASERS = [
  'What families like yours tried for rage',
  'Which behaviors show up with strep',
  'How long flares last, and what went with shorter ones',
]

function Lock({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
      <path className="tr-shackle" d={open ? 'M8 10.5V7.5a4 4 0 0 1 7.6-1.7' : 'M8 10.5V7.5a4 4 0 0 1 8 0v3'} />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * "Track 7 nights. Get our behind-the-scenes secrets."
 * storeDirect: on /get-app the CTA goes straight to the App Store (the page it
 * would otherwise link to is the one the reader is on).
 */
export default function TrackReward({ fig = 'For families who track', from, storeDirect = false }: { fig?: string; from?: string; storeDirect?: boolean }) {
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

  return (
    <section ref={ref} className={`tr${on ? ' on' : ''}`} id="track-7" aria-labelledby="tr-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="tr-in">
        <div className="tr-head"><p className="tr-fig">{fig}</p><p className="tr-by">Behind the scenes</p></div>

        <div className="tr-grid">
          <div>
            <h2 className="tr-title" id="tr-title">Track 7 nights. <em>Get our behind-the-scenes secrets.</em></h2>
            <p className="tr-sub">Families who track see what we&rsquo;re finding before anyone else &mdash; which behaviors go with which infections, what other parents tried, and what moved. Keep tracking to keep your access.</p>

            <ol className="tr-strip" aria-label="Seven nights of tracking, then the secrets unlock">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <li key={n} className="tr-dot" style={{ transitionDelay: `${120 + n * 110}ms` }}><span>{n}</span></li>
              ))}
              <li className="tr-door" style={{ transitionDelay: '1000ms' }}>
                <span className="tr-lk tr-closed"><Lock /></span>
                <span className="tr-lk tr-open"><Lock open /></span>
              </li>
            </ol>
            <div className="tr-strip-k"><span>Night 1</span><span className="tr-unl">Night 7 &middot; Unlocked</span></div>

            <div className="tr-cta">
              <a href={storeDirect ? APP_STORE_URL : '/get-app'} rel="noopener" className="cta-tr">Start tracking tonight &mdash; free</a>
              <a href={browser} rel="noopener" className="tr-alt">or in your browser</a>
            </div>
          </div>

          <ul className="tr-cards" aria-label="Examples of what unlocks">
            {TEASERS.map((t, i) => (
              <li key={t} className="tr-card" style={{ transitionDelay: `${300 + i * 140}ms` }}>
                <div className="tr-card-top"><span className="tr-pill"><Lock />Locked</span><span className="tr-ex">Example</span></div>
                <h3>{t}</h3>
                <div className="tr-blur" aria-hidden="true">
                  {[0, 1, 2].map((r) => <div key={r}><i style={{ width: `${[82, 64, 48][r] - i * 6}%` }} /><b><i style={{ width: `${[58, 36, 70][r] - i * 5}%` }} /></b></div>)}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="tr-note">Only groups of 5 or more families. Patterns that show up together, not proof that one thing causes another.</p>
      </div>
    </section>
  )
}

const CSS = `
section.tr{position:relative;padding:clamp(44px,6vw,80px) 24px;color:#F3F8F7;background:
radial-gradient(1200px 420px at 88% -10%,rgba(156,199,195,.28),transparent 60%),
linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px) 0 0/22px 22px,
linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px) 0 0/22px 22px,
var(--teal-deep,#20575A);overflow:hidden}
.tr-in{max-width:1200px;margin:0 auto;border-top:1px solid rgba(243,248,247,.55);padding-top:18px;position:relative}
.tr-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;margin:0 0 clamp(18px,3vw,28px)}
.tr-fig,.tr-by{font-family:var(--font-mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin:0}
.tr-fig{color:#BFE0DC}.tr-by{color:rgba(243,248,247,.62);letter-spacing:.14em}
.tr-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(28px,5vw,64px);align-items:start}
section.tr h2.tr-title{font-family:var(--font-display);font-weight:400;font-size:clamp(36px,5.4vw,68px);line-height:1;letter-spacing:-.022em;margin:0 0 18px;color:#fff}
section.tr h2.tr-title em{font-style:italic;color:#BFE0DC}
.tr-sub{font-family:var(--font-display);font-size:clamp(19px,2.3vw,24px);line-height:1.42;color:rgba(243,248,247,.9);margin:0 0 clamp(24px,3.4vw,34px);max-width:640px}
.tr-strip{list-style:none;margin:0;padding:0;display:flex;align-items:center;gap:0;max-width:520px}
.tr-dot{flex:1 1 0;display:flex;align-items:center;position:relative;opacity:.35;transition:opacity .5s ease}
.tr-dot::after{content:"";flex:1;height:2px;background:rgba(243,248,247,.35);margin:0 3px}
.tr-dot span{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:1.5px solid rgba(243,248,247,.7);font:500 12px/1 var(--font-mono);color:#fff;transition:background .5s ease,color .5s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.tr.on .tr-dot{opacity:1}
.tr.on .tr-dot span{background:#F3F8F7;color:var(--teal-deep,#20575A);border-color:#F3F8F7}
.tr-door{flex:none;width:46px;height:46px;border-radius:50%;position:relative;border:2px solid #BFE0DC;color:#BFE0DC;transition:background .5s ease,color .5s ease,box-shadow .6s ease}
.tr-lk{position:absolute;inset:0;display:grid;place-items:center;transition:opacity .4s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.tr-lk svg{width:22px;height:22px;display:block}
.tr-open{opacity:0;transform:translateY(3px)}
.tr.on .tr-door{background:#BFE0DC;color:var(--teal-deep,#20575A);box-shadow:0 0 0 6px rgba(191,224,220,.18),0 0 28px rgba(191,224,220,.45)}
.tr.on .tr-closed{opacity:0;transition-delay:1.05s}
.tr.on .tr-open{opacity:1;transform:none;transition-delay:1.05s}
.tr-strip-k{display:flex;justify-content:space-between;max-width:520px;margin:9px 0 0;font:500 10.5px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:rgba(243,248,247,.62)}
.tr-unl{color:#BFE0DC}
.tr-cta{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:clamp(26px,3.6vw,36px)}
section.tr a.cta-tr{display:inline-block;background:#fff;color:var(--teal-deep,#20575A);font-family:var(--font-body);font-weight:600;font-size:16px;padding:16px 26px;text-decoration:none;letter-spacing:.01em;transition:background .2s ease,transform .2s ease}
section.tr a.cta-tr:hover{background:#E6F2F0}
.cta-tr:focus-visible,.tr-alt:focus-visible{outline:2.5px solid #BFE0DC;outline-offset:3px}
section.tr a.tr-alt{color:#fff;font-size:15px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(243,248,247,.5)}
.tr-cards{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.tr-card{background:#fff;color:var(--ink);padding:14px 16px 10px;border-inline-start:3px solid #BFE0DC;opacity:0;transform:translateX(14px);transition:opacity .6s ease,transform .7s cubic-bezier(.2,.7,.2,1)}
.tr.on .tr-card{opacity:1;transform:none}
.tr-card-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.tr-pill{display:inline-flex;align-items:center;gap:6px;font:600 10.5px/1 var(--font-mono);letter-spacing:.12em;text-transform:uppercase;color:var(--teal-deep,#20575A);background:#E6F2F0;padding:6px 9px;border-radius:999px}
.tr-pill svg{width:12px;height:12px}
.tr-ex{font:500 10px/1 var(--font-mono);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark)}
section.tr .tr-card h3{font-family:var(--font-display);font-weight:500;font-size:clamp(19px,2vw,22px);line-height:1.18;margin:10px 0 4px;color:var(--ink)}
.tr-blur{filter:blur(3px);opacity:.75;user-select:none;pointer-events:none}
.tr-blur>div{padding:7px 0;border-top:1px solid var(--sand-light)}
.tr-blur>div>i{display:block;height:8px;border-radius:4px;background:#C9D6D3}
.tr-blur b{display:block;height:6px;border-radius:3px;background:#E4EFED;margin-top:6px}
.tr-blur b i{display:block;height:6px;border-radius:3px;background:#7FA9A6}
.tr-note{font-size:13.5px;line-height:1.55;color:rgba(243,248,247,.7);font-style:italic;margin:clamp(22px,3vw,30px) 0 0}
@media (max-width:860px){.tr-grid{grid-template-columns:1fr}}
@media (max-width:760px){section.tr{padding-left:16px;padding-right:16px}.tr-dot span{width:26px;height:26px;font-size:11px}.tr-door{width:40px;height:40px}.tr-cta{flex-direction:column;align-items:stretch;text-align:center}section.tr a.cta-tr{text-align:center}}
@media (prefers-reduced-motion:reduce){.tr-dot,.tr-dot span,.tr-card,.tr-lk,.tr-door{transition:none!important}}
`
