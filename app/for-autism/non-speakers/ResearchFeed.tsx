'use client'

import { useEffect, useState } from 'react'
import { STRENGTH_LABEL, formatResearchDate, isNewResearch, sortedResearch, type Strength } from '@/content/nonspeaker-research'

// The new-research feed: one entry per study, newest first, from content/nonspeaker-research.ts.
// Used on the hub (first few) and on /for-autism/non-speakers/research (all).

export const feedCss = `
.rf{ list-style:none; margin:0; padding:0; border-top:1.5px solid var(--ink) }
.rf > li{ display:grid; grid-template-columns:1fr; gap:6px 28px; padding:22px 0 24px; border-bottom:1px solid var(--rule) }
@media (min-width:760px){ .rf > li{ grid-template-columns:150px 1fr 190px } }
.rf .when{ font-family:var(--font-display); font-size:22px; line-height:1.1; color:var(--teal); display:flex; gap:10px; align-items:baseline; flex-wrap:wrap }
.rf .new{ font-family:var(--font-mono); font-size:11px; letter-spacing:.06em; color:#fff; background:var(--signal); padding:2px 7px }
.rf h3{ font-family:var(--font-display); font-weight:400; font-size:clamp(22px,2.6vw,28px); line-height:1.15; margin:0 0 10px; color:var(--ink) }
.rf p{ margin:0 0 8px; max-width:640px; font-size:15.5px; line-height:1.6; color:var(--ink-soft) }
.rf p b{ color:var(--ink); font-weight:600 }
.rf .links{ display:flex; flex-wrap:wrap; gap:4px 22px; margin-top:4px }
.rf .go{ min-height:40px; display:inline-flex; align-items:center;  font-weight:600; color:var(--teal); text-underline-offset:3px }
.rf .side{ display:flex; flex-direction:column; gap:8px; font-size:13px; color:var(--ink-soft) }
@media (max-width:759px){ .rf .side{ flex-direction:row; align-items:center; flex-wrap:wrap; gap:6px 14px; order:3 } }
.meter{ display:inline-flex; gap:3px; align-items:flex-end; vertical-align:middle }
.meter i{ display:block; width:9px; border:1.2px solid var(--teal); background:transparent }
.meter i:nth-child(1){ height:7px } .meter i:nth-child(2){ height:11px } .meter i:nth-child(3){ height:15px } .meter i:nth-child(4){ height:19px }
.meter i.on{ background:var(--teal) }
.meter.zero i{ border-color:var(--sand-dark); border-style:dashed }
`

export function Meter({ s, label }: { s: Strength; label?: string }) {
  return (
    <span className={`meter${s === 0 ? ' zero' : ''}`} role="img" aria-label={`Evidence strength: ${label || STRENGTH_LABEL[s]}`}>
      {[1, 2, 3, 4].map((n) => <i key={n} className={n <= s ? 'on' : ''} />)}
    </span>
  )
}

export default function ResearchFeed({ limit, hubHref = '' }: { limit?: number; hubHref?: string }) {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => setNow(new Date()), [])
  const items = sortedResearch().slice(0, limit)
  return (
    <ol className="rf">
      {items.map((r) => (
        <li key={r.date + r.headline}>
          <div className="when">
            <time dateTime={r.date}>{formatResearchDate(r.date)}</time>
            {now && isNewResearch(r.date, now) && <span className="new">New</span>}
          </div>
          <div>
            <h3>{r.headline}</h3>
            <p><b>What they found.</b> {r.found}</p>
            <p><b>What it could mean for your child.</b> {r.meaning}</p>
            <span className="links">
              <a className="go" href={r.href} target="_blank" rel="noopener noreferrer">Read the study</a>
              {r.section && <a className="go" href={`${hubHref}#${r.section}`}>{hubHref ? 'Read more on the hub' : 'More on this page'}</a>}
            </span>
          </div>
          <div className="side">
            <Meter s={r.strength} label={r.kind} />
            <span>{r.kind}</span>
            <span>{r.source}</span>
          </div>
        </li>
      ))}
    </ol>
  )
}
