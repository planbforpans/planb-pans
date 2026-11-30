'use client'

import { useEffect, useState } from 'react'
import TrackingMap from '../_components/TrackingMap'
import SNAPSHOT from '@/lib/learning-snapshot.json'

// Rules live in the app (planb-app src/lib/learning.ts): every number covers 5+
// families; a state shows on its own at 5+ Pathfinders, otherwise its Census
// region at 5+, otherwise "other"; no towns, no names, no free text. The page
// never computes anything itself: it shows the app's numbers, or the dated
// snapshot (lib/learning-snapshot.json) when the app is unreachable.
//
// Until 500 Pathfinders (Rachel, 2026-11-30) the app sends public_counts_visible:
// false and no totals or map. The page then shows no counts and no map: one growth
// line when the app gives one (growth.line), otherwise the neutral line. The
// snapshot is hidden the same way. Findings (with their n) and wins always show.

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'
const START = '/get-app'
const NEUTRAL_LINE = 'Every family who tracks adds to what we’re learning.'

type Area = { code: string; name: string; families: number; states?: string[] }
type Pattern = { id: string; title: string; headline: string; body: string; n: number; unit: string; tag: string; kind: 'better' | 'hard' | 'pattern' }
type Win = { id: string; line: string; n: number; unit: string }
type Data = {
  note: string
  totals: { pathfinders: number | null; nights: number | null; children: string; lab_reports: string; families: string } | null
  map: { regions: Area[]; areas: Area[]; other_states: number; unknown: number; outside_us: number | null; countries_outside_us: number; states_count: number } | null
  map_public: boolean
  public_counts_visible?: boolean
  growth?: { line: string | null } | null
  patterns: Pattern[]
  wins: Win[]
  members: { findings: number; breakdowns: number }
  updated_at: string
}

// Parent words, used only as each parent agreed (first initial; M. C. as she asked).
// Devon, Montse: written consent 2026-10-13 ("May we share your words?").
// S., New Jersey and C., New York: Case Review reviews written for the site (2026-11-16, 2026-11-19).
const VOICES = [
  { q: 'I think this is a tremendously helpful tool. I’ve already told others about it. I think it would be most helpful at the beginning of someone’s journey when they are just so lost and can’t even find a Doctor who understands.', who: 'D., PANS parent' },
  { q: 'She made me feel truly heard, understood, and supported. Most importantly, she reminded me that I’m not alone in this journey.', who: 'S., New Jersey · after her Case Review' },
  { q: 'It feels like talking to a trusted friend who actually understands exactly what you are going through, which in itself is so worth it!', who: 'C., New York · after her Case Review' },
  { q: 'So glad you are doing this kind of work to help families.', who: 'M. C., PANS parent' },
]

const TILES: Array<[string, number, number]> = [
  ['AK', 0, 0], ['ME', 11, 0], ['VT', 10, 1], ['NH', 11, 1],
  ['WA', 1, 2], ['ID', 2, 2], ['MT', 3, 2], ['ND', 4, 2], ['MN', 5, 2], ['IL', 6, 2], ['WI', 7, 2], ['MI', 8, 2], ['NY', 9, 2], ['RI', 10, 2], ['MA', 11, 2],
  ['OR', 1, 3], ['NV', 2, 3], ['WY', 3, 3], ['SD', 4, 3], ['IA', 5, 3], ['IN', 6, 3], ['OH', 7, 3], ['PA', 8, 3], ['NJ', 9, 3], ['CT', 10, 3],
  ['CA', 1, 4], ['UT', 2, 4], ['CO', 3, 4], ['NE', 4, 4], ['MO', 5, 4], ['KY', 6, 4], ['WV', 7, 4], ['VA', 8, 4], ['MD', 9, 4], ['DE', 10, 4],
  ['AZ', 2, 5], ['NM', 3, 5], ['KS', 4, 5], ['AR', 5, 5], ['TN', 6, 5], ['NC', 7, 5], ['SC', 8, 5], ['DC', 9, 5],
  ['OK', 4, 6], ['LA', 5, 6], ['MS', 6, 6], ['AL', 7, 6], ['GA', 8, 6],
  ['HI', 0, 7], ['TX', 4, 7], ['FL', 9, 7], ['PR', 11, 7],
]
const T = 40, G = 5, P = T + G
const AREA_FILL: Record<string, string> = { 'R-NE': 'var(--teal-deep)', 'R-MW': 'var(--teal)', 'R-S': '#5E9C9A', 'R-W': 'var(--teal-light)' }

const fmt = (n: number | null | undefined) => (n == null ? 'A few' : n.toLocaleString('en-US'))

export default function Together() {
  const [d, setD] = useState<Data>(SNAPSHOT as unknown as Data)
  const [live, setLive] = useState(false)

  useEffect(() => {
    let on = true
    fetch(`${APP}/api/public/learning`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (on && j && Array.isArray(j.patterns)) { setD(j); setLive(true) } })
      .catch(() => {})
    return () => { on = false }
  }, [])

  const counts = d.public_counts_visible === true && d.totals && d.map ? { t: d.totals, m: d.map } : null
  const byState = new Map((counts?.m.regions || []).map((r) => [r.code.slice(3), r]))
  const areaOf = new Map<string, Area>()
  for (const a of counts?.m.areas || []) for (const s of a.states || []) areaOf.set(s, a)
  const other = counts ? counts.m.other_states + counts.m.unknown : 0
  const asOf = new Date(d.updated_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <main className="tg">
      <header className="tg-hero">
        <div className="tg-wrap">
          <p className="tg-serial"><span className="tag">Field notes</span><span className="muted">From every family who tracks</span></p>
          <h1>What we&rsquo;re learning, <em>together.</em></h1>
          <p className="tg-lede">
            <strong>{counts ? `${fmt(counts.t.pathfinders)} Pathfinders across ${counts.m.states_count} states.` : d.growth?.line || NEUTRAL_LINE}</strong> A Pathfinder is a parent who logs their child&rsquo;s nights. Put together, with names removed, those nights and labs show patterns no single family could see alone.
          </p>
          <svg className="tg-trail" viewBox="0 0 640 90" aria-hidden="true">
            <path d="M4 70 C 90 70, 110 22, 190 26 S 300 78, 380 60 S 500 10, 636 18" />
            {[[4, 70], [190, 26], [380, 60], [636, 18]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 3 ? 6 : 4} style={{ animationDelay: `${0.5 + i * 0.35}s` }} />)}
          </svg>
        </div>
      </header>

      {counts && (<>
      <section className="tg-section tg-totals" aria-label="Totals">
        <div className="tg-wrap">
          <dl className="tg-stats">
            <div><dt>Pathfinders</dt><dd>{fmt(counts.t.pathfinders)}</dd><span>families who have logged a night</span></div>
            <div><dt>Nights logged</dt><dd>{fmt(counts.t.nights)}</dd><span>by Pathfinders, all time</span></div>
            <div><dt>Children</dt><dd>{counts.t.children}</dd><span>in Plan B</span></div>
            <div><dt>Lab reports read</dt><dd>{counts.t.lab_reports}</dd><span>page by page</span></div>
          </dl>
        </div>
      </section>

      <section className="tg-section" aria-labelledby="tg-map-h">
        <div className="tg-wrap">
          <p className="tg-eyebrow">Fig. 01 &mdash; Pathfinders by state</p>
          <h2 id="tg-map-h">Where Pathfinders <em>are.</em></h2>
          <div className="tg-map">
            <svg viewBox={`0 0 ${12 * P - G} ${8 * P - G}`} role="img" aria-label={`Map of Pathfinders. ${[...counts.m.regions, ...counts.m.areas].map((a) => `${a.name}: ${a.families}`).join(', ')}.`}>
              {TILES.map(([s, c, r], i) => {
                const st = byState.get(s), a = areaOf.get(s)
                const fill = st ? 'var(--ink)' : a ? AREA_FILL[a.code] : 'var(--sand-light)'
                return (
                  <g key={s} className="tg-tile" style={{ animationDelay: `${0.1 + (c + r) * 0.04 + (i % 3) * 0.01}s` }}>
                    <rect x={c * P} y={r * P} width={T} height={T} rx="3" fill={fill} stroke={st || a ? 'none' : 'var(--sand)'} />
                    <text x={c * P + T / 2} y={r * P + T / 2 + 4} textAnchor="middle" className={st || a ? 'on' : ''}>{s}</text>
                  </g>
                )
              })}
            </svg>
            <div className="tg-legend">
              <ol>
                {counts.m.regions.map((r) => <li key={r.code}><i style={{ background: 'var(--ink)' }} /><span>{r.name}</span><b>{r.families}</b></li>)}
                {counts.m.areas.map((a) => <li key={a.code}><i style={{ background: AREA_FILL[a.code] }} /><span>{counts.m.regions.length ? `Rest of the ${a.name}` : `The ${a.name}`}</span><b>{a.families}</b></li>)}
                {other > 0 && <li><i className="empty" /><span>Other states, or not given</span><b>{other}</b></li>}
                {counts.m.countries_outside_us > 0 && <li><i className="empty" /><span>Outside the US</span><b>{counts.m.outside_us ?? `${counts.m.countries_outside_us} ${counts.m.countries_outside_us === 1 ? 'country' : 'countries'}`}</b></li>}
              </ol>
              <p className="tg-cap">A state lights up on its own at 5 Pathfinders. Until then it is counted in its region, and a region shows at 5. Only the state a family enters, never a town or a name.</p>
            </div>
          </div>
        </div>
      </section>

      {d.map_public && <TrackingMap fig="Fig. 02 · Tonight" />}
      </>)}

      <section className="tg-section alt" aria-labelledby="tg-pat-h">
        <div className="tg-wrap">
          <p className="tg-eyebrow">Early answers</p>
          <h2 id="tg-pat-h">What the data is <em>starting to show.</em></h2>
          <p className="tg-body">Early patterns, not proof. Each one is counted across many families, and none of them is a diagnosis for your child.</p>
          <div className="tg-cards">
            {d.patterns.slice(0, 3).map((p, i) => (
              <article key={p.id} className="tg-card" style={{ animationDelay: `${0.1 + i * 0.12}s` }}>
                <p className="tg-card-top"><span className="tg-tag">{p.tag}</span><span className="tg-n">n = {p.n} {p.unit}</span></p>
                <h3>{p.headline}</h3>
                <p className="tg-mean"><span>What it could mean for your child</span>{p.body}</p>
                <p className="tg-doc">Talk with your child&rsquo;s doctor before acting on any pattern.</p>
              </article>
            ))}
          </div>
          <a href="/together/updates" className="tg-weekly" data-track="together.weekly">Weekly updates: what changed each week &rarr;</a>
        </div>
      </section>

      <section className="tg-section" aria-labelledby="tg-win-h">
        <div className="tg-wrap">
          <p className="tg-eyebrow">Wins</p>
          <h2 id="tg-win-h">What got <em>better.</em></h2>
          <ul className="tg-wins">
            {d.wins.map((w) => (
              <li key={w.id}><p>{w.line}</p><span>n = {w.n} {w.unit} · from family records · early, not proof</span></li>
            ))}
          </ul>
          <div className="tg-voices">
            {VOICES.map((v) => (
              <figure key={v.who}>
                <blockquote>&ldquo;{v.q}&rdquo;</blockquote>
                <figcaption>{v.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="tg-section tg-cta" aria-labelledby="tg-cta-h">
        <div className="tg-wrap">
          <p className="tg-eyebrow light">Founding Pathfinders · the first 1,000</p>
          <h2 id="tg-cta-h">Pathfinders see <em>much more.</em></h2>
          <ul className="tg-more">
            <li><b>{d.members.findings}</b> early patterns, not just these 3</li>
            <li>Breakdowns by age, symptom, infection and season</li>
            <li>Families like yours: patterns matched to your child</li>
            <li>The live map of who tracked tonight, and a monthly research note</li>
          </ul>
          <a href={START} className="tg-btn" data-track="together.start">Add your child&rsquo;s nights &rarr; Start free</a>
        </div>
      </section>

      <footer className="tg-foot">
        <div className="tg-wrap">
          <p>{d.note} {live ? `Updated ${asOf}.` : `Snapshot from ${asOf}.`}</p>
        </div>
      </footer>
    </main>
  )
}
