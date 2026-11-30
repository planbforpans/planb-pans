'use client'

import { useEffect, useState } from 'react'
import TrackingMap, { MAP_PUBLIC } from './TrackingMap'

// "Big, true totals" (Rachel, 2026-11-29), shown while the tracking map stays
// private: all-time real families, children and lab reports read, rounded down
// ("230+"), from the app's public /api/public/totals (cached 1 hour). No nightly
// or weekly counts on the website yet. The same response carries map_public
// (computed by the app: 50+ families tonight and 4+ states with 5+ tracking
// families); when it is true this section becomes the tracking map, on its own.
//
// Until 500 Pathfinders (Rachel, 2026-11-30) the app answers public_counts_visible:
// false and leaves the counts out. Then this line shows growth instead of size
// (growth.line, e.g. "Pathfinders grew 40% in the past month", only when the app
// says it may), or the neutral line. Never a number of families or nights.

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'
export const NEUTRAL_LINE = 'Every family who tracks adds to what we’re learning.'

export default function FoundingTotals() {
  const [line, setLine] = useState<string | null>(null)
  const [mapOn, setMapOn] = useState(false)

  useEffect(() => {
    let live = true
    fetch(`${APP}/api/public/totals`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!live) return
        if (j && j.public_counts_visible === true && typeof j.line === 'string') { setLine(j.line); setMapOn(MAP_PUBLIC || j.map_public === true) }
        else setLine(typeof j?.growth?.line === 'string' && j.growth.line ? j.growth.line : NEUTRAL_LINE)
      })
      .catch(() => { if (live) setLine(NEUTRAL_LINE) })
    return () => { live = false }
  }, [])

  if (mapOn) return <TrackingMap fig="Live" />

  return (
    <section className="ft" aria-labelledby="ft-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ft-in">
        <p className={`ft-totals${line ? ' on' : ''}`} aria-live="polite">
          {line || ' '}
        </p>
        <h2 className="ft-title" id="ft-title">Be one of the first <em>1,000 families.</em></h2>
        <a href="/get-app" rel="noopener" className="cta-teal" data-track="totals.start_tracking">Start tracking tonight &mdash; free</a>
      </div>
    </section>
  )
}

const CSS = `
section.ft{padding:clamp(44px,6vw,72px) 24px;background:var(--cream-light,#F5F7F6);border-top:1px solid var(--sand);border-bottom:1px solid var(--sand);color:var(--ink);text-align:center}
.ft-in{max-width:880px;margin:0 auto}
.ft-totals{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 14px;min-height:1.4em;opacity:0;transform:translateY(4px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
.ft-totals.on{opacity:1;transform:none}
section.ft h2.ft-title{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.08;letter-spacing:-.02em;margin:0 auto 24px;max-width:820px;color:var(--ink);text-wrap:balance}
section.ft h2.ft-title em{color:var(--teal)}
section.ft a.cta-teal{color:#fff}
@media (max-width:760px){section.ft{padding-left:16px;padding-right:16px}section.ft .cta-teal{width:100%;text-align:center}}
@media (prefers-reduced-motion:reduce){.ft-totals{transition:none;opacity:1;transform:none}}
`
