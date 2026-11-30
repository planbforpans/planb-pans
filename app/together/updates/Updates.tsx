'use client'

import { useEffect, useState } from 'react'
import SNAPSHOT from '@/lib/learning-weekly-snapshot.json'

// Cards come from the app (planb-app src/lib/learning-weekly.ts). This page never
// computes anything; it shows the app's cards, or the dated snapshot when the
// app is unreachable.
//
// Until 500 Pathfinders (Rachel, 2026-11-30) the app sends public_counts_visible:
// false and takes every Pathfinder, family, night and state count out of the cards.
// hideCounts does the same here for anything without that flag (the snapshot, an
// older app), so no count shows until the app says so. Findings keep their n.

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'

type Week = { week_start: string; label: string; current: boolean; headline: string; lines: string[]; watching: string; note: string | null }
type Data = { weeks: Week[]; note: string; updated_at: string; public_counts_visible?: boolean }

// Same rules as the app (planb-app src/lib/public-counts.ts hideCardCounts).
const COUNT_LINE = /Pathfinders? logged a first night|nights logged by|Nights were logged by|reached 5 Pathfinders/
const COUNT_HEADLINE = /^\d[\d,]* Pathfinders|reached 5 Pathfinders/
function hideCounts(w: Week): Week {
  const lines = w.lines.filter((l) => !COUNT_LINE.test(l))
  if (!lines.length) lines.push(w.current ? 'Nothing new has reached 5 families yet this week.' : 'No new pattern reached 5 families this week.')
  return {
    ...w,
    headline: COUNT_HEADLINE.test(w.headline) ? (w.current ? 'This week so far' : 'What changed this week') : w.headline,
    lines,
    watching: w.watching.replace(/; [^;.]*\bhave so far\./, '.'),
  }
}

export default function Updates() {
  const [d, setD] = useState<Data>(SNAPSHOT as unknown as Data)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let on = true
    fetch(`${APP}/api/public/learning/weekly`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (on && j && Array.isArray(j.weeks)) { setD(j); setLive(true) } })
      .catch(() => {})
    return () => { on = false }
  }, [])

  const weeks = d.public_counts_visible === true ? d.weeks : d.weeks.map(hideCounts)
  const asOf = new Date(d.updated_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <main className="tg">
      <header className="tg-hero wu-hero">
        <div className="tg-wrap">
          <p className="tg-serial"><a href="/together" className="tag wu-back">&larr; What we&rsquo;re learning</a><span className="muted">Every Monday</span></p>
          <h1>Weekly <em>updates.</em></h1>
          <p className="tg-lede">What changed each week as Pathfinders log their children&rsquo;s nights: who joined, what reached 5 families, and what we&rsquo;re watching next. <strong>Early patterns, not proof.</strong></p>
        </div>
      </header>

      <section className="tg-section" aria-label="Weekly updates">
        <div className="tg-wrap">
          <ol className="wu-list">
            {weeks.map((w, i) => (
              <li key={w.week_start} className={`wu-card${w.current ? ' is-current' : ''}`} style={{ animationDelay: `${0.08 + i * 0.1}s` }}>
                <div className="wu-rail" aria-hidden="true"><span className="wu-dot" /></div>
                <article>
                  <p className="wu-date">{w.label}{w.current && <span className="wu-live">In progress</span>}</p>
                  <h2>{w.headline}</h2>
                  <ul className="wu-lines">{w.lines.map((l) => <li key={l}>{l}</li>)}</ul>
                  <p className="wu-watch"><span>What we&rsquo;re watching</span>{w.watching}</p>
                  {w.note && <blockquote className="wu-note"><span>Note from Rachel</span>{w.note}</blockquote>}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tg-section tg-cta" aria-labelledby="wu-cta-h">
        <div className="tg-wrap">
          <p className="tg-eyebrow light">Founding Pathfinders · the first 1,000</p>
          <h2 id="wu-cta-h">Pathfinders see <em>the deeper numbers.</em></h2>
          <p className="wu-cta-p">Inside the app, every weekly card shows the full numbers behind it, next to families like yours.</p>
          <a href="/get-app" className="tg-btn" data-track="together_updates.start">Add your child&rsquo;s nights &rarr; Start free</a>
        </div>
      </section>

      <footer className="tg-foot">
        <div className="tg-wrap"><p>{d.note} {live ? `Updated ${asOf}.` : `Snapshot from ${asOf}.`}</p></div>
      </footer>
    </main>
  )
}
