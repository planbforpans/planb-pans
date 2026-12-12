'use client'

import { DRAWS, KID, LEADING, NO_TWO_ALIKE, TRACK } from '../sample-synthesis/wren'
import { LabTrends, NeverDone, OrderSlip, StoryTimeline } from './SynthesisShowcase'

// Step 2 on the homepage. Rachel, 2026-11-30: "The free call-out for the Synthesis needs to look amazing and
// flashy: labs with diagnostic codes, timelines, graphs." A cut of the real thing (Wren, an invented child), in
// the order a parent reads it: her story on one line, the lab trends, what was never done, then the order slip
// with codes. The full worked example is /sample-synthesis.

const YEARS = `${DRAWS[0].date.slice(0, 4)}–${DRAWS[DRAWS.length - 1].date.slice(0, 4)}`

const CSS = `
.sx{min-width:0;max-width:100%;box-sizing:border-box;margin:0;background:var(--paper);border:1px solid var(--ink);padding:clamp(14px,2.2vw,24px) clamp(14px,2.4vw,26px);color:var(--ink);box-shadow:10px 10px 0 var(--cream-soft),0 34px 60px -46px rgba(31,36,36,.5);position:relative}
.sx p{margin:0}
.sx-top{display:flex;justify-content:space-between;align-items:flex-end;gap:4px 14px;flex-wrap:wrap;padding-bottom:10px;border-bottom:2px solid var(--ink)}
.sx-eb{display:inline-block;font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--teal);padding:0}
.sx-t{font-family:var(--font-display);font-weight:500;font-size:clamp(24px,2.6vw,30px);line-height:1.05;margin-top:6px!important}
.sx-from{font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;color:var(--sand-dark);text-align:right;line-height:1.5}
.sx-s{padding:14px 0 12px;border-bottom:1px solid var(--sand)}
.sx-s:last-child{border-bottom:0;padding-bottom:0}
.sx-h{display:flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--ink);margin-bottom:8px!important}
.sx-h b{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--teal);color:#fff;font-size:9.5px;letter-spacing:0;font-weight:500}
.sx-h span{margin-left:auto;font-weight:400;letter-spacing:.06em;text-transform:none;font-family:var(--font-display);font-style:italic;font-size:13.5px;color:var(--teal)}
.sx .sc-os{box-shadow:none;padding:12px 12px 10px;border-color:var(--sand-dark)}
.sx .sc-os-title .ttl{font-size:20px}
.sx .sc-os-head{padding-right:92px}
.sx .sc-os-stamp{font-size:8.5px}

.sx-lead{font-family:var(--font-display);font-size:clamp(17px,1.9vw,20px);line-height:1.35;color:var(--ink);border-left:3px solid var(--teal-deep);padding-left:12px}
.sx-watch{margin-top:0!important;padding-top:10px;font-size:13px;line-height:1.45;color:var(--ink-soft)}
.sx-watch b{display:inline-block;margin-right:10px;font-family:var(--font-mono);font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--teal)}
.sx-alike{order:3;flex-basis:100%;font-family:var(--font-display);font-style:italic;font-size:14.5px;line-height:1.4;color:var(--ink-soft);margin-top:4px!important}
.sx-alike b{font-style:normal;font-weight:600;color:var(--teal)}
@media (max-width:600px){.sx-from{display:none}.sx-h span{display:none}}
`

// brief (homepage, 2026-12-12): the cover, the leading hypothesis and the lab trends only; the rest is on /sample-synthesis.
export default function SynthesisPreview({ brief = false }: { brief?: boolean } = {}) {
  return (
    <figure className="sx" aria-label="Part of a sample Synthesis for a fictional child">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sx-top">
        <div>
          <p className="sx-eb">Sample &mdash; fictional child</p>
          <p className="sx-t">{KID.name}&rsquo;s Synthesis</p>
        </div>
        <p className="sx-alike"><b>{NO_TWO_ALIKE.k}.</b> {NO_TWO_ALIKE.t}</p>
        <p className="sx-from">{DRAWS.length} lab days &middot; {YEARS}<br />age {KID.age}</p>
      </div>

      {!brief && <div className="sx-s">
        <p className="sx-h"><b>1</b>Birth to now<span>tap a marker</span></p>
        <StoryTimeline compact />
      </div>}

      <div className="sx-s">
        <p className="sx-h"><b>{brief ? 1 : 2}</b>Leading hypothesis<span>what did it, and why</span></p>
        <p className="sx-lead">{LEADING.oneLine}</p>
      </div>

      <div className="sx-s">
        <p className="sx-h"><b>{brief ? 2 : 3}</b>Lab trends<span>against the lab&rsquo;s own range</span></p>
        <LabTrends compact />
      </div>

      {!brief && <><div className="sx-s">
        <p className="sx-h"><b>4</b>What&rsquo;s missing</p>
        <NeverDone compact />
      </div>

      <div className="sx-s">
        <p className="sx-h"><b>5</b>Tests to order<span>with the insurance codes</span></p>
        <OrderSlip compact />
      </div></>}

      <p className="sx-watch"><b>Watch tonight</b>{TRACK.map((t) => t.k.replace(/\?.*$/, '?').replace(', at the hardest moment', '')).join(' · ')}</p>
    </figure>
  )
}
