'use client'

import { useEffect, useRef, useState } from 'react'
import { WORLD_ROWS, WORLD_STEP, WORLD_TOP } from './world-dots'

// "A map of all the people tracking daily" and "let users know when tracking is
// low — we need more people spreading the word" (Rachel, 2026-11-29). Counts only,
// from the app's public tracking map (planb-app src/lib/tracking-map.ts): US
// state and country, 5+ families per place, never a town, a pin or a person.
// Drawn as a site figure: a tile map of the states and a dotted world inset.
// Local preview: ?mapdemo=1 (sample numbers, development only), &low=1.

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'

type Region = { code: string; name: string; families: number }
type MapData = {
  families_tracking: number | null
  logged_tonight: number | null
  countries: number
  regions: Region[]
  by_country?: Region[]
  other: number
  low: boolean
  goal: number
}

export const LOW_NUDGE = 'Tracking is light tonight. Share Plan B with one parent who needs it.'

// Off until the map has something to show (Rachel, 2026-11-29). It turns on by
// itself: the app's /api/public/totals says map_public once 50+ families log a
// night and 4+ states have 5+ tracking families, and FoundingTotals swaps itself
// for this map. NEXT_PUBLIC_MAP_PUBLIC=on forces it on (previews, overrides).
// Even then it draws nothing until the app says public counts are on
// (public_counts_visible: 500+ Pathfinders, Rachel 2026-11-30).
export const MAP_PUBLIC = process.env.NEXT_PUBLIC_MAP_PUBLIC === 'on'

export function mapLine(m: Pick<MapData, 'families_tracking' | 'logged_tonight' | 'countries'>): string {
  const fam = m.families_tracking == null ? 'Families' : `${m.families_tracking.toLocaleString('en-US')} ${m.families_tracking === 1 ? 'family' : 'families'}`
  const parts = [`${fam} tracking`]
  if (m.countries > 0) parts.push(`${m.countries} ${m.countries === 1 ? 'country' : 'countries'}`)
  parts.push(m.logged_tonight == null ? 'a few logged tonight' : `${m.logged_tonight.toLocaleString('en-US')} logged tonight`)
  return parts.join(' · ')
}

// US tile grid: [state, column, row].
const TILES: Array<[string, number, number]> = [
  ['AK', 0, 0], ['ME', 11, 0],
  ['VT', 10, 1], ['NH', 11, 1],
  ['WA', 1, 2], ['ID', 2, 2], ['MT', 3, 2], ['ND', 4, 2], ['MN', 5, 2], ['IL', 6, 2], ['WI', 7, 2], ['MI', 8, 2], ['NY', 9, 2], ['RI', 10, 2], ['MA', 11, 2],
  ['OR', 1, 3], ['NV', 2, 3], ['WY', 3, 3], ['SD', 4, 3], ['IA', 5, 3], ['IN', 6, 3], ['OH', 7, 3], ['PA', 8, 3], ['NJ', 9, 3], ['CT', 10, 3],
  ['CA', 1, 4], ['UT', 2, 4], ['CO', 3, 4], ['NE', 4, 4], ['MO', 5, 4], ['KY', 6, 4], ['WV', 7, 4], ['VA', 8, 4], ['MD', 9, 4], ['DE', 10, 4],
  ['AZ', 2, 5], ['NM', 3, 5], ['KS', 4, 5], ['AR', 5, 5], ['TN', 6, 5], ['NC', 7, 5], ['SC', 8, 5], ['DC', 9, 5],
  ['OK', 4, 6], ['LA', 5, 6], ['MS', 6, 6], ['AL', 7, 6], ['GA', 8, 6],
  ['HI', 0, 7], ['TX', 4, 7], ['FL', 9, 7], ['PR', 11, 7],
]
const T = 40, G = 5, P = T + G

// Where each country's marker sits on the world inset (lon, lat).
const COUNTRY_AT: Record<string, [number, number]> = { US: [-98, 39], CA: [-100, 57], UK: [-2, 53], IE: [-8, 53], AU: [134, -25], NZ: [172, -41] }
const D = 6
const wx = (lon: number) => ((lon + 180) / WORLD_STEP) * D
const wy = (lat: number) => ((WORLD_TOP - lat) / WORLD_STEP) * D
const WORLD_DOTS = WORLD_ROWS.flatMap((r, y) => [...r].map((c, x) => (c === '1' ? [x * D + D / 2, y * D + D / 2] : null)).filter(Boolean) as number[][])

const SAMPLE: MapData = {
  families_tracking: 184, logged_tonight: 61, countries: 4, other: 47, low: false, goal: 70,
  regions: ([['CA', 'California', 24], ['FL', 'Florida', 19], ['TX', 'Texas', 15], ['NY', 'New York', 13], ['IL', 'Illinois', 11], ['CO', 'Colorado', 9], ['NJ', 'New Jersey', 8], ['PA', 'Pennsylvania', 8], ['WA', 'Washington', 7], ['GA', 'Georgia', 6], ['NC', 'North Carolina', 6], ['OR', 'Oregon', 5]] as const).map(([s, name, n]) => ({ code: `US-${s}`, name, families: n })),
  by_country: [{ code: 'US', name: 'United States', families: 171 }, { code: 'CA', name: 'Canada', families: 6 }],
}

function shade(n: number, max: number) {
  const t = max ? n / max : 0
  return t > 0.75 ? 'var(--teal-deep)' : t > 0.5 ? 'var(--teal)' : t > 0.25 ? '#5E9C9A' : 'var(--teal-light)'
}

export default function TrackingMap({ fig = 'Fig. 06' }: { fig?: string }) {
  const ref = useRef<HTMLElement | null>(null)
  const [on, setOn] = useState(false)
  const [m, setM] = useState<MapData | null>(null)
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    if (process.env.NODE_ENV === 'development' && sp.get('mapdemo')) {
      const low = !!sp.get('low')
      Promise.resolve().then(() => { setDemo(true); setM(low ? { ...SAMPLE, logged_tonight: 38, low: true } : SAMPLE) })
      return
    }
    let live = true
    fetch(`${APP}/api/public/tracking-map`).then((r) => (r.ok ? r.json() : null)).then((j) => { if (live && j && j.public_counts_visible === true && typeof j.low === 'boolean') setM(j) }).catch(() => {})
    return () => { live = false }
  }, [])

  useEffect(() => {
    if (!m) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { Promise.resolve().then(() => setOn(true)); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [m])

  if (!m) return null

  const byState = new Map((m?.regions || []).filter((r) => r.code.startsWith('US-')).map((r) => [r.code.slice(3), r]))
  const abroad = (m?.regions || []).filter((r) => !r.code.startsWith('US-'))
  const max = Math.max(0, ...[...byState.values()].map((r) => r.families))
  const countryMarks = (m?.by_country || []).filter((c) => COUNTRY_AT[c.code])
  const shown = [...byState.values(), ...abroad]

  return (
    <section ref={ref} className={`tm${on ? ' on' : ''}`} id="tracking-map" aria-labelledby="tm-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="tm-in">
        <div className="tm-head"><p className="tm-fig">{`${fig} — Who is tracking`}</p><p className="tm-by">Counts only · never a town or a name</p></div>
        <h2 className="tm-title" id="tm-title">Families tracking, <em>night by night.</em></h2>
        <p className="tm-live" aria-live="polite">
          <span className="tm-pulse" aria-hidden />
          {m ? mapLine(m) : 'Families across the country are tracking'}
          {demo && <span className="tm-sample">Sample</span>}
        </p>

        <div className="tm-grid">
          <figure className="tm-plate">
            <div className="tm-plate-h"><span className="tm-k">United States, by state</span><span className="tm-k">{shown.length ? `${byState.size} ${byState.size === 1 ? 'state' : 'states'} shown` : 'Filling in'}</span></div>
            <svg viewBox={`0 0 ${12 * P - G} ${8 * P - G}`} role="img" aria-label={byState.size ? `Map of US states with 5 or more tracking families: ${[...byState.values()].map((r) => `${r.name} ${r.families}`).join(', ')}.` : 'Map of US states. No state has 5 or more tracking families yet.'}>
              {TILES.map(([s, c, r], i) => {
                const hit = byState.get(s)
                return (
                  <g key={s} className="tm-tile" style={{ transitionDelay: `${0.15 + (c + r) * 0.045 + (i % 3) * 0.01}s` }}>
                    <rect x={c * P} y={r * P} width={T} height={T} rx="3" fill={hit ? shade(hit.families, max) : 'var(--sand-light)'} stroke={hit ? 'none' : 'var(--sand)'} />
                    <text x={c * P + T / 2} y={r * P + (hit ? 17 : T / 2 + 4)} textAnchor="middle" className={hit ? 'tm-ab is-on' : 'tm-ab'}>{s}</text>
                    {hit && <text x={c * P + T / 2} y={r * P + 32} textAnchor="middle" className="tm-n">{hit.families}</text>}
                    {hit && <title>{`${hit.name}: ${hit.families} families tracking`}</title>}
                  </g>
                )
              })}
            </svg>
          </figure>

          <div className="tm-side">
            <figure className="tm-world">
              <div className="tm-plate-h"><span className="tm-k">The world</span><span className="tm-k">{m ? `${m.countries} ${m.countries === 1 ? 'country' : 'countries'}` : ''}</span></div>
              <svg viewBox={`0 0 ${WORLD_ROWS[0].length * D} ${WORLD_ROWS.length * D}`} role="img" aria-label={countryMarks.length ? `World map. Countries with 5 or more tracking families: ${countryMarks.map((c) => c.name).join(', ')}.` : 'World map.'}>
                {WORLD_DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.35" className="tm-dot" />)}
                {countryMarks.map((c) => {
                  const [lon, lat] = COUNTRY_AT[c.code]
                  return (
                    <g key={c.code}>
                      <circle cx={wx(lon)} cy={wy(lat)} r="11" className="tm-ring" />
                      <circle cx={wx(lon)} cy={wy(lat)} r="4.5" className="tm-mark" />
                      <title>{`${c.name}: ${c.families} families tracking`}</title>
                    </g>
                  )
                })}
              </svg>
            </figure>

            <ol className="tm-list">
              {shown.slice(0, 8).map((r) => (
                <li key={r.code}><span>{r.name}</span><b>{r.families}</b></li>
              ))}
              <li className="tm-other"><span>{shown.length ? 'Other states and countries' : 'All states and countries'}</span><b>{m ? (m.families_tracking == null ? 'a few' : m.other + (shown.length > 8 ? shown.slice(8).reduce((t, r) => t + r.families, 0) : 0)) : ''}</b></li>
            </ol>
            <p className="tm-cap">A state appears once 5 or more families there are tracking; smaller groups are counted in Other. Location is only the state or country a family enters, never a town or an address.</p>
          </div>
        </div>

        {m?.low && (
          <div className="tm-low" role="note">
            <p>{LOW_NUDGE}</p>
            <a href="/share" className="cta-teal" data-track="tracking_map.share">Share Plan B</a>
          </div>
        )}
      </div>
    </section>
  )
}

const CSS = `
section.tm{padding:clamp(56px,7vw,96px) 24px;background:var(--cream-light,#F5F7F6);color:var(--ink);border-top:1px solid var(--sand)}
.tm-in{max-width:1200px;margin:0 auto;border-top:1px solid var(--ink);padding-top:20px}
.tm-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;margin:0 0 18px}
.tm-fig{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0}
.tm-by{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0}
section.tm h2.tm-title{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 14px;max-width:900px;color:var(--ink)}
section.tm h2.tm-title em{color:var(--teal)}
.tm-live{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.35;color:var(--ink);margin:0 0 clamp(22px,3.6vw,34px)}
.tm-pulse{display:inline-block;vertical-align:middle;margin:0 10px 4px 0;width:10px;height:10px;border-radius:50%;background:var(--teal);box-shadow:0 0 0 0 rgba(46,110,112,.45);animation:tmPulse 2.4s ease-out infinite;flex:none}
.tm-sample{display:inline-block;vertical-align:middle;margin-inline-start:10px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--signal);border:1px solid var(--signal);padding:3px 7px;border-radius:2px}
.tm-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);border-top:1px solid var(--sand);border-bottom:1px solid var(--sand)}
.tm-plate{margin:0;padding:16px clamp(0px,2vw,24px) 16px 0;border-inline-end:1px solid var(--sand)}
.tm-plate-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 10px}
.tm-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark)}
.tm-plate svg,.tm-world svg{width:100%;height:auto;display:block}
.tm-tile{opacity:0;transform:translateY(4px);transition:opacity .5s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.tm.on .tm-tile{opacity:1;transform:none}
.tm-ab{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.08em;fill:var(--sand-dark)}
.tm-ab.is-on{fill:#fff;font-weight:600}
.tm-n{font-family:var(--font-display);font-size:14px;fill:#fff}
.tm-side{padding:16px 0 16px clamp(18px,2.6vw,32px);display:flex;flex-direction:column;gap:14px}
.tm-world{margin:0}
.tm-dot{fill:var(--sand-dark);opacity:.38}
.tm-mark{fill:var(--teal)}
.tm-ring{fill:none;stroke:var(--teal);stroke-width:1.2;opacity:0;transform-box:fill-box;transform-origin:center}
.tm.on .tm-ring{animation:tmRing 2.8s ease-out .8s infinite}
.tm-list{list-style:none;margin:0;padding:0}
.tm-list li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid var(--sand);font-size:var(--t-body)}
.tm-list li:first-child{border-top:1px solid var(--ink)}
.tm-list b{font-family:var(--font-mono);font-weight:500;color:var(--teal)}
.tm-list li.tm-other span{color:var(--ink-soft)}
.tm-list li.tm-other b{color:var(--sand-dark)}
.tm-cap{font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;margin:0}
.tm-low{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;margin-top:clamp(20px,3vw,28px);padding:clamp(18px,2.6vw,24px);background:#fff;border:1px solid var(--teal-light);border-inline-start:4px solid var(--teal);border-radius:4px}
.tm-low p{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.35;color:var(--ink);margin:0;max-width:720px}
section.tm a.cta-teal{color:#fff;white-space:nowrap}
@keyframes tmPulse{0%{box-shadow:0 0 0 0 rgba(46,110,112,.45)}70%{box-shadow:0 0 0 10px rgba(46,110,112,0)}100%{box-shadow:0 0 0 0 rgba(46,110,112,0)}}
@keyframes tmRing{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:scale(1.6)}}
@media (max-width:860px){.tm-grid{grid-template-columns:1fr}.tm-plate{border-inline-end:0;padding-inline-end:0;border-bottom:1px solid var(--sand)}.tm-side{padding-inline-start:0}}
@media (max-width:760px){section.tm{padding-left:16px;padding-right:16px}.tm-low .cta-teal{width:100%;text-align:center}}
@media (prefers-reduced-motion:reduce){.tm-tile{opacity:1;transform:none;transition:none}.tm-pulse,.tm-ring{animation:none!important}}
`
