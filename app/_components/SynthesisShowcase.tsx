'use client'

// The Synthesis showcase (Rachel, 2026-11-30: "The call-out for the Synthesis needs to look amazing and
// flashy: labs with diagnostic codes, timelines, graphs."). Four pieces, each usable alone or together:
//   StoryTimeline  birth-to-now, every event placed on her life, with what ran alongside it
//   LabTrends      results tested more than once, against the lab's own range, plus what's getting better
//   NeverDone      tests that were never run (never run is not a normal result)
//   OrderSlip      the tests to ask for, with CPT + ICD-10 codes, why, and what to say on pushback
// All of it is fed by Wren, an INVENTED child (app/sample-synthesis/wren.ts). Always labelled as a sample.
// Used on the homepage (compact, via SynthesisPreview), /synthesis and /sample-synthesis.

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import SynthesisVideo from './SynthesisVideo'
import { DOCTOR_LETTER, NO_TWO_ALIKE, DRAWS, FLARES, GAPS, GAP_STATES, INTENSITY, KID, LEADING, QUESTIONS, SPANS, STORY, TESTS, TRACK, TRENDS, type Kind, type LeadLink, type Trend } from '../sample-synthesis/wren'

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const T = (d: string) => Date.parse(d + 'T00:00:00Z')
const fmt = (d: string) => `${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`
const fmtShort = (d: string) => `${MON[+d.slice(5, 7) - 1]} ’${d.slice(2, 4)}`

/* ───────────── shared hooks + drawing helpers ───────────── */

// '' until JS runs (everything visible), 'sc-armed' while waiting, 'sc-on' once in view. Reduced motion: on at once.
export function useReveal<E extends Element>(threshold = 0.2) {
  const ref = useRef<E | null>(null)
  const [cls, setCls] = useState('')
  useIso(() => {
    const el = ref.current
    if (!el) return
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (still || typeof IntersectionObserver === 'undefined') { setCls('sc-on'); return }
    setCls('sc-armed')
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setCls('sc-on'); io.disconnect() } }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, cls }
}

function useWidth<E extends Element>(fallback: number) {
  const ref = useRef<E | null>(null)
  const [w, setW] = useState(fallback)
  useIso(() => {
    const el = ref.current
    if (!el) return
    const set = () => setW(Math.max(200, Math.round(el.clientWidth)))
    set()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, w }
}

// Monotone cubic through points (no overshoot, so a range line never dips below zero).
function monotone(p: Array<[number, number]>) {
  const n = p.length
  if (n === 0) return ''
  if (n === 1) return `M${p[0][0]},${p[0][1]}`
  const dx: number[] = [], m: number[] = []
  for (let i = 0; i < n - 1; i++) { dx[i] = p[i + 1][0] - p[i][0] || 1e-6; m[i] = (p[i + 1][1] - p[i][1]) / dx[i] }
  const t: number[] = [m[0]]
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2
  t[n - 1] = m[n - 2]
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue }
    const a = t[i] / m[i], b = t[i + 1] / m[i], s = a * a + b * b
    if (s > 9) { const k = 3 / Math.sqrt(s); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i] }
  }
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3
    d += ` C${(p[i][0] + h).toFixed(1)},${(p[i][1] + t[i] * h).toFixed(1)} ${(p[i + 1][0] - h).toFixed(1)},${(p[i + 1][1] - t[i + 1] * h).toFixed(1)} ${p[i + 1][0].toFixed(1)},${p[i + 1][1].toFixed(1)}`
  }
  return d
}

// A pen loop around a point: a little more than one turn, slightly uneven, like someone circled it.
function penLoop(cx: number, cy: number, rx: number, ry: number, seed = 1) {
  const pts: string[] = []
  const N = 46
  for (let k = 0; k <= N; k++) {
    const a = -0.6 + (k / N) * (Math.PI * 2 + 0.9)
    const j = 1 + 0.07 * Math.sin(a * 3 + seed) + 0.04 * Math.sin(a * 5 + seed * 2) + (k / N) * 0.1
    pts.push(`${(cx + Math.cos(a) * rx * j).toFixed(1)},${(cy + Math.sin(a) * ry * j).toFixed(1)}`)
  }
  return `M${pts.join(' L')}`
}

// A hand-drawn tick for the order slip boxes.
const TICK = 'M2.5,9.5 C4,10.5 5.5,12.5 6.6,14.6 C8.6,9.6 11.6,5.4 16.5,2.2'

const MOTION = `
.sc-armed .sc-draw{stroke-dasharray:1;stroke-dashoffset:1}
.sc-armed .sc-wipe{transform:scaleX(0)}
.sc-armed .sc-pop,.sc-armed .sc-fade{opacity:0}
.sc-armed .sc-grow{opacity:0;transform:scaleX(0)}
.sc-on .sc-draw{stroke-dasharray:1;animation:scDraw 1.5s cubic-bezier(.45,0,.2,1) .15s both}
.sc-on .sc-wipe{transform-box:fill-box;transform-origin:left;animation:scWipe 1.9s cubic-bezier(.45,0,.2,1) .3s both}
.sc-on .sc-pop{transform-box:fill-box;transform-origin:center;animation:scPop .5s cubic-bezier(.3,1.6,.5,1) var(--d,0s) both}
.sc-on .sc-fade{animation:scFade .6s ease var(--d,0s) both}
.sc-on .sc-grow{transform-box:fill-box;transform-origin:left;animation:scGrow .8s cubic-bezier(.3,.8,.3,1) var(--d,0s) both}
@keyframes scDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes scWipe{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes scPop{from{opacity:0;transform:scale(.1)}to{opacity:1;transform:scale(1)}}
@keyframes scFade{from{opacity:0}to{opacity:1}}
@keyframes scGrow{from{opacity:0;transform:scaleX(0)}to{opacity:1;transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.sc-armed .sc-draw,.sc-on .sc-draw{stroke-dashoffset:0;animation:none}.sc-armed .sc-wipe,.sc-on .sc-wipe,.sc-armed .sc-grow,.sc-on .sc-grow{transform:none;animation:none;opacity:1}.sc-armed .sc-pop,.sc-armed .sc-fade,.sc-on .sc-pop,.sc-on .sc-fade{opacity:1;animation:none}}
@media print{.sc-draw{stroke-dashoffset:0!important;animation:none!important}.sc-wipe,.sc-grow{transform:none!important;animation:none!important;opacity:1!important}.sc-pop,.sc-fade{opacity:1!important;animation:none!important}}
`

/* ───────────── 1. Story timeline ───────────── */

type MKind = Kind | 'flare' | 'lab'
type Item = { date: string; kind: MKind; short: string; when: string; age: string; what: string; after?: string; approx?: boolean; lab?: { count: number; flagged: number } }

const KCOL: Record<MKind, string> = {
  illness: 'var(--signal)', flare: 'var(--signal)', exposure: 'var(--signal)', behavior: 'var(--ink)',
  treatment: 'var(--teal)', test: 'var(--teal)', turn: 'var(--ink)', lab: 'var(--teal)',
}
const KLABEL: Record<MKind, string> = {
  illness: 'Illness', flare: 'Flare', exposure: 'Exposure', behavior: 'Behavior', treatment: 'Treatment', test: 'Test', turn: 'Turning point', lab: 'Lab day',
}

const ageAt = (d: string) => {
  if (d < KID.born) return 'before birth'
  const b = new Date(T(KID.born)), x = new Date(T(d))
  let a = x.getUTCFullYear() - b.getUTCFullYear()
  if (x.getUTCMonth() < b.getUTCMonth() || (x.getUTCMonth() === b.getUTCMonth() && x.getUTCDate() < b.getUTCDate())) a--
  return String(a)
}

const ITEMS: Item[] = [
  ...STORY.map((e) => ({ date: e.date, kind: e.kind as MKind, short: e.short, when: e.when, age: e.age, what: e.what, after: e.after, approx: e.approx })),
  ...FLARES.map((f) => ({ date: f.start, kind: 'flare' as MKind, short: `Flare · ${f.days} nights`, when: fmt(f.start), age: ageAt(f.start), what: `A tracked flare: ${f.days} nights, peak ${f.peak} of 10`, after: f.days > 5 ? 'Began two days after her brother’s sore throat.' : 'Came with a cold going around school, and ended in less than half the time.' })),
  ...DRAWS.map((d) => ({ date: d.date, kind: 'lab' as MKind, short: '', when: fmt(d.date), age: ageAt(d.date), what: d.labs, after: `${d.count} result${d.count === 1 ? '' : 's'}${d.flagged ? `, ${d.flagged} out of range` : ', all in range'}.`, lab: { count: d.count, flagged: d.flagged } })),
].sort((a, b) => a.date.localeCompare(b.date))

// The first five years are squeezed so the years that matter get the room. The axis marks the change.
const BREAK = '2022-06-01'
const STOPS: Array<[string, number]> = [['2016-10-01', 0], [KID.born, 0.045], [BREAK, 0.3], [KID.today, 1]]
function frac(d: string) {
  const t = T(d)
  for (let i = 1; i < STOPS.length; i++) {
    const a = T(STOPS[i - 1][0]), b = T(STOPS[i][0])
    if (t <= b || i === STOPS.length - 1) return STOPS[i - 1][1] + Math.max(0, Math.min(1, (t - a) / (b - a))) * (STOPS[i][1] - STOPS[i - 1][1])
  }
  return 1
}

function Marker({ kind, x, y, s = 1 }: { kind: MKind; x: number; y: number; s?: number }) {
  const c = KCOL[kind]
  switch (kind) {
    case 'illness': return <circle cx={x} cy={y} r={5.5 * s} fill={c} stroke="var(--paper)" strokeWidth={2} />
    case 'flare': return <path d={`M${x},${y - 8 * s} L${x + 7 * s},${y} L${x},${y + 8 * s} L${x - 7 * s},${y} Z`} fill={c} stroke="var(--paper)" strokeWidth={2} />
    case 'exposure': return <rect x={x - 5 * s} y={y - 5 * s} width={10 * s} height={10 * s} fill="var(--paper)" stroke={c} strokeWidth={1.8} />
    case 'behavior': return <path d={`M${x},${y - 6.5 * s} L${x + 6 * s},${y} L${x},${y + 6.5 * s} L${x - 6 * s},${y} Z`} fill={c} stroke="var(--paper)" strokeWidth={1.5} />
    case 'treatment': return <path d={`M${x},${y - 6.5 * s} L${x + 6.5 * s},${y + 5 * s} L${x - 6.5 * s},${y + 5 * s} Z`} fill={c} stroke="var(--paper)" strokeWidth={1.5} />
    case 'test': return <circle cx={x} cy={y} r={5 * s} fill="var(--paper)" stroke={c} strokeWidth={2} />
    case 'turn': return <g><circle cx={x} cy={y} r={5.5 * s} fill="var(--paper)" stroke={c} strokeWidth={1.6} /><circle cx={x} cy={y} r={1.9 * s} fill={c} /></g>
    case 'lab': return <circle cx={x} cy={y} r={4 * s} fill={c} />
  }
}

function LegendSwatch({ kind }: { kind: MKind }) {
  return <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><Marker kind={kind} x={8} y={8} s={0.85} /></svg>
}

export function StoryTimeline({ compact = false }: { compact?: boolean }) {
  const rv = useReveal<HTMLDivElement>(0.25)
  const box = useWidth<HTMLDivElement>(compact ? 560 : 1100)
  const scroller = useRef<HTMLDivElement | null>(null)
  const startAt = Math.max(0, ITEMS.findIndex((it) => it.short === 'Leaking rental'))
  const [sel, setSel] = useState<number>(startAt)
  const hatch = useId().replace(/:/g, '')
  const grad = `${hatch}g`
  const clip = `${hatch}c`

  const W = compact ? box.w : Math.max(920, box.w)
  const L = compact ? 4 : 88, R = compact ? 6 : 22
  const fx = (d: string) => L + frac(d) * (W - L - R)
  const LEVELS = compact ? 2 : 5, LV = compact ? 15 : 19, TOP = compact ? 11 : 14
  const axisY = compact ? 114 : 212
  const ribbonH = compact ? 52 : 86
  const laneHome = 262, laneCare = 290, laneLab = compact ? 152 : 340
  const H = compact ? 166 : 362

  const keyShorts = compact ? new Set(['Leaking rental', 'Croup + steroid', 'Brother’s strep']) : null
  const labels = useMemo(() => {
    const ch = compact ? 5.9 : 6.5
    const right: number[] = Array(LEVELS).fill(-1e9)
    const out: Array<{ i: number; x: number; left: number; w: number; lv: number }> = []
    ITEMS.forEach((it, i) => {
      if (it.kind === 'lab' || !it.short) return
      if (keyShorts && !keyShorts.has(it.short)) return
      const x = fx(it.date)
      const w = it.short.length * ch + 4
      const left = Math.max(2, Math.min(W - w - 2, x - w / 2))
      let lv = right.findIndex((r) => r + 8 < left)
      if (lv < 0) lv = right.indexOf(Math.min(...right))
      right[lv] = left + w
      out.push({ i, x, left, w, lv })
    })
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [W, compact])

  // Recollection (dashed) until tracking starts, tracked (solid) after.
  const TRACK0 = '2026-09-03'
  const ry = (v: number) => axisY - (v / 10) * ribbonH
  const pts = INTENSITY.map((p) => [fx(p.d), ry(p.v)] as [number, number])
  const remembered = monotone(pts.filter((_, k) => INTENSITY[k].d <= TRACK0))
  const tracked = monotone(pts.filter((_, k) => INTENSITY[k].d >= TRACK0))
  const area = `${monotone(pts)} L${pts[pts.length - 1][0].toFixed(1)},${axisY} L${pts[0][0].toFixed(1)},${axisY} Z`

  const years: number[] = []
  for (let y = 2018; y <= 2026; y++) years.push(y)
  const bx = fx(BREAK)

  const cur = ITEMS[sel]
  const go = (k: number) => {
    const n = (k + ITEMS.length) % ITEMS.length
    setSel(n)
    const sc = scroller.current
    if (sc && sc.scrollWidth > sc.clientWidth) {
      const x = fx(ITEMS[n].date)
      if (x < sc.scrollLeft + 40 || x > sc.scrollLeft + sc.clientWidth - 40) sc.scrollTo({ left: x - sc.clientWidth / 3, behavior: 'smooth' })
    }
  }
  // The leading hypothesis links to a marker by its short label.
  useEffect(() => {
    if (compact) return
    const on = (e: Event) => { const k = ITEMS.findIndex((it) => it.short === (e as CustomEvent<string>).detail); if (k >= 0) go(k) }
    window.addEventListener('wren:tl', on)
    return () => window.removeEventListener('wren:tl', on)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact, W])
  // On a phone the full timeline scrolls inside its plate. Open it at the years that matter.
  useEffect(() => {
    const sc = scroller.current
    if (!compact && sc && sc.scrollWidth > sc.clientWidth + 4) sc.scrollLeft = Math.max(0, fx('2022-03-01') - 24)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [compact, W > box.w])

  const delay = (d: string) => `${(0.35 + frac(d) * 1.4).toFixed(2)}s`

  return (
    <div ref={rv.ref} id={compact ? undefined : 'wren-timeline'} className={`sc-tl${compact ? ' compact' : ''} ${rv.cls}`}>
      <style dangerouslySetInnerHTML={{ __html: TL_CSS }} />
      <div ref={(el) => { box.ref.current = el; scroller.current = el }} className="sc-tl-scroll" tabIndex={compact ? undefined : 0} aria-label={compact ? undefined : 'Timeline, scrolls sideways'}>
        <svg viewBox={`0 0 ${W} ${H}`} width={compact ? '100%' : W} height={H} role="img" aria-label={`Wren’s story from before birth to age ${KID.age}: ${STORY.length} events, ${FLARES.length} tracked flares and ${DRAWS.length} lab days.`} style={{ display: 'block', overflow: 'visible' }}>
          <defs>
            <pattern id={hatch} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--signal)" strokeWidth="1.4" strokeOpacity=".55" /></pattern>
            <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--signal)" stopOpacity=".34" />
              <stop offset=".55" stopColor="var(--signal)" stopOpacity=".1" />
              <stop offset="1" stopColor="var(--teal)" stopOpacity=".05" />
            </linearGradient>
            <clipPath id={clip}><rect className="sc-wipe" x={0} y={0} width={W} height={H} /></clipPath>
          </defs>

          {/* year grid */}
          {years.map((y) => {
            const x = fx(`${y}-01-01`)
            const show = !compact || y === 2020 || y >= 2023
            return (
              <g key={y}>
                <line x1={x} x2={x} y1={axisY - ribbonH - 4} y2={axisY} stroke="var(--sand)" strokeDasharray="2 4" />
                <line x1={x} x2={x} y1={axisY} y2={axisY + 5} stroke="var(--sand-dark)" />
                {show && <text x={x} y={axisY + (compact ? 15 : 19)} textAnchor="middle" className="sc-ax">{compact ? `’${String(y).slice(2)}` : y}</text>}
              </g>
            )
          })}

          {/* how hard things were */}
          <g clipPath={`url(#${clip})`}>
            <path d={area} fill={`url(#${grad})`} />
            <path d={remembered} fill="none" stroke="var(--ink)" strokeWidth={1.3} strokeDasharray="3 3" strokeOpacity={0.7} />
            <path d={tracked} fill="none" stroke="var(--signal)" strokeWidth={2} />
          </g>
          {/* Why tracking matters: from here on the line is real nights, not memory. */}
          <g className="sc-fade" style={{ ['--d' as string]: '1.9s' }}>
            <rect x={fx(TRACK0)} y={axisY - ribbonH - 10} width={W - R - fx(TRACK0)} height={ribbonH + 10} fill="var(--signal)" fillOpacity={0.07} />
            <line x1={fx(TRACK0)} x2={fx(TRACK0)} y1={axisY - ribbonH - 10} y2={axisY} stroke="var(--signal)" strokeWidth={1.4} />
            <path d={`M${fx(TRACK0)},${axisY - ribbonH - 10} H${W - R} v5`} fill="none" stroke="var(--signal)" strokeWidth={1.4} />
            <text x={W - R} y={axisY - ribbonH - 15} textAnchor="end" className="sc-trk">From here, nightly tracking</text>
          </g>
          {!compact && (
            <g className="sc-fade" style={{ ['--d' as string]: '1.6s' }}>
              <text x={L - 12} y={axisY - ribbonH + 4} textAnchor="end" className="sc-lane">How hard</text>
              <text x={L - 12} y={axisY - ribbonH + 16} textAnchor="end" className="sc-lane soft">0–10</text>
              <text x={fx('2024-02-24') + 10} y={ry(8.6) + 2} className="sc-hand">her worst stretch</text>

            </g>
          )}

          {/* the axis */}
          <line x1={L} x2={W - R} y1={axisY} y2={axisY} stroke="var(--ink)" strokeWidth={1.6} pathLength={1} className="sc-draw" />
          <g className="sc-fade" style={{ ['--d' as string]: '.9s' }}>
            <path d={`M${bx - 6},${axisY + 6} l5,-12 M${bx},${axisY + 6} l5,-12`} stroke="var(--ink)" strokeWidth={1.3} fill="none" />
            {!compact && <text x={(fx(KID.born) + bx) / 2} y={axisY + 36} textAnchor="middle" className="sc-ax soft">← first five years, squeezed →</text>}
          </g>
          <text x={fx(KID.born)} y={axisY + (compact ? 15 : 19)} textAnchor="middle" className="sc-ax strong">{compact ? 'Born' : 'Born'}</text>
          <text x={W - R} y={axisY + (compact ? 28 : 36)} textAnchor="end" className="sc-ax strong">Today · {KID.age}</text>

          {/* lanes: home, care, labs */}
          {!compact && (
            <g>
              <text x={L - 12} y={laneHome + 4} textAnchor="end" className="sc-lane">Home</text>
              <text x={L - 12} y={laneCare + 4} textAnchor="end" className="sc-lane">Care</text>
              <line x1={L} x2={W - R} y1={laneHome + 14} y2={laneHome + 14} stroke="var(--sand)" />
              {SPANS.map((s) => {
                const x0 = fx(s.start), x1 = Math.max(fx(s.end), x0 + 5)
                const y = s.lane === 'home' ? laneHome : laneCare + (s.row || 0) * 22
                const lw = s.label.length * 6.2
                const tx = x0 + lw > W - R ? x1 : x0
                return (
                  <g key={s.label} className="sc-grow" style={{ ['--d' as string]: delay(s.start) }}>
                    <rect x={x0} y={y - 4} width={x1 - x0} height={8} rx={1.5} fill={s.lane === 'home' ? `url(#${hatch})` : 'var(--teal)'} fillOpacity={s.lane === 'home' ? 1 : 0.78} stroke={s.lane === 'home' ? 'var(--signal)' : 'none'} strokeOpacity={0.6} />
                    <text x={tx} y={y - 8} textAnchor={tx === x1 ? 'end' : 'start'} className="sc-span">{s.label}</text>
                  </g>
                )
              })}
              <line x1={L} x2={W - R} y1={laneLab - 26} y2={laneLab - 26} stroke="var(--sand)" />
              <text x={L - 12} y={laneLab + 4} textAnchor="end" className="sc-lane">Labs</text>
            </g>
          )}
          {compact && <line x1={L} x2={W - R} y1={laneLab} y2={laneLab} stroke="var(--sand)" strokeDasharray="1 3" />}

          {/* label leaders + labels */}
          {labels.map((lb) => {
            const it = ITEMS[lb.i]
            const ty = TOP + lb.lv * LV
            return (
              <g key={lb.i} className="sc-fade" style={{ ['--d' as string]: `calc(${delay(it.date)} + .15s)` }}>
                <line x1={lb.x} x2={lb.x} y1={ty + 4} y2={axisY - 9} stroke={KCOL[it.kind]} strokeOpacity={0.45} strokeDasharray="1.5 2.5" />
                <text x={lb.left} y={ty} className={`sc-lbl${sel === lb.i ? ' on' : ''}`} fill={KCOL[it.kind]} onClick={() => go(lb.i)}>{it.short}</text>
              </g>
            )
          })}

          {/* markers */}
          {ITEMS.map((it, i) => {
            const x = fx(it.date)
            const y = it.kind === 'lab' ? laneLab : axisY
            const r = it.lab ? Math.min(compact ? 6 : 9, 3 + Math.sqrt(it.lab.count) * (compact ? 0.6 : 0.95)) : 0
            return (
              <g
                key={`${it.date}-${i}`}
                className={`sc-mk${sel === i ? ' on' : ''}`}
                role="button"
                tabIndex={compact ? -1 : 0}
                aria-label={`${it.when}: ${it.what}`}
                onClick={() => go(i)}
                onMouseEnter={() => setSel(i)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i) } }}
              >
                <g className="sc-pop" style={{ ['--d' as string]: delay(it.date) }}>
                  {sel === i && <circle cx={x} cy={y} r={it.lab ? r + 7 : 13} fill={KCOL[it.kind]} fillOpacity={0.14} />}
                  {it.lab
                    ? <>
                        <circle cx={x} cy={y} r={r} fill="var(--teal)" fillOpacity={sel === i ? 1 : 0.8} />
                        {it.lab.flagged > 0 && <circle cx={x} cy={y} r={r + 3} fill="none" stroke="var(--signal)" strokeWidth={1.4} />}
                      </>
                    : <Marker kind={it.kind} x={x} y={y} s={compact ? 0.85 : 1} />}
                  <circle cx={x} cy={y} r={14} fill="transparent" />
                </g>
              </g>
            )
          })}
        </svg>
      </div>

      {compact ? (
        <p className="sc-tl-cap" aria-live="polite">
          <b style={{ color: KCOL[cur.kind] }}>{cur.when}</b> {cur.what}
        </p>
      ) : (
        <>
          <div className="sc-tl-detail" aria-live="polite">
            <div className="sc-tl-dtext">
              <p className="sc-tl-dwhen" style={{ color: KCOL[cur.kind] }}><LegendSwatch kind={cur.kind} />{KLABEL[cur.kind]} · {cur.when}{cur.age === 'before birth' ? ' · before birth' : ` · age ${cur.age}`}{cur.approx ? ' · approx.' : ''}</p>
              <p className="sc-tl-dwhat">{cur.what}</p>
              {cur.after && <p className="sc-tl-dafter">{cur.after}</p>}
            </div>
            <div className="sc-tl-nav">
              <button type="button" onClick={() => go(sel - 1)} aria-label="Earlier event">←</button>
              <span>{String(sel + 1).padStart(2, '0')} / {ITEMS.length}</span>
              <button type="button" onClick={() => go(sel + 1)} aria-label="Later event">→</button>
            </div>
          </div>
          <div className="sc-tl-legend">
            {(['illness', 'flare', 'exposure', 'behavior', 'treatment', 'test', 'turn', 'lab'] as MKind[]).map((k) => (
              <span key={k}><LegendSwatch kind={k} />{KLABEL[k]}</span>
            ))}
            <span><svg width="22" height="10" aria-hidden="true"><line x1="1" x2="21" y1="5" y2="5" stroke="var(--ink)" strokeDasharray="3 3" /></svg>Remembered</span>
            <span><svg width="22" height="10" aria-hidden="true"><line x1="1" x2="21" y1="5" y2="5" stroke="var(--signal)" strokeWidth="2" /></svg>Nightly tracking</span>
          </div>
          <p className="sc-tl-swipe">Swipe the timeline · tap any marker</p>
        </>
      )}
    </div>
  )
}

const TL_CSS = `
.sc-tl{position:relative;min-width:0;max-width:100%}
.sc-tl-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:thin;outline:none;padding:4px 0 2px}
.sc-tl.compact .sc-tl-scroll{overflow:visible;padding:0;width:100%;min-width:0}
.sc-tl-scroll:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.sc-ax{font-family:var(--font-mono);font-size:10px;letter-spacing:.06em;fill:var(--sand-dark)}
.sc-ax.strong{fill:var(--ink);font-weight:600;letter-spacing:.1em;text-transform:uppercase;font-size:9.5px}
.sc-ax.soft{font-size:9px;letter-spacing:.12em;text-transform:uppercase}
.sc-lane{font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;fill:var(--ink)}
.sc-lane.soft{font-weight:400;fill:var(--sand-dark);letter-spacing:.08em}
.sc-span{font-family:var(--font-mono);font-size:9.5px;letter-spacing:.04em;fill:var(--ink-soft)}
.sc-trk{font-family:var(--font-mono);font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;fill:var(--signal)}
.sc-tl.compact .sc-trk{font-size:9px;letter-spacing:.03em}
.sc-hand{font-family:var(--font-display);font-style:italic;font-size:15px;fill:var(--signal)}
.sc-lbl{font-family:var(--font-mono);font-size:10.5px;font-weight:600;letter-spacing:.02em;cursor:pointer}
.sc-tl.compact .sc-lbl{font-size:9.5px}
.sc-lbl.on{text-decoration:underline;text-underline-offset:3px}
.sc-mk{cursor:pointer;outline:none}
.sc-mk:focus-visible circle:last-child{stroke:var(--teal);stroke-width:2}
.sc-tl-cap{margin:6px 0 0!important;font-size:13px;line-height:1.4;color:var(--ink-soft);min-height:2.8em}
.sc-tl-cap b{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;margin-right:4px}
.sc-tl-detail{display:flex;gap:18px;align-items:flex-start;justify-content:space-between;border-top:1px solid var(--ink);margin-top:10px;padding-top:14px;min-height:96px}
.sc-tl-dtext p{margin:0}
.sc-tl-dwhen{display:flex;align-items:center;gap:7px;font-family:var(--font-mono);font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
.sc-tl-dwhat{font-family:var(--font-display);font-size:clamp(20px,2.4vw,26px);line-height:1.25;margin-top:6px!important}
.sc-tl-dafter{font-size:15px;line-height:1.55;color:var(--ink-soft);margin-top:4px!important;max-width:62ch}
.sc-tl-nav{display:flex;align-items:center;gap:8px;flex:none;font-family:var(--font-mono);font-size:11px;color:var(--sand-dark);letter-spacing:.08em}
.sc-tl-nav button{all:unset;cursor:pointer;width:40px;height:40px;display:grid;place-items:center;border:1px solid var(--ink);font-size:16px;color:var(--ink);transition:background .2s,color .2s}
.sc-tl-nav button:hover,.sc-tl-nav button:focus-visible{background:var(--ink);color:var(--paper)}
.sc-tl-legend{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:16px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft)}
.sc-tl-legend span{display:inline-flex;align-items:center;gap:6px}
.sc-tl-swipe{display:none;font-family:var(--font-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--teal);margin:8px 0 0}
@media (max-width:940px){.sc-tl-swipe{display:block}}
@media (max-width:600px){.sc-tl-detail{flex-direction:column-reverse;gap:10px}.sc-tl-legend{gap:6px 12px;font-size:9.5px}}
${MOTION}
`

/* ───────────── 2. Lab trends ───────────── */

const X0 = '2024-06-15', X1 = '2026-09-10'
const LAB_EVENTS = [
  { d: '2024-10-07', k: 'A', label: 'Azithromycin' },
  { d: '2026-01-12', k: 'B', label: 'Brother’s strep' },
]
const STATUS: Record<Trend['status'], { label: string; tone: 'ok' | 'out' | 'watch' }> = {
  back_in_range: { label: 'Back in range', tone: 'ok' },
  now_out: { label: 'Above range', tone: 'out' },
  still_out: { label: 'Low · rising', tone: 'watch' },
}

const labId = (name: string) => `wren-lab-${name.toLowerCase().replace(/\(.*\)/, '').trim().replace(/[^a-z0-9]+/g, '-')}`

function TrendChart({ tr, i, compact }: { tr: Trend; i: number; compact: boolean }) {
  const box = useWidth<HTMLDivElement>(compact ? 240 : 420)
  const id = useId().replace(/:/g, '')
  const W = box.w, H = compact ? 96 : 176
  const Lm = compact ? 4 : 6, Rm = compact ? 6 : 50, Tm = compact ? 16 : 30, Bm = compact ? 16 : 26
  const x = (d: string) => Lm + 10 + ((T(d) - T(X0)) / (T(X1) - T(X0))) * (W - Lm - Rm - 20)
  const y = (v: number) => Tm + (1 - Math.min(v, tr.yMax) / tr.yMax) * (H - Tm - Bm)
  const pts = tr.points.map((p) => ({ ...p, X: x(p.date), Y: y(p.v), out: p.v < tr.lo || p.v > tr.hi }))
  const line = monotone(pts.map((p) => [p.X, p.Y]))
  const area = `${line} L${pts[pts.length - 1].X.toFixed(1)},${y(0)} L${pts[0].X.toFixed(1)},${y(0)} Z`
  const bandTop = y(Math.min(tr.hi, tr.yMax)), bandBot = y(Math.max(tr.lo, 0))
  const openTop = tr.hi > tr.yMax
  const st = STATUS[tr.status]
  const first = tr.points[0].v, last = tr.points[tr.points.length - 1].v
  const up = last > first
  const good = tr.status === 'back_in_range' || (tr.status === 'still_out' && up === (first < tr.lo))
  const pct = Math.round(Math.abs(last - first) / first * 100)
  const dl = i * 0.18
  const lp = pts[pts.length - 1]
  // Date labels: first and last always; a middle one only if it has room on both sides.
  const dateShown = pts.map((p, k) => k === 0 || k === pts.length - 1 || (p.X - pts[0].X > 62 && pts[pts.length - 1].X - p.X > 62))
  const name = tr.name.replace(' (strep antibody)', '').replace(' (iron stores)', '')
  return (
    <div id={compact ? undefined : labId(tr.name)} className={`sc-lt-card ${st.tone}`}>
      <div className="sc-lt-h">
        <p className="sc-lt-name">{name}{!compact && tr.name.includes('(') && <span> {tr.name.slice(tr.name.indexOf('('))}</span>}</p>
        <span className={`sc-lt-chip ${st.tone}`}>{st.label}</span>
      </div>
      <p className="sc-lt-big">
        <b>{last}</b><span className="u">{tr.unit}</span>
        <span className={`d ${good ? 'good' : 'bad'}`}>{up ? '▲' : '▼'} {compact ? `from ${first}` : `${pct}% from ${first} in ${fmtShort(tr.points[0].date)}`}</span>
      </p>
      <div ref={box.ref} className="sc-lt-plot">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label={`${tr.name}: ${tr.points.map((p) => `${p.v} ${tr.unit} in ${fmt(p.date)}`).join(', ')}. Reference range ${tr.lo} to ${tr.hi}. ${st.label}.`} style={{ display: 'block', overflow: 'visible' }}>
          <defs>
            <pattern id={`${id}h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="var(--signal)" strokeWidth="1" strokeOpacity=".28" /></pattern>
            <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--teal)" stopOpacity=".14" /><stop offset=".7" stopColor="var(--teal)" stopOpacity="0" /></linearGradient>
            <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--teal)" stopOpacity={openTop ? 0 : 0.13} /><stop offset={openTop ? 0.35 : 0} stopColor="var(--teal)" stopOpacity=".13" /><stop offset="1" stopColor="var(--teal)" stopOpacity=".13" /></linearGradient>
          </defs>
          {/* out-of-range zones */}
          {tr.hi < tr.yMax && <rect x={Lm} y={y(tr.yMax)} width={W - Lm - Rm} height={bandTop - y(tr.yMax)} fill={`url(#${id}h)`} />}
          {tr.lo > 0 && <rect x={Lm} y={bandBot} width={W - Lm - Rm} height={y(0) - bandBot} fill={`url(#${id}h)`} />}
          {/* reference band */}
          <rect x={Lm} y={bandTop} width={W - Lm - Rm} height={bandBot - bandTop} fill={`url(#${id}b)`} />
          {!openTop && <line x1={Lm} x2={W - Rm} y1={bandTop} y2={bandTop} stroke="var(--teal)" strokeOpacity=".5" strokeDasharray="4 3" />}
          {tr.lo > 0 && <line x1={Lm} x2={W - Rm} y1={bandBot} y2={bandBot} stroke="var(--teal)" strokeOpacity=".5" strokeDasharray="4 3" />}
          <line x1={Lm} x2={W - Rm} y1={y(0)} y2={y(0)} stroke="var(--ink)" strokeOpacity=".5" />
          {!compact && (
            <g>
              <text x={W - Rm + 6} y={(bandTop + bandBot) / 2 - 2} className="sc-ax" fill="var(--teal)" style={{ fill: 'var(--teal)' }}>range</text>
              <text x={W - Rm + 6} y={(bandTop + bandBot) / 2 + 10} className="sc-ax" style={{ fill: 'var(--teal)' }}>{tr.lo}–{tr.hi}</text>
            </g>
          )}
          {/* years + events */}
          {['2025-01-01', '2026-01-01'].map((d) => (
            <g key={d}>
              <line x1={x(d)} x2={x(d)} y1={y(0)} y2={y(0) + 4} stroke="var(--ink)" strokeOpacity=".5" />
              {compact && <text x={x(d)} y={H - 3} textAnchor="middle" className="sc-ax">{d.slice(0, 4)}</text>}
            </g>
          ))}
          {!compact && LAB_EVENTS.map((e) => (
            <g key={e.k}>
              <line x1={x(e.d)} x2={x(e.d)} y1={Tm - 14} y2={y(0)} stroke="var(--ink)" strokeOpacity=".28" strokeDasharray="2 3" />
              <circle cx={x(e.d)} cy={Tm - 20} r={7} fill="var(--paper)" stroke="var(--ink)" strokeOpacity=".5" />
              <text x={x(e.d)} y={Tm - 16.5} textAnchor="middle" className="sc-ax" style={{ fill: 'var(--ink)', fontSize: 9, fontWeight: 600 }}>{e.k}</text>
            </g>
          ))}
          {/* the line */}
          <path d={area} fill={`url(#${id}a)`} className="sc-fade" style={{ ['--d' as string]: `${dl + 0.9}s` }} />
          <path d={line} pathLength={1} fill="none" stroke="var(--teal-deep)" strokeWidth={compact ? 1.8 : 2.2} strokeLinecap="round" className="sc-draw-l" style={{ ['--d' as string]: `${dl + 0.2}s` }} />
          {pts.map((p, k) => {
            const isLast = k === pts.length - 1
            return (
              <g key={p.date} className="sc-pop" style={{ ['--d' as string]: `${dl + 0.35 + k * 0.28}s` }}>
                {p.out && <circle cx={p.X} cy={p.Y} r={compact ? 7 : 9} fill="var(--signal)" fillOpacity=".14" />}
                <circle cx={p.X} cy={p.Y} r={compact ? 3.6 : 4.6} fill={p.out ? 'var(--signal)' : 'var(--teal-deep)'} stroke="var(--paper)" strokeWidth={1.6} />
                {(!compact || isLast) && <text x={p.X} y={p.Y - (compact ? 7 : 10)} textAnchor={isLast && p.X > W - Rm - 20 ? 'end' : 'middle'} className={`sc-val${p.out ? ' out' : ''}`}>{p.v}</text>}
                {!compact && dateShown[k] && <text x={p.X} y={H - 6} textAnchor={k === 0 ? 'start' : isLast ? 'end' : 'middle'} className="sc-ax">{fmtShort(p.date)}</text>}
              </g>
            )
          })}
          {/* a pen loop around the result that matters most */}
          {!compact && tr.status === 'now_out' && (
            <g>
              <path d={penLoop(lp.X, lp.Y, 20, 15, 2)} pathLength={1} fill="none" stroke="var(--signal)" strokeWidth={1.4} strokeLinecap="round" className="sc-draw-l" style={{ ['--d' as string]: `${dl + 1.4}s` }} />
              <text x={lp.X - 24} y={lp.Y - 6} textAnchor="end" className="sc-hand sc-fade" style={{ ['--d' as string]: `${dl + 1.8}s` }}>after her brother&rsquo;s strep</text>
            </g>
          )}
        </svg>
      </div>
      {!compact && <p className="sc-lt-note">{tr.note}</p>}
    </div>
  )
}

export function LabTrends({ compact = false }: { compact?: boolean }) {
  const rv = useReveal<HTMLDivElement>(0.15)
  const order = compact ? [TRENDS[0], TRENDS[2], TRENDS[1], TRENDS[3]] : [TRENDS[0], TRENDS[2], TRENDS[1], TRENDS[3]]
  const aso = TRENDS[0], vd = TRENDS[1], fe = TRENDS[3], dn = TRENDS[2]
  const a = (t: Trend) => t.points[0].v, z = (t: Trend) => t.points[t.points.length - 1].v
  return (
    <div ref={rv.ref} className={`sc-lt${compact ? ' compact' : ''} ${rv.cls}`}>
      <style dangerouslySetInnerHTML={{ __html: LT_CSS }} />
      {!compact && (
        <div className="sc-lt-key">
          <span><i className="band" />Lab&rsquo;s normal range</span>
          <span><i className="hatch" />Out of range</span>
          <span><i className="pt out" />Out-of-range result</span>
          {LAB_EVENTS.map((e) => <span key={e.k}><i className="ev">{e.k}</i>{e.label}, {fmtShort(e.d)}</span>)}
        </div>
      )}
      <div className="sc-lt-grid">
        {order.map((t, i) => <TrendChart key={t.name} tr={t} i={i} compact={compact} />)}
      </div>
      {compact ? (
        <p className="sc-lt-better1"><b>Getting better:</b> ASO and vitamin D back in range; ferritin rising.</p>
      ) : (
        <div id="wren-better" className="sc-lt-better sc-fade" style={{ ['--d' as string]: '1.2s' }}>
          <div>
            <p className="k">What&rsquo;s getting better</p>
            <ul>
              <li><b>ASO</b> <span className="m">{a(aso)} → {z(aso)}</span> back in range, and it stayed down.</li>
              <li><b>Vitamin D</b> <span className="m">{a(vd)} → {z(vd)}</span> back in range since the drops.</li>
              <li><b>Ferritin</b> <span className="m">{a(fe)} → {z(fe)}</span> moving the right way. Not there yet.</li>
              <li><b>Flares</b> <span className="m">{FLARES[0].days} → {FLARES[1].days} nights</span> from her tracked nights.</li>
            </ul>
          </div>
          <div className="watch">
            <p className="k">Still to watch</p>
            <ul>
              <li><b>Anti-DNase B</b> <span className="m">{a(dn)} → {z(dn)}</span> rose after her brother&rsquo;s strep. It&rsquo;s why the household swabs are on her list.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

const LT_CSS = `${MOTION}
.sc-lt-key{display:flex;flex-wrap:wrap;gap:6px 18px;margin:0 0 14px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-soft)}
.sc-lt-key span{display:inline-flex;align-items:center;gap:7px}
.sc-lt-key i{display:inline-block;flex:none}
.sc-lt-key .band{width:18px;height:10px;background:rgba(46,110,112,.16);border-top:1px dashed var(--teal);border-bottom:1px dashed var(--teal)}
.sc-lt-key .hatch{width:18px;height:10px;background:repeating-linear-gradient(45deg,rgba(163,36,47,.35) 0 1px,transparent 1px 4px)}
.sc-lt-key .pt{width:9px;height:9px;border-radius:50%;background:var(--signal);box-shadow:0 0 0 3px rgba(163,36,47,.15)}
.sc-lt-key .ev{width:15px;height:15px;border-radius:50%;border:1px solid var(--ink-soft);font-style:normal;font-size:9px;display:grid;place-items:center;color:var(--ink)}
.sc-lt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--sand);border:1px solid var(--sand)}
.sc-lt-card{background:var(--paper);padding:16px 16px 12px;min-width:0}
.sc-lt.compact .sc-lt-grid{gap:0;background:none;border:0;column-gap:14px;row-gap:8px}
.sc-lt.compact .sc-lt-card{padding:0}
.sc-lt-h{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.sc-lt-name{margin:0;font-family:var(--font-display);font-size:19px;font-weight:500;line-height:1.15}
.sc-lt-name span{font-family:var(--font-body);font-size:12px;color:var(--sand-dark);font-weight:400}
.sc-lt.compact .sc-lt-name{font-family:var(--font-body);font-size:12.5px;font-weight:600}
.sc-lt-chip{flex:none;font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;padding:3px 7px;border:1px solid currentColor;white-space:nowrap}
.sc-lt-chip.ok{color:var(--teal);background:rgba(46,110,112,.07)}
.sc-lt-chip.out{color:#fff;background:var(--signal);border-color:var(--signal)}
.sc-lt-chip.watch{color:var(--signal)}
.sc-lt.compact .sc-lt-chip{font-size:8.5px;padding:2px 5px;letter-spacing:.06em}
.sc-lt-big{margin:6px 0 2px;display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px}
.sc-lt-big b{font-family:var(--font-display);font-weight:400;font-size:40px;line-height:1;letter-spacing:-.02em}
.sc-lt-card.out .sc-lt-big b{color:var(--signal)}
.sc-lt-big .u{font-family:var(--font-mono);font-size:10.5px;color:var(--sand-dark);letter-spacing:.06em}
.sc-lt-big .d{font-family:var(--font-mono);font-size:10.5px;font-weight:600;letter-spacing:.04em}
.sc-lt-big .d.good{color:var(--teal)}
.sc-lt-big .d.bad{color:var(--signal)}
.sc-lt.compact .sc-lt-big{margin:2px 0 0}
.sc-lt.compact .sc-lt-big b{font-size:24px}
.sc-lt.compact .sc-lt-big .u{display:none}
.sc-lt-plot{margin-top:4px}
.sc-val{font-family:var(--font-mono);font-size:11px;font-weight:600;fill:var(--ink)}
.sc-val.out{fill:var(--signal)}
.sc-lt.compact .sc-val{font-size:9.5px}
.sc-lt-note{margin:6px 0 0;font-size:13px;line-height:1.5;color:var(--ink-soft)}
.sc-lt-better{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:1px;background:var(--sand);border:1px solid var(--sand);border-top:0}
.sc-lt-better>div{background:var(--paper);padding:16px 18px;border-top:3px solid var(--teal)}
.sc-lt-better>div.watch{border-top-color:var(--signal)}
.sc-lt-better .k{margin:0 0 8px;font-family:var(--font-mono);font-size:10.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--teal)}
.sc-lt-better .watch .k{color:var(--signal)}
.sc-lt-better ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.sc-lt-better li{font-size:14.5px;line-height:1.5;color:var(--ink-soft)}
.sc-lt-better li b{color:var(--ink)}
.sc-lt-better .m{font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--teal);background:rgba(46,110,112,.08);padding:1px 6px;margin:0 2px;white-space:nowrap}
.sc-lt-better .watch .m{color:var(--signal);background:rgba(163,36,47,.07)}
.sc-lt-better1{margin:10px 0 0!important;font-size:13px;line-height:1.45;color:var(--ink-soft);padding-left:10px;border-left:3px solid var(--teal)}
.sc-lt-better1 b{color:var(--teal)}
@media (max-width:700px){
.sc-lt:not(.compact) .sc-lt-grid{grid-template-columns:minmax(0,1fr)}
.sc-lt-better{grid-template-columns:minmax(0,1fr)}
.sc-lt-big b{font-size:34px}
}
@media (max-width:600px){.sc-lt.compact .sc-lt-card:nth-child(n+3){display:none}}
.sc-armed .sc-draw-l{stroke-dasharray:1;stroke-dashoffset:1}
.sc-on .sc-draw-l{stroke-dasharray:1;animation:scDraw 1.1s cubic-bezier(.45,0,.2,1) var(--d,0s) both}
@media (prefers-reduced-motion:reduce){.sc-armed .sc-draw-l,.sc-on .sc-draw-l{stroke-dashoffset:0;animation:none}}
@media print{.sc-draw-l{stroke-dashoffset:0!important;animation:none!important}}
`

/* ───────────── 3. Never done ───────────── */

export function NeverDone({ compact = false }: { compact?: boolean }) {
  const rv = useReveal<HTMLDivElement>(0.2)
  const never = GAPS.filter((g) => g.state === 'never').slice(0, compact ? 3 : undefined)
  const chase = GAPS.find((g) => g.state === 'ordered')
  return (
    <div ref={rv.ref} className={`sc-nd${compact ? ' compact' : ''} ${rv.cls}`}>
      <style dangerouslySetInnerHTML={{ __html: ND_CSS }} />
      <ul>
        {never.map((g, i) => (
          <li key={g.what} className="sc-fade" style={{ ['--d' as string]: `${0.15 + i * 0.15}s` }}>
            <span className="sc-nd-tag">Never done</span>
            <b>{g.what}</b>
            {!compact && <span className="sc-nd-d">{g.detail}</span>}
          </li>
        ))}
        {!compact && chase && (
          <li className="soft sc-fade" style={{ ['--d' as string]: '.5s' }}>
            <span className="sc-nd-tag soft">Ordered, never resulted</span>
            <b>{chase.what}</b>
            <span className="sc-nd-d">{chase.detail}</span>
          </li>
        )}
      </ul>
      <p className="sc-nd-note">A test that was never run isn&rsquo;t a normal result.</p>
      {!compact && (
        <p className="sc-nd-five">
          A result can be missing for five reasons: {Object.values(GAP_STATES).map((g) => g.label.toLowerCase()).join(' · ')}. Only the first means &ldquo;order it.&rdquo;
        </p>
      )}
    </div>
  )
}

const ND_CSS = `${MOTION}
.sc-nd ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.sc-nd li{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:baseline;gap:4px 12px;padding:12px 14px 12px 18px;background:repeating-linear-gradient(-45deg,rgba(163,36,47,.06) 0 6px,transparent 6px 12px),var(--paper);border:1px dashed var(--signal);border-left:4px solid var(--signal)}
.sc-nd li b{font-family:var(--font-display);font-weight:500;font-size:18px;line-height:1.25;color:var(--ink)}
.sc-nd li.soft{background:var(--paper);border:1px solid var(--sand);border-left:4px solid var(--sand-dark)}
.sc-nd-tag{font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#fff;background:var(--signal);padding:3px 7px;white-space:nowrap;align-self:center}
.sc-nd-tag.soft{background:none;color:var(--sand-dark);border:1px solid var(--sand-dark)}
.sc-nd-d{grid-column:2;font-size:14px;line-height:1.5;color:var(--ink-soft)}
.sc-nd-note{margin:10px 0 0!important;font-family:var(--font-display);font-style:italic;font-size:16px;color:var(--signal)}
.sc-nd-five{margin:10px 0 0!important;padding-top:10px;border-top:1px solid var(--sand);font-size:13px;line-height:1.5;color:var(--ink-soft)}
.sc-nd.compact li{padding:8px 10px 8px 12px;gap:2px 10px}
.sc-nd.compact li b{font-size:15px}
.sc-nd.compact .sc-nd-tag{font-size:8.5px;padding:2px 5px}
.sc-nd.compact .sc-nd-note{font-size:14px;margin-top:6px!important}
@media (max-width:560px){.sc-nd li{grid-template-columns:minmax(0,1fr)}.sc-nd-tag{justify-self:start}.sc-nd-d{grid-column:1}}
`

/* ───────────── 4. The lab order slip ───────────── */

const SLIP = TESTS.map((t) => ({
  ...t,
  short: t.name.split(' — ')[0],
  who: t.name.includes(' — ') ? t.name.split(' — ')[1] : '',
  cpt: (t.codes.match(/CPT (.+)$/)?.[1] || '—').trim(),
  lab: t.codes.startsWith('CPT') ? '' : t.codes.split(' · ')[0].trim(),
  chase: GAPS.some((g) => g.state === 'ordered' && t.name.startsWith(g.what.split(' + ')[0])),
}))

export function OrderSlip({ compact = false, open = 'first', printable = false }: { compact?: boolean; open?: 'first' | 'all'; printable?: boolean }) {
  const rv = useReveal<HTMLDivElement>(0.15)
  const [openSet, setOpenSet] = useState<Set<number>>(() => new Set(open === 'all' ? SLIP.map((_, i) => i) : [0]))
  const slipRef = useRef<HTMLDivElement | null>(null)
  const rows = compact ? SLIP.slice(0, 3) : SLIP
  const toggle = (i: number) => setOpenSet((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n })
  const print = () => {
    const el = slipRef.current
    if (!el) return
    el.classList.add('sc-os-target')
    document.body.classList.add('sc-print-slip')
    const done = () => { document.body.classList.remove('sc-print-slip'); el.classList.remove('sc-os-target'); window.removeEventListener('afterprint', done) }
    window.addEventListener('afterprint', done)
    window.print()
    setTimeout(done, 1500)
  }
  const dob = `${KID.born.slice(5, 7)}/${KID.born.slice(8, 10)}/${KID.born.slice(0, 4)}`
  const prepared = `${MON[+KID.today.slice(5, 7) - 1]} ${+KID.today.slice(8, 10)}, ${KID.today.slice(0, 4)}`
  return (
    <div ref={rv.ref} id={compact ? undefined : 'wren-order'} className={`sc-os-wrap ${rv.cls}`}>
      <style dangerouslySetInnerHTML={{ __html: OS_CSS }} />
      <div ref={slipRef} className={`sc-os${compact ? ' compact' : ''}`}>
        <span className="sc-os-stamp">Sample &middot; fictional child</span>
        <header className="sc-os-head">
          <div className="sc-os-title">
            <p className="org">Plan B for PANS</p>
            <p className="ttl">Lab order worksheet</p>
            <p className="sub">With the insurance codes your doctor&rsquo;s office needs to order and bill it.</p>
          </div>
          {!compact && <p className="no">No. PB&ndash;SAMPLE&ndash;0001<br />Prepared {prepared}</p>}
        </header>
        <dl className="sc-os-pt">
          <div><dt>Patient</dt><dd>{KID.name} <i>(fictional)</i></dd></div>
          <div><dt>DOB</dt><dd>{dob}</dd></div>
          <div><dt>Age</dt><dd>{KID.age}</dd></div>
          {!compact && <div className="sig"><dt>Ordering clinician</dt><dd>&nbsp;</dd></div>}
        </dl>
        <div className="sc-os-table" role="table" aria-label="Tests to order, with codes">
          <div className="sc-os-tr th" role="row">
            <span role="columnheader" className="c-box" aria-label="Done" />
            <span role="columnheader">Test</span>
            <span role="columnheader">CPT <small>(insurance billing code)</small></span>
            <span role="columnheader">ICD-10 <small>(diagnosis code)</small></span>
            {!compact && <span role="columnheader" className="c-pri">Priority</span>}
          </div>
          {rows.map((t, i) => {
            const isOpen = !compact && openSet.has(i)
            return (
              <div key={t.name} className={`sc-os-row sc-fade${t.tier === 'Essential' ? ' ess' : ''}`} style={{ ['--d' as string]: `${0.2 + i * 0.12}s` }} role="rowgroup">
                <div className="sc-os-tr" role="row">
                  <span role="cell" className="c-box">
                    <svg viewBox="0 0 19 17" width="19" height="17" aria-hidden="true">
                      <rect x=".5" y="2.5" width="13" height="13" fill="var(--paper)" stroke="var(--ink)" />
                      {t.tier === 'Essential' && <path d={TICK} pathLength={1} fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" className="sc-draw-l" style={{ ['--d' as string]: `${0.7 + i * 0.25}s` }} />}
                    </svg>
                  </span>
                  <span role="cell" className="c-test">
                    <b>{t.short}</b>
                    {!compact && t.who && <small>{t.who}</small>}
                    {!compact && t.lab && <small className="mono">{t.lab}</small>}
                    {t.chase && <em className="chase">Already ordered &middot; chase it first</em>}
                  </span>
                  <span role="cell" className="c-code"><i>CPT &middot; billing</i>{t.cpt}</span>
                  <span role="cell" className="c-code icd"><i>ICD-10 &middot; diagnosis</i>{t.icd}</span>
                  {!compact && <span role="cell" className={`c-pri ${t.tier === 'Essential' ? 'ess' : ''}`}>{t.tier}</span>}
                </div>
                {!compact && (
                  <>
                    <button type="button" className="sc-os-more" aria-expanded={isOpen} onClick={() => toggle(i)}>
                      {isOpen ? '− Hide why, results + what to say' : '+ Why it matters, what it will show + what to say'}
                    </button>
                    {isOpen && (
                      <div className="sc-os-why">
                        <p><span>Why it matters</span>{t.finding}</p>
                        <div className="show"><span>What it will show us</span><p><b>If it&rsquo;s positive</b>{t.pos}</p><p><b>If it&rsquo;s normal</b>{t.neg}</p></div>
                        <p className="say"><span>If the doctor pushes back</span>{t.say}</p>
                      </div>
                    )}
                  </>
                )}
                {compact && i === 0 && <p className="sc-os-say1"><span>If the doctor pushes back</span>{t.say}</p>}
              </div>
            )
          })}
        </div>
        <footer className="sc-os-foot">
          {compact
            ? <p>+ {SLIP.length - rows.length} more on Wren&rsquo;s list, each with why it matters.</p>
            : <>
                <p><b>Home:</b> 1 &middot; <b>Swabs:</b> 2, 3 &middot; <b>One blood draw, one stick:</b> 2, 4, 6, 7 &middot; <b>IGeneX send-out:</b> 5</p>
                <p>Codes are a starting point. Her doctor picks the final codes. Education, not medical advice.</p>
              </>}
        </footer>
      </div>
      {printable && (
        <div className="sc-os-print">
          <button type="button" onClick={print}>
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M5 7V2h10v5M5 15H2V8h16v7h-3M5 12h10v6H5z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            Print / bring to your doctor
          </button>
          <span>Sample only. Yours comes with your Synthesis.</span>
        </div>
      )}
    </div>
  )
}

const OS_CSS = `${MOTION}
.sc-os{position:relative;background:#FFFEFB;border:1px solid var(--ink);padding:clamp(16px,2.6vw,28px) clamp(14px,2.6vw,30px) clamp(14px,2vw,20px);box-shadow:8px 8px 0 var(--cream-soft),0 30px 50px -40px rgba(31,36,36,.45);background-image:linear-gradient(90deg,transparent 0,transparent calc(100% - 1px),rgba(31,36,36,.04) 100%);color:var(--ink)}
.sc-os p{margin:0}
.sc-os-stamp{position:absolute;top:clamp(12px,2vw,20px);right:clamp(12px,2.6vw,30px);font-family:var(--font-mono);font-size:10px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--teal);pointer-events:none}
.sc-os.compact .sc-os-stamp{position:static;display:block;margin:0 0 8px}
.sc-os.compact .sc-os-head{padding-right:0}

.sc-os-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding-bottom:10px;border-bottom:2px solid var(--ink);padding-right:130px}
.sc-os-title .org{font-family:var(--font-mono);font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--teal)}
.sc-os-title .ttl{font-family:var(--font-display);font-size:clamp(24px,3vw,32px);line-height:1.05;margin-top:2px!important}
.sc-os-title .sub{font-size:13.5px;line-height:1.4;color:var(--ink-soft);margin-top:4px!important}
.sc-os.compact .sc-os-title .sub{font-size:12.5px}
.sc-os-tr.th small{font-weight:400;letter-spacing:.06em;text-transform:none;font-size:10px}
.sc-os.compact .sc-os-tr.th{display:none}
.sc-os.compact .c-code i{display:block;white-space:nowrap;font-size:9.5px;color:var(--ink-soft)}
.sc-os.compact .c-code{font-size:13px}
.sc-os-head .no{font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;color:var(--sand-dark);text-align:right;line-height:1.6}
.sc-os-pt{display:flex;flex-wrap:wrap;gap:0;margin:0;border-bottom:1px solid var(--ink)}
.sc-os-pt div{padding:7px 16px 7px 0;margin-right:16px;border-right:1px solid var(--sand)}
.sc-os-pt div:last-child{border-right:0}
.sc-os-pt dt{font-family:var(--font-mono);font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark)}
.sc-os-pt dd{margin:1px 0 0;font-family:var(--font-mono);font-size:13px;font-weight:600}
.sc-os-pt dd i{font-weight:400;color:var(--sand-dark)}
.sc-os-pt .sig{flex:1;min-width:160px}
.sc-os-pt .sig dd{border-bottom:1px solid var(--ink);height:16px}
.sc-os-tr{display:grid;grid-template-columns:24px minmax(0,1fr) minmax(0,.62fr) minmax(0,.5fr) 96px;gap:0 12px;align-items:baseline}
.sc-os.compact .sc-os-tr{grid-template-columns:22px minmax(0,1fr) minmax(0,.66fr) minmax(0,.66fr)}
.sc-os-tr.th{padding:8px 0 6px;border-bottom:1px solid var(--ink)}
.sc-os-tr.th span{font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark)}
.sc-os-row{border-bottom:1px solid var(--sand);padding:10px 0 8px}
.sc-os-row:last-child{border-bottom:1px solid var(--ink)}
.c-box{align-self:start;padding-top:2px}
.c-test b{display:block;font-family:var(--font-display);font-weight:500;font-size:18px;line-height:1.2}
.sc-os.compact .c-test b{font-size:15.5px}
.c-test small{display:block;font-size:12.5px;color:var(--ink-soft);line-height:1.4;margin-top:1px}
.c-test small.mono{font-family:var(--font-mono);font-size:10.5px;color:var(--sand-dark);letter-spacing:.04em}
.c-test .chase{display:inline-block;margin-top:4px;font-style:normal;font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--signal);border:1px solid var(--signal);padding:1px 6px}
.c-code{font-family:var(--font-mono);font-size:12.5px;font-weight:600;color:var(--teal-deep);letter-spacing:.02em;line-height:1.45}
.c-code.icd{color:var(--ink)}
.c-code i{display:none;font-style:normal;font-weight:400;font-size:9px;letter-spacing:.14em;color:var(--sand-dark);margin-right:6px}
.c-pri{font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--sand-dark);text-align:right}
.c-pri.ess{color:var(--teal)}
.sc-os-more{all:unset;cursor:pointer;margin:6px 0 0 36px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal);min-height:32px;display:inline-flex;align-items:center}
.sc-os-more:hover,.sc-os-more:focus-visible{text-decoration:underline;text-underline-offset:3px}
.sc-os-why{margin:2px 0 4px 36px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px 22px;animation:scFade .35s ease both}
.sc-os-why p{font-size:14px;line-height:1.55;color:var(--ink-soft)}
.sc-os-why .show p{margin:0 0 4px!important}
.sc-os-why .show b{display:inline-block;margin-right:6px;font-family:var(--font-mono);font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--teal-deep)}
.sc-os-why .say{grid-column:1 / -1}
.sc-os-why span,.sc-os-say1 span{display:block;font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin-bottom:2px}
.sc-os-why .say,.sc-os-say1{font-family:var(--font-display);font-style:italic;font-size:16.5px;line-height:1.4;color:var(--teal-deep);border-left:2px solid var(--teal);padding-left:12px}
.sc-os-say1{margin:8px 0 2px 34px!important;font-size:14.5px}
.sc-os-say1 span{font-style:normal}
.sc-os-foot{padding-top:10px;display:grid;gap:3px}
.sc-os-foot p{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.04em;color:var(--sand-dark);line-height:1.6}
.sc-os-foot b{color:var(--ink);font-weight:600}
.sc-os-print{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-top:20px}
.sc-os-print button{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:9px;min-height:46px;padding:0 18px;border:1px solid var(--ink);font-family:var(--font-mono);font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);background:var(--paper);transition:background .2s,color .2s}
.sc-os-print button:hover,.sc-os-print button:focus-visible{background:var(--ink);color:var(--paper)}
.sc-os-print span{font-size:13px;color:var(--sand-dark);font-style:italic}
@media (max-width:700px){
.sc-os-head{padding-right:96px}
.sc-os-title .sub{font-size:13.5px;line-height:1.4;color:var(--ink-soft);margin-top:4px!important}
.sc-os.compact .sc-os-title .sub{font-size:12.5px}
.sc-os-tr.th small{font-weight:400;letter-spacing:.06em;text-transform:none;font-size:10px}
.sc-os.compact .sc-os-tr.th{display:none}
.sc-os.compact .c-code i{display:block;white-space:nowrap;font-size:9.5px;color:var(--ink-soft)}
.sc-os.compact .c-code{font-size:13px}
.sc-os-head .no{display:none}
.sc-os-stamp{position:static;display:block;margin:0 0 8px;font-size:9px;letter-spacing:.12em}
.sc-os-head{padding-right:0!important}
.sc-os-tr,.sc-os.compact .sc-os-tr{grid-template-columns:22px minmax(0,1fr) minmax(0,1fr);gap:2px 10px}
.sc-os-tr.th{display:none}
.c-test{grid-column:2 / -1}
.c-code{grid-column:2;font-size:11.5px}
.c-code.icd{grid-column:3}
.c-code i{display:block}
.c-pri{display:none}
.sc-os-more{margin-left:32px}
.sc-os-why{grid-template-columns:minmax(0,1fr);margin-left:32px}
.sc-os-say1{margin-left:32px!important}
}
@media print{
body.sc-print-slip *{visibility:hidden!important}
body.sc-print-slip .sc-os-target,body.sc-print-slip .sc-os-target *{visibility:visible!important}
body.sc-print-slip .sc-os-target{position:absolute;left:0;top:0;width:100%;box-shadow:none}
.sc-os .sc-fade{opacity:1!important;animation:none!important}
.sc-os-more{display:none!important}
}
`

/* ───────────── 5. The leading hypothesis ───────────── */
// Mirrors the app's hypothesis card: exactly one `leading`, plain words, no lab values (the charts own those),
// each reason pointing at the place in her own story that shows it. Then the plan, Phase 1 before Phase 2,
// what to rate tonight (daily_tracking), and two quiet tabs: the doctor letter and the questions only a parent can answer.

const TRACK_HREF = `https://app.planbforpans.com/signup?from=synthesis-leading&next=${encodeURIComponent('/tracker')}`

function flash(el: Element | null) {
  if (!el) return
  el.scrollIntoView({ behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
  el.classList.remove('sc-lh-hit')
  void (el as HTMLElement).offsetWidth
  el.classList.add('sc-lh-hit')
  setTimeout(() => el.classList.remove('sc-lh-hit'), 2200)
}

function Jump({ link }: { link: LeadLink }) {
  const target = link.tl ? '#wren-timeline' : link.lab ? `#${labId(link.lab)}` : link.slip ? '#wren-order' : '#wren-watch'
  return (
    <a
      className="sc-lh-jump"
      href={target}
      onClick={(e) => {
        const el = document.querySelector(target)
        if (!el) return
        e.preventDefault()
        if (link.tl) window.dispatchEvent(new CustomEvent('wren:tl', { detail: link.tl }))
        flash(el)
      }}
    >
      <span aria-hidden="true">&#8599;</span>{link.label}
    </a>
  )
}

const PHASE = { 1: 'Phase 1 · the biology', 2: 'Phase 2 · if needed', 0: 'Throughout' } as const

export function LeadingHypothesis() {
  const rv = useReveal<HTMLDivElement>(0.12)
  const [tab, setTab] = useState<'letter' | 'ask'>('letter')
  const [copied, setCopied] = useState(false)
  const letterRef = useRef<HTMLDivElement | null>(null)
  const tabsId = useId().replace(/:/g, '')
  const copy = async () => {
    try { await navigator.clipboard.writeText(DOCTOR_LETTER); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* no clipboard */ }
  }
  const print = () => {
    const el = letterRef.current
    if (!el) return
    el.classList.add('sc-lh-print-target')
    document.body.classList.add('sc-lh-print')
    const done = () => { document.body.classList.remove('sc-lh-print'); el.classList.remove('sc-lh-print-target'); window.removeEventListener('afterprint', done) }
    window.addEventListener('afterprint', done)
    window.print()
    setTimeout(done, 1500)
  }
  return (
    <div ref={rv.ref} className={`sc-lh ${rv.cls}`}>
      <style dangerouslySetInnerHTML={{ __html: LH_CSS }} />

      <div className="sc-lh-did sc-fade" style={{ ['--d' as string]: '.05s' }}>
        <p className="sc-lh-k"><span className="sc-lh-lead">Leading</span>What we think did it</p>
        <p className="sc-lh-did-t">{LEADING.did}</p>
      </div>

      <div className="sc-lh-two">
        <div className="sc-lh-why">
          <p className="sc-lh-k">Why we think so</p>
          <ol>
            {LEADING.why.map((w, i) => (
              <li key={w.text} className="sc-fade" style={{ ['--d' as string]: `${0.25 + i * 0.12}s` }}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <p>{w.text} <Jump link={w.link} /></p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="sc-lh-mind sc-fade" style={{ ['--d' as string]: '.75s' }}>
          <p className="sc-lh-k">What would change our mind</p>
          <p className="sc-lh-mind-t">{LEADING.changeMind}</p>
          <p className="sc-lh-better">What&rsquo;s already getting better is named in the lab trends. <a href="#wren-better" onClick={(e) => { const el = document.querySelector('#wren-better'); if (el) { e.preventDefault(); flash(el) } }}>See it &rarr;</a></p>
        </aside>
      </div>

      <div className="sc-lh-fix">
        <p className="sc-lh-k">How to fix it &middot; in order, with her doctor</p>
        <ol>
          {LEADING.fix.map((f, i) => (
            <li key={f.t} className={`sc-fade ph${f.phase}`} style={{ ['--d' as string]: `${0.35 + i * 0.12}s` }}>
              <span className="sc-lh-ph">{PHASE[f.phase as 0 | 1 | 2]}</span>
              <b className="n">{i + 1}</b>
              <p className="t">{f.t}</p>
              <p className="d">{f.d}</p>
              {f.link && <Jump link={f.link} />}
            </li>
          ))}
        </ol>
      </div>

      <div id="wren-watch" className="sc-lh-watch">
        <div className="sc-lh-watch-h">
          <p className="sc-lh-k">What to watch at home, starting tonight</p>
          <p className="sc-lh-watch-l">Three taps at bedtime. They&rsquo;re already loaded in her tracker, and you can add or remove any of them.</p>
        </div>
        <ul>
          {TRACK.map((t) => (
            <li key={t.k}><b>{t.k}</b><span className="sc">{t.scale}</span><span className="tl">{t.tells}</span></li>
          ))}
        </ul>
        <a className="cta-teal" href={TRACK_HREF} rel="noopener">Start tracking tonight &rarr;</a>
      </div>

      <div className="sc-lh-tabs">
        <div className="sc-lh-tablist" role="tablist" aria-label="More from Wren’s Synthesis">
          <button type="button" role="tab" id={`${tabsId}-l`} aria-controls={`${tabsId}-lp`} aria-selected={tab === 'letter'} onClick={() => setTab('letter')}>A note for her doctor</button>
          <button type="button" role="tab" id={`${tabsId}-a`} aria-controls={`${tabsId}-ap`} aria-selected={tab === 'ask'} onClick={() => setTab('ask')}>Questions only you can answer</button>
        </div>
        {tab === 'letter' ? (
          <div role="tabpanel" id={`${tabsId}-lp`} aria-labelledby={`${tabsId}-l`} className="sc-lh-panel">
            <p className="sc-lh-pl">Gentle, and written as a team. Copy it into an email or the patient portal, or print it for the visit.</p>
            <div ref={letterRef} className="sc-lh-letter"><pre>{DOCTOR_LETTER}</pre></div>
            <div className="sc-lh-btns">
              <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy the letter'}</button>
              <button type="button" className="ghost" onClick={print}>Print</button>
            </div>
          </div>
        ) : (
          <div role="tabpanel" id={`${tabsId}-ap`} aria-labelledby={`${tabsId}-a`} className="sc-lh-panel">
            <p className="sc-lh-pl">Quick checks no lab can do. If you see any of these, tell her doctor.</p>
            <ul className="sc-lh-ask">
              {QUESTIONS.map((q) => <li key={q.q}><b>{q.q}</b><span>{q.why}</span></li>)}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

const LH_CSS = `${MOTION}
.sc-lh{color:var(--ink)}
.sc-lh p{margin:0}
.sc-lh-k{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;font-family:var(--font-mono);font-size:10.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 10px!important}
.sc-lh-lead{color:#fff;background:var(--teal-deep);padding:3px 8px;letter-spacing:.14em}
.sc-lh-did{border-left:4px solid var(--teal-deep);padding:4px 0 4px clamp(14px,2.4vw,26px);margin-bottom:clamp(22px,3vw,34px)}
.sc-lh-did-t{font-family:var(--font-display);font-size:clamp(22px,2.7vw,31px);line-height:1.28;letter-spacing:-.005em;max-width:46ch;color:var(--ink)}
.sc-lh-two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(18px,3vw,40px);align-items:start;margin-bottom:clamp(24px,3.4vw,40px)}
.sc-lh-why ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--ink)}
.sc-lh-why li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;padding:12px 0;border-bottom:1px solid var(--sand)}
.sc-lh-why li b{font-family:var(--font-mono);font-size:12px;font-weight:600;color:var(--teal);padding-top:4px}
.sc-lh-why li p{font-size:15.5px;line-height:1.55;color:var(--ink-soft)}
.sc-lh-jump{display:inline-flex;align-items:center;gap:4px;margin-left:2px;font-family:var(--font-mono);font-size:11px;letter-spacing:.04em;color:var(--teal);text-decoration:none;border-bottom:1px dotted var(--teal);white-space:nowrap}
.sc-lh-jump:hover{color:var(--teal-deep);border-bottom-style:solid}
.sc-lh-mind{border:1px dashed var(--sand-dark);padding:16px 18px;background:repeating-linear-gradient(-45deg,rgba(31,36,36,.025) 0 6px,transparent 6px 12px),var(--paper)}
.sc-lh-mind .sc-lh-k{color:var(--ink)}
.sc-lh-mind-t{font-family:var(--font-display);font-style:italic;font-size:19px;line-height:1.38;color:var(--ink)}
.sc-lh-better{margin-top:14px!important;padding-top:12px;border-top:1px solid var(--sand);font-size:13.5px;line-height:1.5;color:var(--ink-soft)}
.sc-lh-better a{color:var(--teal);text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.sc-lh-fix{margin-bottom:clamp(22px,3vw,36px)}
.sc-lh-fix ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1px;background:var(--sand);border:1px solid var(--sand)}
.sc-lh-fix li{position:relative;background:var(--paper);padding:14px 14px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}
.sc-lh-ph{font-family:var(--font-mono);font-size:9.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--teal);padding-bottom:8px;border-bottom:3px solid var(--teal);min-height:2.4em}
.sc-lh-fix li.ph2 .sc-lh-ph{color:var(--ink);border-bottom-color:var(--ink)}
.sc-lh-fix li.ph0 .sc-lh-ph{color:var(--sand-dark);border-bottom:3px dotted var(--sand-dark)}
.sc-lh-fix li.ph1+li.ph1 .sc-lh-ph{color:transparent}
.sc-lh-fix .n{font-family:var(--font-display);font-weight:400;font-size:38px;line-height:1;color:var(--teal-deep);margin-top:4px}
.sc-lh-fix li.ph2 .n{color:var(--ink)}
.sc-lh-fix li.ph0 .n{color:var(--sand-dark)}
.sc-lh-fix .t{font-family:var(--font-display);font-size:19px;font-weight:500;line-height:1.2}
.sc-lh-fix .d{font-size:13.5px;line-height:1.5;color:var(--ink-soft);flex:1}
.sc-lh-fix .sc-lh-jump{align-self:flex-start;margin:4px 0 0}
.sc-lh-watch{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr) auto;gap:14px clamp(18px,3vw,36px);align-items:center;padding:18px 0;border-top:2px solid var(--ink);border-bottom:1px solid var(--ink);margin-bottom:clamp(20px,3vw,30px)}
.sc-lh-watch .sc-lh-k{color:var(--ink);margin-bottom:6px!important}
.sc-lh-watch-l{font-size:14px;line-height:1.5;color:var(--ink-soft)}
.sc-lh-watch ul{list-style:none;margin:0;padding:0;display:grid;gap:0}
.sc-lh-watch li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:7px 0;border-bottom:1px dotted var(--sand-dark)}
.sc-lh-watch li:last-child{border-bottom:0}
.sc-lh-watch li b{font-weight:600;font-size:14.5px;line-height:1.35}
.sc-lh-watch .sc{font-family:var(--font-mono);font-size:11px;color:var(--teal);white-space:nowrap;align-self:baseline}
.sc-lh-watch .tl{grid-column:1 / -1;font-size:12.5px;color:var(--sand-dark);line-height:1.4}
.sc-lh-watch .cta-teal{white-space:nowrap}
.sc-lh-tablist{display:flex;flex-wrap:wrap;gap:4px 22px;border-bottom:1px solid var(--sand)}
.sc-lh-tablist button{appearance:none;background:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;padding:8px 0;font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);cursor:pointer}
.sc-lh-tablist button[aria-selected="true"]{color:var(--ink);border-bottom-color:var(--teal)}
.sc-lh-tablist button:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.sc-lh-panel{padding-top:14px}
.sc-lh-pl{font-size:13.5px;color:var(--ink-soft);margin-bottom:10px!important}
.sc-lh-letter{max-width:68ch;background:var(--cream-soft);border-left:3px solid var(--teal);padding:16px clamp(14px,2.4vw,22px)}
.sc-lh-letter pre{margin:0;white-space:pre-wrap;word-break:break-word;font-family:var(--font-display);font-size:17px;line-height:1.5;color:var(--ink)}
.sc-lh-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}
.sc-lh-btns button{appearance:none;cursor:pointer;font-family:var(--font-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;padding:9px 14px;background:var(--teal-deep);color:#fff;border:1px solid var(--teal-deep)}
.sc-lh-btns button.ghost{background:none;color:var(--teal-deep)}
.sc-lh-ask{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--sand);border:1px solid var(--sand)}
.sc-lh-ask li{background:var(--paper);padding:12px 14px;display:flex;flex-direction:column;gap:4px}
.sc-lh-ask b{font-family:var(--font-display);font-weight:500;font-size:17.5px;line-height:1.3}
.sc-lh-ask span{font-size:13.5px;line-height:1.5;color:var(--ink-soft)}
.sc-lh-hit{animation:scLhHit 2.2s ease}
@keyframes scLhHit{0%,40%{box-shadow:0 0 0 3px var(--teal)}100%{box-shadow:0 0 0 3px transparent}}
@media (max-width:960px){
.sc-lh-fix ol{grid-template-columns:minmax(0,1fr)}
.sc-lh-fix li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:2px 12px;padding:12px 14px}
.sc-lh-fix .sc-lh-ph{grid-column:1 / -1;border-bottom-width:2px;padding-bottom:6px;margin-bottom:6px;min-height:0}
.sc-lh-fix li.ph1+li.ph1 .sc-lh-ph{display:none}
.sc-lh-fix .n{grid-row:span 3;font-size:32px;margin-top:0}
.sc-lh-fix .t,.sc-lh-fix .d,.sc-lh-fix .sc-lh-jump{grid-column:2}
.sc-lh-watch{grid-template-columns:minmax(0,1fr)}
.sc-lh-watch .cta-teal{justify-self:start}
}
@media (max-width:760px){.sc-lh-two{grid-template-columns:minmax(0,1fr)}.sc-lh-ask{grid-template-columns:minmax(0,1fr)}}
@media print{
body.sc-lh-print *{visibility:hidden!important}
body.sc-lh-print .sc-lh-print-target,body.sc-lh-print .sc-lh-print-target *{visibility:visible!important}
body.sc-lh-print .sc-lh-print-target{position:absolute;left:0;top:0;width:100%;background:#fff;border:0}
.sc-lh .sc-fade{opacity:1!important;animation:none!important}
}
`

/* ───────────── All of it, for the /synthesis step page ───────────── */

export default function SynthesisShowcase() {
  return (
    <section className="sc-show" aria-labelledby="sc-show-h">
      <style dangerouslySetInnerHTML={{ __html: SHOW_CSS }} />
      <div className="sc-show-in">
        <div className="sc-show-top">
          <p className="sc-show-k"><span>Sample &mdash; fictional child</span>Inside Wren&rsquo;s Synthesis</p>
          <h2 id="sc-show-h">Her whole story, <em>read together.</em></h2>
          <p className="sc-show-alike"><span>{NO_TWO_ALIKE.k}</span>{NO_TWO_ALIKE.t}</p>
        </div>

        <div className="sc-show-video">
          <p className="sc-show-k">Watch it first &middot; 1&frac12; min</p>
          <p className="sc-show-line">Minta walks through Wren&rsquo;s Synthesis, start to finish. Captions on; sound only when you press play.</p>
          <SynthesisVideo />
        </div>

        <div className="sc-show-fig">
          <p className="sc-show-fh"><b>A</b>Birth to now</p>
          <p className="sc-show-line">Every illness, flare, treatment and lab day on one line.</p>
          <StoryTimeline />
        </div>

        <div className="sc-show-fig sc-show-lead" id="leading">
          <p className="sc-show-fh"><b>B</b>What we think is driving it</p>
          <p className="sc-show-ttl">Our leading hypothesis</p>
          <p className="sc-show-line">What did it, why we think so, and how to fix it. A theory to test with her doctor, never a verdict.</p>
          <LeadingHypothesis />
        </div>

        <div className="sc-show-fig">
          <p className="sc-show-fh"><b>C</b>Lab trends</p>
          <p className="sc-show-line">Every result tested twice or more, against the lab&rsquo;s own range. Better and worse, both named.</p>
          <LabTrends />
        </div>

        <div className="sc-show-fig sc-show-two">
          <div>
            <p className="sc-show-fh"><b>D</b>What&rsquo;s missing</p>
            <p className="sc-show-line">Tests nobody ever ran, pulled out so they can&rsquo;t hide.</p>
            <NeverDone />
          </div>
          <div>
            <p className="sc-show-fh"><b>E</b>Tests to order</p>
            <p className="sc-show-line"><strong>Every test your child needs, with the insurance codes, and how to order it.</strong> The test list itself is free from Minta, any time; the Synthesis puts it inside the whole written picture.</p>
            <OrderSlip open="first" printable />
          </div>
        </div>
        <div className="sc-show-cta">
          <p><b>The tests your child still needs are free.</b> Add any labs and Minta gives you the list right away: what, where and why, ready to print.</p>
          <a className="cta-teal" href={`https://app.planbforpans.com/signup?from=synthesis-showcase&next=${encodeURIComponent('/tracker')}`} rel="noopener">Sign up free &rarr;</a>
        </div>
        <p className="sc-show-fine">Wren is invented. Every name, date and number here is made up to show the format. <a href="/sample-synthesis">Read her full sample Synthesis &rarr;</a></p>
      </div>
    </section>
  )
}

const SHOW_CSS = `
.sc-show{padding:clamp(64px,8vw,112px) 24px;border-bottom:1px solid var(--sand);background:var(--cream);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:28px 28px}
.sc-show-in{max-width:1160px;margin:0 auto}
.sc-show-top{border-top:1px solid var(--ink);padding-top:14px;margin-bottom:clamp(28px,4vw,48px)}
.sc-show-k{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 14px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal)}
.sc-show-k span{color:var(--ink);letter-spacing:.16em}
.sc-show h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.05;letter-spacing:-.02em;margin:0;max-width:20ch}
.sc-show h2 em{color:var(--teal)}
.sc-show-alike{margin:16px 0 0;max-width:62ch;font-family:var(--font-display);font-style:italic;font-size:clamp(17px,1.9vw,20px);line-height:1.45;color:var(--ink-soft)}
.sc-show-alike span{display:block;margin-bottom:4px;font-family:var(--font-mono);font-style:normal;font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal)}
.sc-show-fig{background:var(--paper);border:1px solid var(--sand);padding:clamp(16px,2.6vw,30px);margin-bottom:clamp(18px,2.4vw,28px)}
.sc-show-fh{display:flex;align-items:center;gap:10px;margin:0 0 4px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--ink)}
.sc-show-fh b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-weight:500;letter-spacing:0;font-size:11px}
.sc-show-line{font-family:var(--font-display);font-size:clamp(18px,2vw,22px);line-height:1.35;color:var(--ink-soft);margin:6px 0 18px;max-width:60ch}
.sc-show-ttl{font-family:var(--font-display);font-weight:400;font-size:clamp(30px,4vw,46px);line-height:1.02;letter-spacing:-.015em;margin:10px 0 0!important;color:var(--ink)}
.sc-show-lead{border-top:3px solid var(--teal-deep)}
.sc-show-line strong{color:var(--ink);font-weight:500}
.sc-show-video{max-width:920px;margin:0 0 clamp(36px,5vw,64px)}
.sc-show-two{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);gap:clamp(24px,3.6vw,48px);align-items:start}
.sc-show-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 28px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);padding:20px 0;margin:8px 0 18px}
.sc-show-cta p{margin:0;font-family:var(--font-display);font-size:clamp(19px,2.2vw,24px);line-height:1.35;color:var(--ink-soft);max-width:56ch}
.sc-show-cta b{color:var(--ink);font-weight:500}
.sc-show-fine{font-size:var(--t-small);color:var(--sand-dark);margin:6px 0 0}
.sc-show-fine a{color:var(--teal);text-decoration:underline;text-underline-offset:3px}
@media (max-width:960px){.sc-show-two{grid-template-columns:minmax(0,1fr)}}
@media (max-width:900px){.sc-show{padding-left:16px;padding-right:16px}}
`
