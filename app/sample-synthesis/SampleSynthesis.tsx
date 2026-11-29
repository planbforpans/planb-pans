'use client'

// A sample synthesis, drawn the way a real one renders in the app (StoryTimeline,
// SynthesisGraphics, the flare chart, the decision tree), fed by an INVENTED child.
// Rachel, 2026-11-29: "The examples of synthesis on the website don't have the
// killer graphics and the timeline. We need that."

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  CHART_EVENTS, DRAWS, FLARES, GAPS, GAP_STATES, KID, KINDS, NIGHTS, STEPS, STORY, TESTS, THEORIES, TRACK, TREE, TRENDS,
  type Trend,
} from './wren'

const APP = 'https://app.planbforpans.com'
const SIGNUP = `${APP}/signup?from=sample-synthesis`
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const T = (d: string) => Date.parse(d + 'T00:00:00Z')
const fmt = (d: string) => `${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`
const fmtShort = (d: string) => `${MON[+d.slice(5, 7) - 1]} ’${d.slice(2, 4)}`
const fmtDay = (d: string) => `${MON[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}`

// "armed" hides the animated parts only once JS is running; "on" plays them when
// the figure scrolls into view. Reduced motion (and no JS) shows everything still.
function useReveal<E extends Element>() {
  const ref = useRef<E | null>(null)
  const [state, setState] = useState<'' | 'armed' | 'on'>('')
  useIso(() => {
    const el = ref.current
    if (!el) return
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (still || typeof IntersectionObserver === 'undefined') { setState('on'); return }
    setState('armed')
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setState('on'); io.disconnect() } }, { threshold: 0.18 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, cls: state }
}

function useWidth<E extends Element>(fallback: number) {
  const ref = useRef<E | null>(null)
  const [w, setW] = useState(fallback)
  useIso(() => {
    const el = ref.current
    if (!el) return
    const set = () => setW(Math.max(280, Math.round(el.clientWidth)))
    set()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, w }
}

function Fig({ id, n, label, title, intro, children, tint }: { id: string; n: string; label: string; title: React.ReactNode; intro?: React.ReactNode; children: React.ReactNode; tint?: boolean }) {
  const r = useReveal<HTMLElement>()
  return (
    <section id={id} ref={r.ref} className={`ss-fig ${r.cls}${tint ? ' tint' : ''}`}>
      <div className="ss-in">
        <div className="ss-fighead">
          <p className="ss-fign">Fig. {n}</p>
          <p className="ss-figl">{label}</p>
        </div>
        <h2 className="ss-h2">{title}</h2>
        {intro && <p className="ss-intro">{intro}</p>}
        {children}
      </div>
    </section>
  )
}

/* ─────────────────────────── Hero ─────────────────────────── */

const nightsLogged = NIGHTS.filter((n) => n.s != null).length
const avg = (xs: number[]) => Math.round((xs.reduce((a, b) => a + b, 0) / Math.max(1, xs.length)) * 10) / 10
const inFlare = (d: string) => FLARES.some((f) => d >= f.start && d <= f.end)
const septAvg = avg(NIGHTS.filter((n) => n.s != null && n.d < '2026-10-01' && !inFlare(n.d)).map((n) => n.s as number))
const lateAvg = avg(NIGHTS.slice(-26).filter((n) => n.s != null && !inFlare(n.d)).map((n) => n.s as number))

function Hero() {
  return (
    <header className="ss-hero graph-paper">
      <div className="ss-in ss-hero-grid">
        <div>
          <p className="ss-eyebrow ss-rise" style={{ ['--d' as string]: '0ms' }}><span>Free Sample Synthesis</span></p>
          <h1 className="ss-h1 ss-h1-free ss-rise" style={{ ['--d' as string]: '90ms' }}>
            Every family who completes an intake receives a synthesis like this <em>&mdash; free.</em>
          </h1>
          <div className="ss-explain ss-rise" style={{ ['--d' as string]: '180ms' }}>
            <p>A synthesis brings your child&rsquo;s full history, lab results and daily tracking into one written report.</p>
            <p>It highlights key findings, identifies gaps in testing, lists recommended tests with billing codes and rationale, and outlines next steps.</p>
            <p>It is designed to support your conversations with your child&rsquo;s physician. It is not medical advice.</p>
          </div>
          <div className="ss-ctas ss-rise" style={{ ['--d' as string]: '270ms' }}>
            <a href={SIGNUP} className="cta-teal">Start your free intake</a>
            <a href="#story" className="link-sweep ss-jump">Read Wren&rsquo;s &darr;</a>
          </div>
          <p className="ss-fine ss-rise" style={{ ['--d' as string]: '340ms' }}>
            Wren is invented. Every name, date and number on this page is made up to show the format. No real child&rsquo;s information is used.
          </p>
        </div>
        <aside className="ss-card ss-rise" style={{ ['--d' as string]: '200ms' }} aria-label="Summary of the sample">
          <p className="ss-card-top"><span>Plan B · Synthesis</span><span>Sample</span></p>
          <p className="ss-card-name">{KID.name}, age {KID.age}</p>
          <dl className="ss-card-dl">
            <div><dt>Story events</dt><dd>{STORY.length}</dd></div>
            <div><dt>Lab days on file</dt><dd>{DRAWS.length}</dd></div>
            <div><dt>Nights tracked</dt><dd>{nightsLogged}</dd></div>
            <div><dt>Tests to ask for</dt><dd>{TESTS.length}</dd></div>
          </dl>
          <p className="ss-card-k">Leading theory</p>
          <p className="ss-card-v">{THEORIES[0].name}</p>
          <p className="ss-card-k">Getting better</p>
          <p className="ss-card-v">Flares went from {FLARES[0].days} nights to {FLARES[1].days}.</p>
        </aside>
      </div>
      <nav className="ss-in ss-key ss-rise" style={{ ['--d' as string]: '400ms' }} aria-label="What is in this sample">
        <p className="ss-key-t">What you are looking at</p>
        <ol>
          {[['story', 'Timeline', 'Her story, birth to now'], ['nights', 'Patterns', 'What the flares follow'], ['labs', 'Labs', 'Every result, in order'], ['next', 'Next steps', 'What to ask for and do']].map(([h, l, d], i) => (
            <li key={h}><a href={`#${h}`}><span className="ss-key-n">0{i + 1}</span><span className="ss-key-l">{l}</span><span className="ss-key-d">{d}</span></a></li>
          ))}
        </ol>
      </nav>
    </header>
  )
}

/* ─────────────────────── The short version ─────────────────────── */

function Short() {
  return (
    <Fig id="short" n="00" label="The short version" title={<>Three things stand out. <em>Four are getting better.</em></>}>
      <div className="ss-short">
        <p className="ss-tldr ss-fade" style={{ ['--d' as string]: '80ms' }}>
          Wren&rsquo;s symptoms crept in over months after a strep throat at five, and every big flare since has followed an infection in the house.
          The first move is to find where strep is hiding, in her and in the people around her, before anything else is added.
        </p>
        <div className="ss-two">
          <div className="ss-col ss-fade" style={{ ['--d' as string]: '200ms' }}>
            <p className="ss-k">What stands out</p>
            <ol className="ss-list">
              <li><b>Flares follow infections at home.</b> Strep at five, croup with a steroid burst at six, her brother&rsquo;s strep this January.</li>
              <li><b>It didn&rsquo;t start overnight.</b> The checking and hand-washing built slowly through 2023. PANS doesn&rsquo;t have to be sudden.</li>
              <li><b>Hard evenings come long after food.</b> Seven of her nine worst evenings came three or more hours after she last ate.</li>
            </ol>
          </div>
          <div className="ss-col good ss-fade" style={{ ['--d' as string]: '320ms' }}>
            <p className="ss-k">What&rsquo;s getting better</p>
            <ol className="ss-list">
              <li><b>Flares are shorter.</b> {FLARES[0].days} nights in October, {FLARES[1].days} in November.</li>
              <li><b>Her baseline is lower.</b> Average hard-day score {septAvg} in September, {lateAvg} in the last weeks.</li>
              <li><b>ASO is back in range.</b> 412 down to 176.</li>
              <li><b>Vitamin D is back in range.</b> 18 up to 41.</li>
            </ol>
          </div>
        </div>
      </div>
    </Fig>
  )
}

/* ─────────────────────── Story timeline ─────────────────────── */

function Story() {
  const [sel, setSel] = useState<number | null>(null)
  const r = useReveal<HTMLElement>()
  const n = STORY.length
  const cur = sel != null ? STORY[sel] : null
  return (
    <section id="story" ref={r.ref} className={`ss-fig tint ${r.cls}`}>
      <div className="ss-in">
        <div className="ss-fighead">
          <p className="ss-fign">Fig. 01</p>
          <p className="ss-figl">Wren&rsquo;s story, birth to now</p>
        </div>
        <div className="stl-head">
          <h2 className="ss-h2">Everything that happened, <em>on one line.</em></h2>
          <div className="stl-legend">
            {Object.entries(KINDS).map(([k, v]) => <span key={k}><i style={{ background: v.color }} />{v.label}</span>)}
          </div>
        </div>
        <div className="stl-track" style={{ ['--n' as string]: n, ['--dur' as string]: `${(n * 0.28).toFixed(2)}s` }}>
          <div className="stl-axis" />
          {STORY.map((e, i) => {
            const c = KINDS[e.kind].color
            return (
              <button
                type="button"
                key={i}
                className={`stl-ev ${i % 2 ? 'dn' : 'up'}${sel === i ? ' on' : ''}`}
                style={{ ['--i' as string]: i, ['--k' as string]: c, ['--d' as string]: `${(0.3 + (i + 0.5) * 0.28).toFixed(2)}s` }}
                onClick={() => setSel(sel === i ? null : i)}
                onMouseEnter={() => setSel(i)}
                aria-label={`${KINDS[e.kind].label}, ${e.when}: ${e.what}`}
                aria-pressed={sel === i}
              >
                <span className="stl-dot" />
                <span className="stl-card">
                  <span className="stl-when">{e.when}</span>
                  <span className="stl-what">{e.what}</span>
                </span>
              </button>
            )
          })}
        </div>
        <div className="stl-detail" aria-live="polite">
          {cur ? (
            <>
              <span className="stl-dwhen" style={{ color: KINDS[cur.kind].color }}>{cur.when} · age {cur.age}{cur.approx ? ' · approx.' : ''}</span>
              <span className="stl-dwhat">{cur.what}</span>
              {cur.after && <span className="stl-dresp">After: {cur.after}</span>}
            </>
          ) : (
            <span className="stl-hint">Tap any point to read it in full.</span>
          )}
        </div>
        <p className="ss-note">
          Built from what a parent tells Minta and every record they upload, birth to now. Timing only: two things close together on this line are not proof one caused the other.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────── The nights (flare chart) ─────────────────────── */

function Nights() {
  const box = useWidth<HTMLDivElement>(900)
  const W = box.w, H = W < 560 ? 230 : 290
  const L = 30, R = 10, Tp = 30, B = 26
  const t0 = T(NIGHTS[0].d), t1 = T(NIGHTS[NIGHTS.length - 1].d)
  const x = (d: string) => L + ((T(d) - t0) / (t1 - t0)) * (W - L - R)
  const y = (v: number) => Tp + (1 - v / 10) * (H - Tp - B)
  const segs: string[] = []
  let cur = ''
  for (const p of NIGHTS) {
    if (p.s == null) { if (cur) segs.push(cur); cur = ''; continue }
    cur += `${cur ? 'L' : 'M'}${x(p.d).toFixed(1)},${y(p.s).toFixed(1)}`
  }
  if (cur) segs.push(cur)
  const line = segs.join(' ')
  const area = segs.map((s) => {
    const pts = s.slice(1).split('L').map((q) => q.split(',').map(Number))
    return `M${pts[0][0]},${y(0)} L${pts.map((p) => p.join(',')).join(' L')} L${pts[pts.length - 1][0]},${y(0)} Z`
  }).join(' ')
  const months = ['2026-09-01', '2026-10-01', '2026-11-01'].filter((d) => T(d) >= t0)
  return (
    <Fig id="nights" n="02" label="How Wren’s nights went" title={<>What the flares <em>actually follow.</em></>}
      intro={<>Each night a parent taps a few ratings. Minta draws them as one &ldquo;hard day&rdquo; line and marks what happened around it: illnesses in red, changes at home in teal.</>}>
      <div className="ss-stats">
        <div className="ss-fade" style={{ ['--d' as string]: '60ms' }}><b>{FLARES[0].days} → {FLARES[1].days}</b><span>nights per flare, October to November</span></div>
        <div className="ss-fade" style={{ ['--d' as string]: '160ms' }}><b>{septAvg} → {lateAvg}</b><span>average hard-day score, outside flares</span></div>
        <div className="ss-fade" style={{ ['--d' as string]: '260ms' }}><b>7 of 9</b><span>worst evenings came 3+ hours after food</span></div>
      </div>
      <div ref={box.ref} className="ss-plate">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label={`Hard-day score over ${nightsLogged} nights. Two flares: ${FLARES.map((f) => `${fmtDay(f.start)} to ${fmtDay(f.end)}, ${f.days} nights`).join('; ')}.`} style={{ display: 'block', overflow: 'visible' }}>
          {[0, 5, 10].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--rule)" strokeDasharray={v ? '3 4' : undefined} />
              <text x={L - 8} y={y(v) + 3.5} textAnchor="end" className="ss-ax">{v}</text>
            </g>
          ))}
          {FLARES.map((f, i) => {
            const x0 = x(f.start) - 3, x1 = x(f.end) + 3
            return (
              <g key={f.start} className="ss-pop" style={{ ['--d' as string]: `${1300 + i * 200}ms` }}>
                <rect x={x0} y={Tp - 6} width={x1 - x0} height={H - Tp - B + 6} fill="var(--signal)" fillOpacity={0.08} />
                <line x1={x0} x2={x1} y1={Tp - 6} y2={Tp - 6} stroke="var(--signal)" strokeWidth={2} />
                <text x={(x0 + x1) / 2} y={Tp - 12} textAnchor="middle" className="ss-ax strong" fill="var(--signal)">{f.days} nights</text>
              </g>
            )
          })}
          <path d={area} fill="var(--teal)" fillOpacity={0.1} className="ss-fadein" style={{ ['--d' as string]: '900ms' }} />
          <path d={line} pathLength={1} fill="none" stroke="var(--teal)" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" className="ss-draw" />
          {CHART_EVENTS.map((e, i) => (
            <g key={e.d} className="ss-pop" style={{ ['--d' as string]: `${1500 + i * 140}ms` }}>
              <line x1={x(e.d)} x2={x(e.d)} y1={Tp} y2={H - B} stroke={e.tone === 'ill' ? 'var(--signal)' : 'var(--teal)'} strokeDasharray="4 4" strokeOpacity={0.7} />
              <circle cx={x(e.d)} cy={H - B} r={9} fill={e.tone === 'ill' ? 'var(--signal)' : 'var(--teal)'} />
              <text x={x(e.d)} y={H - B + 3.5} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fff" fontFamily="var(--font-mono)">{i + 1}</text>
            </g>
          ))}
          {months.map((m) => (
            <text key={m} x={x(m)} y={H - 4} className="ss-ax" textAnchor={T(m) === t0 ? 'start' : 'middle'}>{MON[+m.slice(5, 7) - 1]}</text>
          ))}
        </svg>
      </div>
      <ol className="ss-evs">
        {CHART_EVENTS.map((e, i) => (
          <li key={e.d} className="ss-fade" style={{ ['--d' as string]: `${1600 + i * 120}ms` }}>
            <i className={e.tone}>{i + 1}</i><span className="d">{fmtDay(e.d)}</span>{e.label}
          </li>
        ))}
      </ol>
      <p className="ss-note">0 is a calm day, 10 the hardest. Gaps are nights nobody logged, and that&rsquo;s fine. The October flare began two days after her brother&rsquo;s sore throat; the November one came with a cold and ended twice as fast.</p>
    </Fig>
  )
}

/* ─────────────────────── The labs ─────────────────────── */

const STATUS: Record<Trend['status'], { label: string; color: string }> = {
  back_in_range: { label: 'Back in range', color: '#2E7D5B' },
  now_out: { label: 'Now out of range', color: 'var(--signal)' },
  still_out: { label: 'Still out of range', color: '#A8741A' },
}

function TrendCard({ tr, i }: { tr: Trend; i: number }) {
  const W = 300, H = 104, L = 8, R = 8, Tp = 18, B = 22
  const pos = (v: number) => (v - tr.lo) / (tr.hi - tr.lo)
  const pts = tr.points.map((p) => ({ ...p, pos: pos(p.v), out: p.v < tr.lo || p.v > tr.hi }))
  const lo = Math.min(-0.15, ...pts.map((p) => p.pos)), hi = Math.max(1.15, ...pts.map((p) => p.pos))
  const y = (p: number) => Tp + (1 - (p - lo) / (hi - lo)) * (H - Tp - B)
  const a = T(pts[0].date), b = T(pts[pts.length - 1].date)
  const x = (d: string) => L + 16 + ((T(d) - a) / Math.max(1, b - a)) * (W - L - R - 32)
  const path = pts.map((p, k) => `${k ? 'L' : 'M'}${x(p.date).toFixed(1)},${y(p.pos).toFixed(1)}`).join(' ')
  const st = STATUS[tr.status]
  const dl = 400 + i * 160
  return (
    <div className="ss-trend">
      <div className="ss-trend-h">
        <b>{tr.name}</b>
        <span className="ss-fade" style={{ ['--d' as string]: `${dl + 900}ms`, color: st.color }}>{st.label}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${tr.name}: ${tr.points.map((p) => `${p.v} in ${fmt(p.date)}`).join(', ')}. Normal range ${tr.lo}–${tr.hi} ${tr.unit}. ${st.label}.`} style={{ display: 'block', overflow: 'visible' }}>
        <rect x={L} y={y(1)} width={W - L - R} height={y(0) - y(1)} fill="#DCEBE7" rx={3} />
        <path d={path} pathLength={1} fill="none" stroke="var(--teal-deep)" strokeWidth={2} className="ss-draw" style={{ ['--d' as string]: `${dl}ms`, ['--dur' as string]: '1s' }} />
        {pts.map((p, k) => (
          <g key={p.date} className="ss-pop" style={{ ['--d' as string]: `${dl + 200 + k * 180}ms` }}>
            <circle cx={x(p.date)} cy={y(p.pos)} r={5} fill={p.out ? 'var(--signal)' : 'var(--teal-deep)'} stroke="#fff" strokeWidth={1.5} />
            <text x={x(p.date)} y={y(p.pos) - 9} textAnchor="middle" fontSize={11} fontWeight={700} fill={p.out ? 'var(--signal)' : 'var(--ink)'} fontFamily="var(--font-body)">{p.v}</text>
            {(k === 0 || k === pts.length - 1) && <text x={x(p.date)} y={H - 5} textAnchor={k === 0 ? 'start' : 'end'} className="ss-ax">{fmtShort(p.date)}</text>}
          </g>
        ))}
      </svg>
      <p className="ss-trend-n"><i />Normal range {tr.lo}–{tr.hi} {tr.unit}. {tr.note}</p>
    </div>
  )
}

function Labs() {
  const box = useWidth<HTMLDivElement>(900)
  const W = box.w, Y = 46, L = 14, R = 14
  const t0 = T(KID.born), t1 = T(KID.today)
  const x = (d: string) => L + ((T(d) - t0) / (t1 - t0)) * (W - L - R)
  const years = (t1 - t0) / (365.25 * 864e5)
  let step = 1
  while ((W - L - R) * (step / years) < 52) step++
  const ages: Array<{ x: number; a: number }> = []
  for (let a = step; a < years; a += step) {
    const d = new Date(t0); d.setUTCFullYear(d.getUTCFullYear() + a)
    ages.push({ x: x(d.toISOString().slice(0, 10)), a })
  }
  const [pick, setPick] = useState<number | null>(null)
  const cur = pick != null ? DRAWS[pick] : null
  return (
    <Fig id="labs" n="03" label="What the labs show" title={<>Her labs, <em>birth to today.</em></>}
      intro={<>Every lab day on file, placed on her life. Then each result tested more than once, drawn against the lab&rsquo;s own normal range, so you can see what&rsquo;s getting better as well as what isn&rsquo;t.</>}>
      <div ref={box.ref} className="ss-plate">
        <svg viewBox={`0 0 ${W} 100`} width="100%" height={100} role="img" aria-label={`${DRAWS.length} lab days between birth and today`} style={{ display: 'block', overflow: 'visible' }}>
          <line x1={L} x2={W - R} y1={Y} y2={Y} stroke="var(--sand-dark)" strokeWidth={2} pathLength={1} className="ss-draw" style={{ ['--dur' as string]: '1.1s' }} />
          {ages.map((g) => (
            <g key={g.a} className="ss-fadein" style={{ ['--d' as string]: '500ms' }}>
              <line x1={g.x} x2={g.x} y1={Y - 4} y2={Y + 4} stroke="var(--sand-dark)" />
              <text x={g.x} y={Y + 22} textAnchor="middle" className="ss-ax">age {g.a}</text>
            </g>
          ))}
          <text x={L} y={Y + 44} className="ss-ax">Born {fmt(KID.born)}</text>
          <text x={W - R} y={Y + 44} textAnchor="end" className="ss-ax">Today</text>
          {DRAWS.map((d, i) => {
            const r = Math.min(10, 4 + Math.sqrt(d.count) * 0.9)
            return (
              <g key={d.date} className="ss-pop" style={{ ['--d' as string]: `${500 + i * 150}ms`, cursor: 'pointer' }} onMouseEnter={() => setPick(i)} onClick={() => setPick(i)}>
                <title>{`${fmt(d.date)} · ${d.count} results${d.flagged ? `, ${d.flagged} out of range` : ''} · ${d.labs}`}</title>
                <circle cx={x(d.date)} cy={Y} r={r} fill="var(--teal)" fillOpacity={pick === i ? 1 : 0.75} />
                {d.flagged > 0 && <circle cx={x(d.date)} cy={Y} r={r + 3} fill="none" stroke="var(--signal)" strokeWidth={1.4} />}
              </g>
            )
          })}
        </svg>
      </div>
      <div className="ss-labkey">
        <span><i className="dot" />a day labs were drawn (bigger = more tested)</span>
        <span><i className="ring" />something came back out of range</span>
      </div>
      <p className="ss-labcap" aria-live="polite">
        {cur
          ? <><b>{fmt(cur.date)}</b> · {cur.labs} · {cur.count} result{cur.count === 1 ? '' : 's'}{cur.flagged ? `, ${cur.flagged} out of range` : ''}</>
          : <>{DRAWS.length} lab days. Nothing between age 2 and age 5, and the strep at five was only a rapid test. Tap a dot.</>}
      </p>
      <div className="ss-trends">
        {TRENDS.map((t, i) => <TrendCard key={t.name} tr={t} i={i} />)}
      </div>
      <p className="ss-note">A line here is a picture of the numbers, not a diagnosis. Every number in a real synthesis is checked against the uploaded report.</p>
    </Fig>
  )
}

/* ─────────────────────── Theories ─────────────────────── */

function Theories() {
  const [open, setOpen] = useState(0)
  return (
    <Fig id="theories" n="04" label="Where Minta’s thinking is going" title={<>What could be driving this, <em>most to least likely.</em></>} tint
      intro={<>A ranking, not a diagnosis. Each theory comes with the one test that settles it, and what a positive and a normal result would each change.</>}>
      <div className="ss-ladder">
        {THEORIES.map((t, i) => (
          <div key={t.name} className={`ss-rung${open === i ? ' open' : ''}`}>
            <button type="button" className="ss-rung-btn" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span className="ss-rung-top">
                <b>{t.name}</b>
                <em className={t.level === 'Leading' ? 'lead' : ''}>{t.level}</em>
              </span>
              <span className="ss-bar"><span className="ss-barfill" style={{ width: `${t.w}%`, ['--d' as string]: `${200 + i * 160}ms`, background: t.level === 'Leading' ? 'var(--teal-deep)' : t.level === 'Possible' ? 'var(--teal)' : 'var(--teal-light)' }} /></span>
            </button>
            {open === i && (
              <div className="ss-rung-body">
                <p><span>Why we think so</span>{t.why}</p>
                <p><span>The test</span>{t.test}</p>
                {t.ifYes !== '—' && <p><span>If positive</span>{t.ifYes}</p>}
                {t.ifNo !== '—' && <p><span>If normal</span>{t.ifNo}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
    </Fig>
  )
}

/* ─────────────────────── What's missing ─────────────────────── */

function Missing() {
  return (
    <Fig id="missing" n="05" label="What’s missing, and why" title={<>A gap isn&rsquo;t always <em>&ldquo;order it.&rdquo;</em></>}
      intro={<>A result can be missing for five different reasons, and only one of them means ordering a new test. Every synthesis sorts each gap so you never re-order something that&rsquo;s already in motion.</>}>
      <div className="ss-gapkey">
        {Object.entries(GAP_STATES).map(([k, v], i) => (
          <span key={k} className="ss-fade" style={{ ['--d' as string]: `${i * 90}ms` }}><i style={{ background: v.color }} />{v.label} → <b>{v.verb}</b></span>
        ))}
      </div>
      <ul className="ss-gaps">
        {GAPS.map((g, i) => {
          const s = GAP_STATES[g.state]
          return (
            <li key={g.what} className="ss-fade" style={{ ['--d' as string]: `${300 + i * 110}ms`, ['--k' as string]: s.color }}>
              <div className="ss-gap-what"><b>{g.what}</b><span>{g.detail}</span></div>
              <div className="ss-gap-state"><em>{s.label}</em><strong>{s.verb}</strong></div>
            </li>
          )
        })}
      </ul>
    </Fig>
  )
}

/* ─────────────────────── Tests to ask for ─────────────────────── */

function Tests() {
  const ess = TESTS.filter((t) => t.tier === 'Essential').length
  const rec = TESTS.length - ess
  return (
    <Fig id="tests" n="06" label="What to ask for" title={<>Each test with its codes, <em>and a reason to fight for it.</em></>} tint
      intro={<>Not a generic list. Each test names the finding in Wren&rsquo;s own record that calls for it, what the result would change, and a sentence to say if the answer is no. Her doctor picks the final codes.</>}>
      <div className="ss-mix" aria-label={`${ess} essential, ${rec} recommended`}>
        <div className="ss-grow" style={{ flex: ess, background: 'var(--teal-deep)', ['--d' as string]: '100ms' }}>{ess} essential</div>
        <div className="ss-grow" style={{ flex: rec, background: 'var(--teal-light)', color: 'var(--ink)', ['--d' as string]: '260ms' }}>{rec} recommended</div>
      </div>
      <p className="ss-note" style={{ marginTop: 8 }}>Start with the essential ones. The blood work goes on one draw, one stick.</p>
      <div className="ss-tests">
        {TESTS.map((t, i) => (
          <article key={t.name} className={`ss-test ss-fade${t.tier === 'Essential' ? ' ess' : ''}`} style={{ ['--d' as string]: `${350 + i * 110}ms` }}>
            <p className="ss-test-tier">{String(i + 1).padStart(2, '0')} · {t.tier}</p>
            <h3>{t.name}</h3>
            <p className="ss-codes"><span>{t.codes}</span><span>ICD-10 {t.icd}</span></p>
            <dl>
              <div><dt>In her record</dt><dd>{t.finding}</dd></div>
              <div><dt>What it changes</dt><dd>{t.changes}</dd></div>
              <div><dt>If they say no</dt><dd className="say">{t.say}</dd></div>
            </dl>
          </article>
        ))}
      </div>
    </Fig>
  )
}

/* ─────────────────────── Decision tree ─────────────────────── */

function Tree() {
  return (
    <Fig id="tree" n="07" label="The decision tree" title={<>It starts with <em>what you see,</em> not with a lab.</>}
      intro={<>Keep this one on the fridge. Find the branch that matches this week, and do the next thing on it.</>}>
      <div className="ss-tree">
        <div className="ss-trunk ss-fade" style={{ ['--d' as string]: '0ms' }}>
          <p className="ss-k">Start here</p>
          <p className="ss-trunk-t">{TREE.trunk}</p>
        </div>
        <div className="ss-branches">
          <span className="ss-rail" />
          {TREE.branches.map((b, i) => (
            <div key={b.see} className="ss-branch ss-fade" style={{ ['--d' as string]: `${450 + i * 180}ms` }}>
              <span className="ss-stub" style={{ ['--d' as string]: `${350 + i * 180}ms` }} />
              <p className="ss-see"><span>If you see</span>{b.see}</p>
              <p className="ss-do"><span>Do</span>{b.do}</p>
              <p className="ss-then"><span>Then</span>{b.then}</p>
            </div>
          ))}
        </div>
      </div>
    </Fig>
  )
}

/* ─────────────────────── Next steps + tracking ─────────────────────── */

function Next() {
  return (
    <Fig id="next" n="08" label="What to do next" title={<>{STEPS.length} steps, <em>in order.</em></>} tint>
      <div className="ss-two">
        <ol className="ss-path">
          {STEPS.map((s, i) => (
            <li key={s} className="ss-fade" style={{ ['--d' as string]: `${150 + i * 150}ms` }}>
              <b className={i === 0 ? 'first' : ''}>{i + 1}</b><span>{s}</span>
            </li>
          ))}
        </ol>
        <div className="ss-track ss-fade" style={{ ['--d' as string]: '400ms' }}>
          <p className="ss-k">Track these each night</p>
          <p className="ss-track-lede">Thirty seconds at bedtime. Minta reads it every night and tells you when a pattern shows up.</p>
          <ul>
            {TRACK.map((t) => (
              <li key={t.k}><b>{t.k}</b><span className="sc">{t.scale}</span><span className="tl">{t.tells}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Fig>
  )
}

function Cta() {
  return (
    <section className="ss-cta">
      <div className="ss-in">
        <p className="ss-kick">Your child&rsquo;s turn</p>
        <h2 className="ss-h2">Complete the free intake to receive <em>your child&rsquo;s synthesis.</em></h2>
        <p className="ss-lede">
          Upload the labs and records you already have, share your child&rsquo;s history from birth with Minta, and track a few days.
          Your child&rsquo;s synthesis follows this same format: the timeline, the charts, the gaps in testing and the recommended tests. There is no cost.
        </p>
        <div className="ss-ctas">
          <a href={SIGNUP} className="cta-teal">Start your free intake</a>
          <a href="/minta" className="link-sweep ss-jump">Or talk to Minta first &rarr;</a>
        </div>
        <p className="ss-disc">
          <b>Not medical advice.</b> A synthesis is a map you build with your child&rsquo;s doctor. Plan B, Rachel Johnson and Minta are not doctors, and nothing here is a diagnosis or a promise about any outcome.
          Wren is invented; every detail on this page is made up.
        </p>
      </div>
    </section>
  )
}

function MidCta() {
  return (
    <aside className="ss-mid" aria-label="Free sample">
      <div className="ss-in ss-mid-in">
        <p className="ss-mid-t"><span className="ss-mid-k">Free Sample Synthesis</span>Every family who completes an intake receives one like this, free.</p>
        <a href={SIGNUP} className="cta-teal">Start your free intake</a>
      </div>
    </aside>
  )
}

function Sticky() {
  const [show, setShow] = useState(false)
  const [closed, setClosed] = useState(false)
  useEffect(() => {
    const on = () => {
      const end = document.querySelector('.ss-cta')
      const nearEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false
      setShow(window.scrollY > 700 && !nearEnd)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  if (closed) return null
  return (
    <div className={`ss-sticky${show ? ' on' : ''}`} aria-hidden={!show}>
      <a href={SIGNUP} tabIndex={show ? 0 : -1}>Sample synthesis &middot; <b>Start your free intake &rarr;</b></a>
      <button type="button" onClick={() => setClosed(true)} aria-label="Dismiss" tabIndex={show ? 0 : -1}>&times;</button>
    </div>
  )
}

export default function SampleSynthesis() {
  return (
    <main className="ss">
      <style>{CSS}</style>
      <Hero />
      <Short />
      <Story />
      <MidCta />
      <Nights />
      <Labs />
      <Theories />
      <Missing />
      <Tests />
      <Tree />
      <Next />
      <Cta />
      <Sticky />
    </main>
  )
}

const CSS = `
.ss { color: var(--ink); background: var(--cream); overflow-x: clip; }
.ss-in { max-width: 1180px; margin: 0 auto; }
.ss em { font-style: italic; color: var(--teal); }
.ss-kick, .ss-fign, .ss-figl, .ss-k { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--teal); margin: 0; }
.ss-h1 { font-family: var(--font-display); font-weight: 300; font-size: clamp(40px, 6.4vw, 80px); line-height: 1.02; letter-spacing: -.02em; margin: 18px 0 22px; }
.ss-h1 em { display: block; font-weight: 400; }
.ss-h2 { font-family: var(--font-display); font-weight: 300; font-size: var(--t-h2); line-height: 1.06; letter-spacing: -.015em; margin: 0 0 14px; max-width: 900px; }
.ss-lede { font-size: 17px; line-height: 1.7; color: var(--ink-soft); max-width: 640px; margin: 0 0 28px; }
.ss-intro { font-size: var(--t-body); line-height: 1.7; color: var(--ink-soft); max-width: 720px; margin: 0 0 26px; }
.ss-note { font-size: 13px; line-height: 1.6; color: var(--sand-dark); margin: 14px 0 0; max-width: 820px; }
.ss-fine { font-size: 13px; line-height: 1.55; color: var(--sand-dark); margin: 22px 0 0; max-width: 560px; font-style: italic; }
.ss-ctas { display: flex; flex-wrap: wrap; gap: 14px 26px; align-items: center; }
.ss-jump { color: var(--ink); font-size: var(--t-small); min-height: 44px; display: inline-flex; align-items: center; }

/* hero */
.ss-hero { padding: clamp(48px, 7vw, 96px) 16px 28px; border-bottom: 1px solid var(--rule); }
.ss-hero-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, .9fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
.ss-card { background: var(--paper); border: 1px solid var(--ink); padding: 22px 24px 20px; box-shadow: 10px 10px 0 var(--cream-soft); }
.ss-card-top { display: flex; justify-content: space-between; font-family: var(--font-mono); font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase; color: var(--sand-dark); margin: 0 0 14px; padding-bottom: 10px; border-bottom: 1px solid var(--rule); }
.ss-card-name { font-family: var(--font-display); font-size: 30px; margin: 0 0 14px; }
.ss-card-dl { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--rule); border: 1px solid var(--rule); margin: 0 0 16px; }
.ss-card-dl div { background: var(--paper); padding: 10px 12px; }
.ss-card-dl dt { font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); }
.ss-card-dl dd { margin: 2px 0 0; font-family: var(--font-display); font-size: 30px; color: var(--teal); line-height: 1.1; }
.ss-card-k { font-family: var(--font-mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--sand-dark); margin: 12px 0 2px; }
.ss-card-v { font-size: 15px; line-height: 1.45; margin: 0; }
.ss-eyebrow { margin: 0; }
.ss-eyebrow span { display: inline-block; font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .22em; text-transform: uppercase; color: var(--paper); background: var(--teal); padding: 7px 12px 6px; }
.ss-h1-free { font-size: clamp(34px, 4.6vw, 60px); line-height: 1.06; }
.ss-h1-free em { display: inline; }
.ss-explain { max-width: 620px; margin: 0 0 28px; border-left: 2px solid var(--teal); padding-left: 18px; }
.ss-explain p { font-size: 17px; line-height: 1.6; color: var(--ink-soft); margin: 0 0 10px; }
.ss-explain p:last-child { margin: 0; color: var(--ink); }
.ss-key { margin-top: clamp(32px, 5vw, 56px); }
.ss-key-t { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--sand-dark); margin: 0 0 10px; }
.ss-key ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: var(--sand); border: 1px solid var(--sand); }
.ss-key a { display: grid; grid-template-columns: auto 1fr; column-gap: 10px; align-items: baseline; background: var(--paper); padding: 14px 16px; text-decoration: none; color: var(--ink); height: 100%; box-sizing: border-box; min-height: 44px; }
.ss-key a:hover { background: var(--cream-light); }
.ss-key a:hover .ss-key-l { color: var(--teal); }
.ss-key-n { font-family: var(--font-mono); font-size: 11px; color: var(--teal); grid-row: span 2; }
.ss-key-l { font-family: var(--font-display); font-size: 22px; line-height: 1.15; }
.ss-key-d { font-size: 13px; color: var(--sand-dark); line-height: 1.4; }
.ss-mid { padding: 0 16px; background: var(--cream-light); }
.ss-mid-in { display: flex; flex-wrap: wrap; gap: 14px 28px; align-items: center; justify-content: space-between; border-top: 1px solid var(--ink); border-bottom: 1px solid var(--ink); padding: 22px 0; }
.ss-mid-t { margin: 0; font-family: var(--font-display); font-size: clamp(20px, 2.4vw, 26px); line-height: 1.3; max-width: 680px; }
.ss-mid-k { display: block; font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--teal); margin-bottom: 6px; }
.ss-sticky { position: fixed; left: 50%; bottom: max(14px, env(safe-area-inset-bottom)); z-index: 60; display: flex; align-items: center; background: var(--ink); color: var(--paper); box-shadow: 0 8px 24px rgba(0,0,0,.18); transform: translate(-50%, 140%); opacity: 0; transition: transform .35s cubic-bezier(.2,.7,.2,1), opacity .35s; max-width: calc(100vw - 32px); pointer-events: none; }
.ss-sticky.on { transform: translate(-50%, 0); opacity: 1; pointer-events: auto; }
.ss-sticky a { color: var(--paper); text-decoration: none; font-family: var(--font-mono); font-size: 12px; letter-spacing: .08em; text-transform: uppercase; padding: 12px 6px 12px 16px; min-height: 44px; display: inline-flex; align-items: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ss-sticky a b { color: var(--teal-light, #7fd1c7); font-weight: 600; margin-left: .4em; }
.ss-sticky button { background: none; border: 0; color: var(--paper); opacity: .6; font-size: 20px; line-height: 1; padding: 0 14px; min-height: 44px; cursor: pointer; }
.ss-sticky button:hover { opacity: 1; }
@media (max-width: 860px) { .ss-key ol { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 420px) { .ss-sticky a { font-size: 11px; letter-spacing: .04em; } }
.ss-toc { display: flex; flex-wrap: wrap; gap: 8px; margin-top: clamp(32px, 5vw, 56px); }
.ss-toc a { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .08em; text-transform: uppercase; color: var(--ink); border: 1px solid var(--sand); background: var(--paper); padding: 9px 12px; text-decoration: none; min-height: 36px; display: inline-flex; align-items: center; }
.ss-toc a:hover { border-color: var(--teal); color: var(--teal); }
.ss-rise { opacity: 0; transform: translateY(14px); animation: ssRise .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
@keyframes ssRise { to { opacity: 1; transform: none; } }

/* figures */
.ss-fig { padding: clamp(56px, 7vw, 96px) 16px; }
.ss-fig.tint { background: var(--cream-light); }
.ss-fighead { display: flex; gap: 14px; align-items: baseline; border-top: 1px solid var(--ink); padding-top: 14px; margin-bottom: 18px; }
.ss-figl { color: var(--sand-dark); }
.ss-plate { background: var(--paper); border: 1px solid var(--sand); padding: 18px 16px 12px; }
.ss-ax { font-family: var(--font-mono); font-size: 10px; letter-spacing: .06em; fill: var(--sand-dark); }
.ss-ax.strong { font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }

/* motion: armed = waiting, on = play */
.armed .ss-fade, .armed .ss-pop, .armed .ss-fadein { opacity: 0; }
.armed .ss-draw { stroke-dasharray: 1; stroke-dashoffset: 1; }
.armed .ss-barfill { transform: scaleX(0); }
.armed .ss-grow { transform: scaleY(.15); opacity: 0; }
.armed .ss-rail, .armed .ss-path::before { transform: scaleY(0); }
.armed .ss-stub { transform: scaleX(0); }
.on .ss-fade { animation: ssRise .7s cubic-bezier(.2,.7,.2,1) both; animation-delay: var(--d, 0ms); }
.on .ss-fadein { animation: ssFade .8s ease both; animation-delay: var(--d, 0ms); }
.on .ss-pop { transform-box: fill-box; transform-origin: center; animation: ssPop .5s cubic-bezier(.3,1.5,.5,1) both; animation-delay: var(--d, 0ms); }
.on .ss-draw { stroke-dasharray: 1; animation: ssDraw var(--dur, 1.6s) cubic-bezier(.4,0,.2,1) both; animation-delay: var(--d, 200ms); }
.on .ss-barfill { transform-origin: left; animation: ssBar .9s cubic-bezier(.3,.8,.3,1) both; animation-delay: var(--d, 0ms); }
.on .ss-grow { transform-origin: bottom; animation: ssGrow .6s cubic-bezier(.3,1.3,.5,1) both; animation-delay: var(--d, 0ms); }
.on .ss-rail, .on .ss-path::before { transform-origin: top; animation: ssRail 1s ease both; animation-delay: .2s; }
.on .ss-stub { transform-origin: left; animation: ssBar .45s ease both; animation-delay: var(--d, 0ms); }
@keyframes ssFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes ssPop { from { opacity: 0; transform: scale(.2); } to { opacity: 1; transform: scale(1); } }
@keyframes ssDraw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ssBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ssGrow { from { transform: scaleY(.15); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes ssRail { from { transform: scaleY(0); } to { transform: scaleY(1); } }

/* short version */
.ss-tldr { font-family: var(--font-display); font-size: clamp(22px, 2.6vw, 30px); line-height: 1.35; margin: 0 0 32px; max-width: 920px; padding-inline-start: 20px; border-inline-start: 3px solid var(--teal); }
.ss-two { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(20px, 3vw, 40px); }
.ss-col { border: 1px solid var(--sand); padding: 20px 22px; background: var(--paper); }
.ss-col.good { border-color: var(--teal); box-shadow: inset 0 3px 0 var(--teal); }
.ss-list { margin: 12px 0 0; padding-inline-start: 20px; display: grid; gap: 10px; font-size: var(--t-body); line-height: 1.55; color: var(--ink-soft); }
.ss-list b { color: var(--ink); }

/* story line (ported from the app's StoryTimeline) */
.stl-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 18px; flex-wrap: wrap; }
.stl-legend { display: flex; flex-wrap: wrap; gap: 6px 16px; font-size: 12px; color: var(--ink-soft); margin-bottom: 14px; }
.stl-legend i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-inline-end: 6px; vertical-align: -1px; }
.stl-track { position: relative; height: 340px; margin: 22px 0 6px; }
.stl-axis { position: absolute; left: 0; right: 0; top: 164px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #2E6E70, #B7791F, #A3242F, #2E6E70); transform-origin: left center; }
.stl-ev { all: unset; cursor: pointer; position: absolute; top: 0; height: 340px; width: calc(100% / var(--n)); left: calc((100% / var(--n)) * var(--i)); }
.stl-dot { position: absolute; left: 50%; top: 156px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: var(--k); box-shadow: 0 0 0 5px var(--cream-light), 0 0 0 7px var(--k); transition: box-shadow .2s; }
.stl-ev.on .stl-dot, .stl-ev:focus-visible .stl-dot { box-shadow: 0 0 0 5px var(--cream-light), 0 0 0 7px var(--k), 0 0 0 14px color-mix(in srgb, var(--k) 22%, transparent); }
.stl-card { position: absolute; left: -18px; right: -18px; text-align: center; display: flex; flex-direction: column; gap: 4px; }
.stl-ev.up .stl-card { bottom: 190px; } .stl-ev.dn .stl-card { top: 190px; }
.stl-when { font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--k); }
.stl-what { font-size: 13px; line-height: 1.32; color: var(--ink); }
.stl-ev.on .stl-what { text-decoration: underline; text-decoration-color: var(--k); text-underline-offset: 3px; }
.stl-detail { min-height: 64px; border-top: 1px solid var(--sand); padding: 14px 2px 0; display: flex; flex-direction: column; gap: 4px; }
.stl-dwhen { font-family: var(--font-mono); font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
.stl-dwhat { font-family: var(--font-display); font-size: 22px; line-height: 1.3; }
.stl-dresp { font-size: 15px; color: var(--ink-soft); }
.stl-hint { font-size: 13px; color: var(--sand-dark); }
.armed .stl-axis { transform: scaleX(0); }
.armed .stl-dot { transform: scale(0); }
.armed .stl-card { opacity: 0; translate: 0 8px; }
.on .stl-axis { animation: stlAxis var(--dur) .3s linear both; }
.on .stl-dot { animation: stlPop .45s var(--d) cubic-bezier(.3,1.6,.6,1) both; }
.on .stl-card { animation: stlRise .5s calc(var(--d) + .12s) ease-out both; }
@keyframes stlAxis { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes stlAxisV { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes stlPop { from { transform: scale(0); } to { transform: scale(1); } }
@keyframes stlRise { from { opacity: 0; translate: 0 8px; } to { opacity: 1; translate: 0 0; } }

/* nights */
.ss-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: var(--sand); border: 1px solid var(--sand); margin: 0 0 18px; }
.ss-stats div { background: var(--paper); padding: 16px 18px; }
.ss-stats b { display: block; font-family: var(--font-display); font-weight: 400; font-size: clamp(28px, 3.4vw, 40px); color: var(--teal); line-height: 1.05; }
.ss-stats span { font-size: 13px; color: var(--ink-soft); line-height: 1.45; }
.ss-evs { list-style: none; padding: 0; margin: 14px 0 0; display: flex; flex-wrap: wrap; gap: 8px 22px; }
.ss-evs li { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.ss-evs i { font-style: normal; width: 20px; height: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: #fff; background: var(--teal); }
.ss-evs i.ill { background: var(--signal); }
.ss-evs .d { font-family: var(--font-mono); font-size: 11px; color: var(--sand-dark); letter-spacing: .06em; }

/* labs */
.ss-labkey { display: flex; flex-wrap: wrap; gap: 6px 20px; font-size: 12.5px; color: var(--ink-soft); margin: 10px 0 0; }
.ss-labkey i { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-inline-end: 6px; vertical-align: -1px; }
.ss-labkey .dot { background: var(--teal); opacity: .75; }
.ss-labkey .ring { border: 1.5px solid var(--signal); }
.ss-labcap { font-size: 15px; line-height: 1.6; margin: 10px 0 30px; min-height: 48px; }
.ss-trends { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; }
.ss-trend { background: var(--paper); border: 1px solid var(--sand); padding: 14px 16px 12px; }
.ss-trend-h { display: flex; justify-content: space-between; gap: 10px; align-items: baseline; margin-bottom: 4px; }
.ss-trend-h b { font-size: 14.5px; line-height: 1.3; }
.ss-trend-h span { font-family: var(--font-mono); font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.ss-trend-n { font-size: 12.5px; line-height: 1.5; color: var(--ink-soft); margin: 6px 0 0; }
.ss-trend-n i { display: inline-block; width: 10px; height: 8px; background: #DCEBE7; border-radius: 2px; margin-inline-end: 6px; }

/* theories */
.ss-ladder { display: grid; gap: 10px; max-width: 920px; }
.ss-rung { background: var(--paper); border: 1px solid var(--sand); }
.ss-rung.open { border-color: var(--teal); }
.ss-rung-btn { all: unset; box-sizing: border-box; display: block; width: 100%; padding: 16px 18px; cursor: pointer; }
.ss-rung-btn:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }
.ss-rung-top { display: flex; justify-content: space-between; gap: 12px; align-items: baseline; margin-bottom: 10px; }
.ss-rung-top b { font-size: 16px; line-height: 1.35; font-weight: 600; }
.ss-rung-top em { font-family: var(--font-mono); font-style: normal; font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); white-space: nowrap; }
.ss-rung-top em.lead { color: var(--teal); font-weight: 600; }
.ss-bar { display: block; height: 10px; background: var(--sand-light); border-radius: 6px; overflow: hidden; }
.ss-barfill { display: block; height: 100%; border-radius: 6px; }
.ss-rung-body { padding: 0 18px 16px; display: grid; gap: 8px; }
.ss-rung-body p { margin: 0; font-size: 15px; line-height: 1.6; color: var(--ink-soft); }
.ss-rung-body span { display: block; font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); margin-bottom: 1px; }

/* missing */
.ss-gapkey { display: flex; flex-wrap: wrap; gap: 8px 22px; font-size: 13px; color: var(--ink-soft); margin: 0 0 18px; }
.ss-gapkey i { display: inline-block; width: 10px; height: 10px; margin-inline-end: 7px; vertical-align: -1px; }
.ss-gapkey b { color: var(--ink); font-weight: 600; }
.ss-gaps { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--ink); }
.ss-gaps li { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 16px; padding: 16px 0 16px 16px; border-bottom: 1px solid var(--sand); border-inline-start: 4px solid var(--k); }
.ss-gap-what b { display: block; font-size: 16px; margin-bottom: 3px; }
.ss-gap-what span { font-size: 14px; line-height: 1.55; color: var(--ink-soft); }
.ss-gap-state em { display: block; font-style: normal; font-family: var(--font-mono); font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--k); margin-bottom: 3px; }
.ss-gap-state strong { font-family: var(--font-display); font-weight: 400; font-size: 21px; line-height: 1.2; }

/* tests */
.ss-mix { display: flex; height: 40px; gap: 2px; max-width: 720px; }
.ss-mix div { display: flex; align-items: center; justify-content: center; color: #fff; font-family: var(--font-mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; font-weight: 600; white-space: nowrap; overflow: hidden; }
.ss-tests { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 14px; margin-top: 26px; }
.ss-test { background: var(--paper); border: 1px solid var(--sand); padding: 20px 20px 16px; }
.ss-test.ess { border-color: var(--teal); box-shadow: inset 0 3px 0 var(--teal); }
.ss-test-tier { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .14em; text-transform: uppercase; color: var(--teal); margin: 0 0 8px; }
.ss-test h3 { font-family: var(--font-display); font-weight: 400; font-size: var(--t-h3); line-height: 1.2; margin: 0 0 10px; }
.ss-codes { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; }
.ss-codes span { font-family: var(--font-mono); font-size: 11px; letter-spacing: .04em; background: var(--cream-light); border: 1px solid var(--sand); padding: 4px 8px; }
.ss-test dl { margin: 0; display: grid; gap: 10px; }
.ss-test dt { font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); }
.ss-test dd { margin: 2px 0 0; font-size: 14.5px; line-height: 1.55; color: var(--ink-soft); }
.ss-test dd.say { font-family: var(--font-display); font-style: italic; font-size: 17px; color: var(--teal-deep); line-height: 1.4; }

/* tree */
.ss-tree { display: grid; grid-template-columns: minmax(0, 260px) minmax(0, 1fr); align-items: center; }
.ss-trunk { position: relative; background: var(--ink); color: var(--cream); padding: 22px 22px; }
.ss-trunk .ss-k { color: var(--teal-light); }
.ss-trunk-t { font-family: var(--font-display); font-size: 28px; line-height: 1.15; margin: 8px 0 0; }
.ss-trunk::after { content: ''; position: absolute; top: 50%; right: -28px; width: 28px; height: 2px; background: var(--ink); }
.ss-branches { position: relative; padding-inline-start: 56px; display: grid; gap: 14px; }
.ss-rail { position: absolute; left: 28px; top: 46px; bottom: 46px; width: 2px; background: var(--ink); }
.ss-branch { position: relative; background: var(--paper); border: 1px solid var(--sand); padding: 14px 18px; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
.ss-stub { position: absolute; left: -29px; top: 44px; width: 28px; height: 2px; background: var(--ink); }
.ss-branch p { margin: 0; font-size: 14px; line-height: 1.5; color: var(--ink-soft); }
.ss-branch p span { display: block; font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); margin-bottom: 3px; }
.ss-branch .ss-see { font-family: var(--font-display); font-size: 19px; line-height: 1.3; color: var(--ink); }
.ss-branch .ss-see span { font-family: var(--font-mono); font-size: 10px; line-height: 1.5; color: var(--signal); }

/* path + tracking */
.ss-path { list-style: none; margin: 0; padding: 0; position: relative; align-self: start; display: grid; gap: 4px; align-content: start; }
.ss-path::before { content: ''; position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: var(--sand-dark); }
.ss-path li { position: relative; display: flex; align-items: center; gap: 16px; padding: 7px 0; font-size: 16px; line-height: 1.4; }
.ss-path b { flex: 0 0 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid var(--teal-deep); background: var(--paper); color: var(--teal-deep); font-family: var(--font-mono); font-size: 14px; }
.ss-path b.first { background: var(--teal-deep); color: #fff; }
.ss-path li:first-of-type span { font-weight: 600; }
.ss-track { background: var(--paper); border: 1px solid var(--sand); padding: 20px 22px; }
.ss-track-lede { font-size: 15px; line-height: 1.6; color: var(--ink-soft); margin: 8px 0 12px; }
.ss-track ul { list-style: none; margin: 0; padding: 0; }
.ss-track li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 2px 12px; padding: 10px 0; border-top: 1px solid var(--rule); }
.ss-track li b { font-size: 15px; font-weight: 600; }
.ss-track .sc { font-family: var(--font-mono); font-size: 11px; color: var(--teal); text-align: end; letter-spacing: .06em; }
.ss-track .tl { grid-column: 1 / -1; font-size: 13px; color: var(--sand-dark); }

/* cta */
.ss-cta { padding: clamp(64px, 8vw, 112px) 16px; border-top: 1px solid var(--ink); background: var(--cream); }
.ss-cta .ss-h2 { font-size: clamp(36px, 5.6vw, 68px); margin: 14px 0 18px; }
.ss-disc { font-size: 13px; line-height: 1.6; color: var(--sand-dark); max-width: 720px; margin: 34px 0 0; padding-top: 16px; border-top: 1px solid var(--rule); }
.ss-disc b { color: var(--ink); }

/* phones: one column, the story runs down the left */
@media (max-width: 900px) {
  .ss-hero-grid, .ss-two, .ss-tree { grid-template-columns: minmax(0, 1fr); }
  .ss-tree { gap: 0; }
  .ss-trunk::after { top: auto; bottom: -22px; right: auto; left: 27px; width: 2px; height: 22px; }
  .ss-branches { padding-inline-start: 0; margin-top: 22px; padding-left: 0; }
  .ss-rail { display: none; }
  .ss-stub { display: none; }
  .ss-branch { grid-template-columns: minmax(0, 1fr); gap: 10px; border-inline-start: 3px solid var(--ink); }
  .stl-track { height: auto; margin: 16px 0 4px; padding-left: 4px; }
  .stl-axis { left: 12px; right: auto; top: 0; bottom: 0; width: 3px; height: auto; background: linear-gradient(180deg, #2E6E70, #B7791F, #A3242F, #2E6E70); transform-origin: center top; }
  .armed .stl-axis { transform: scaleY(0); }
  .on .stl-axis { animation-name: stlAxisV; }
  .stl-ev { position: relative; display: block; width: auto; height: auto; left: auto; padding: 0 0 18px 40px; }
  .stl-dot { left: 10px; top: 3px; margin-left: -6px; width: 14px; height: 14px; box-shadow: 0 0 0 4px var(--cream-light), 0 0 0 6px var(--k); }
  .stl-card, .stl-ev.up .stl-card, .stl-ev.dn .stl-card { position: static; text-align: left; }
  .stl-what { font-size: 15px; }
  .stl-detail { display: none; }
  .ss-gaps li { grid-template-columns: minmax(0, 1fr); gap: 8px; }
}
@media (max-width: 560px) {
  .ss-stats { grid-template-columns: minmax(0, 1fr); }
  .ss-card-dl dd { font-size: 26px; }
  .ss-mix div { font-size: 10px; letter-spacing: .06em; }
}
@media (prefers-reduced-motion: reduce) {
  .ss-rise { opacity: 1; transform: none; animation: none; }
  .ss .ss-fade, .ss .ss-pop, .ss .ss-fadein, .ss .stl-card { opacity: 1; animation: none; translate: none; }
  .ss .ss-draw { stroke-dashoffset: 0; animation: none; }
  .ss .ss-barfill, .ss .ss-grow, .ss .ss-rail, .ss .ss-path::before, .ss .ss-stub, .ss .stl-axis, .ss .stl-dot { transform: none; opacity: 1; animation: none; }
}
@media print {
  .ss-rise, .ss .ss-fade, .ss .ss-pop, .ss .ss-fadein, .ss .stl-card { opacity: 1 !important; animation: none !important; transform: none !important; translate: none !important; }
  .ss .ss-draw { stroke-dashoffset: 0 !important; animation: none !important; }
  .ss-toc, .ss-ctas, .ss-sticky, .ss-mid { display: none; }
}
`
