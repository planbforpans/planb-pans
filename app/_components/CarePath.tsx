'use client'

import { useEffect, useRef, useState } from 'react'
import { PHASE_1, PHASE_2, PHASE_LINE } from './care-path-copy'

// The care path: ONE left-to-right sequence with ONE drawing (Rachel, 2026-11-30: the old version "isn't totally
// clear what should be happening. We have two conflicting images side by side."). Phase 1 is biology first (what the
// labs and the Synthesis are for); an arrow; Phase 2 is what the child needs to rebuild. Same words everywhere it
// appears: the homepage (step 3), /labs and /method.

const MARKERS = [
  { label: 'Infection', from: 26 },
  { label: 'Immune', from: 150 },
  { label: 'Inflam.', from: 34 },
  { label: 'Nutrients', from: 156 },
]
const BUILD = [
  { label: 'Therapy', h: 34 },
  { label: 'OT/Speech', h: 52 },
  { label: 'School', h: 70 },
  { label: 'ERP', h: 88 },
]

// Phase 2 options (Rachel, 2026-11-30: "list back for sure"). Same list and order as before #51; a chip links to its
// Field Guide chapter when one exists. * = with an experienced practitioner.
type Option = { t: string; href?: string; note?: boolean }
const OPTIONS: Option[] = [
  { t: 'Nervous-system regulation', href: '/nervous-system.html' },
  { t: 'Brain retraining', href: '/brain-retraining-kids.html' },
  { t: 'Neurofeedback & biofeedback', href: '/neurofeedback-biofeedback-autism-adhd.html' },
  { t: 'MeRT', href: '/mert-for-autism.html' },
  { t: 'Behavioral therapy' },
  { t: 'Speech therapy + AAC (talking device/app)' },
  { t: 'Intensive speech-motor therapy (AMMT · DTTC · PROMPT)' },
  { t: 'Play-based engagement therapy (JASPER)' },
  { t: 'Biomagnetism', href: '/biomagnetism.html' },
  { t: 'Homeopathy', href: '/homeopathy.html' },
  { t: 'Craniosacral work' },
  { t: 'Red light therapy', href: '/red-light-therapy-autism-pans.html' },
  { t: 'Transcranial photobiomodulation (near-infrared)', href: '/red-light-therapy-autism-pans.html' },
  { t: 'PEMF' },
  { t: 'Hyperbaric oxygen (HBOT)', href: '/hbot.html' },
  { t: 'Methylene blue', href: '/methylene-blue.html' },
  { t: 'LDN', href: '/ldn.html' },
  { t: 'Phage therapy', href: '/phage.html' },
  { t: 'Peptide therapies', href: '/peptides.html' },
  { t: 'FMT', href: '/fmt.html' },
  { t: 'Probiotic enemas', href: '/gut.html' },
  { t: 'Helminthic therapy', href: '/helminths.html' },
  { t: 'Ozone (rectal)', href: '/ozone.html', note: true },
  { t: 'Blood ozone (EBOO)', href: '/eboo.html', note: true },
  { t: 'Sulforaphane' },
  { t: 'CBD (hemp, low THC)' },
  { t: 'TruDOSE (own platelets)', note: true },
  { t: 'Cerebrolysin', href: '/peptides.html', note: true },
  { t: 'Suramin (clinical trial only)', note: true },
  { t: 'Stem cells' },
]

const CSS = `
.cp{margin-top:clamp(48px,6vw,80px);border-top:1px solid var(--ink);padding-top:20px}
.cp-fig{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 14px}
.cp-title{font-size:var(--t-h2);margin:0 0 clamp(24px,3.5vw,40px);max-width:760px}
.cp-title em{color:var(--teal)}
.cp-draw{border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(12px,2vw,22px)}
.cp-draw svg{width:100%;height:auto;display:block}
.cp-draw .band{fill:var(--teal);opacity:.08}
.cp-draw .bandline{stroke:var(--teal);stroke-width:.8;stroke-dasharray:3 3}
.cp-draw .base{stroke:var(--ink);stroke-width:1}
.cp-draw .was{fill:none;stroke:var(--signal);stroke-width:1.4}
.cp-draw .trail{stroke:var(--sand-dark);stroke-width:1;stroke-dasharray:2 3}
.cp-draw .now{fill:var(--teal);opacity:0;transform-box:fill-box;transform-origin:center}
.cp-draw .blk{fill:var(--teal-light);stroke:var(--teal);stroke-width:1;transform:scaleY(0);transform-box:fill-box;transform-origin:bottom}
.cp-draw .arrow{fill:none;stroke:var(--teal);stroke-width:2;stroke-dasharray:120;stroke-dashoffset:120}
.cp-draw .divide{stroke:var(--sand);stroke-width:1}
.cp-draw text{font-family:var(--font-mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;fill:var(--sand-dark)}
.cp-draw text.ph{fill:var(--teal);font-size:11px;letter-spacing:.16em}
.cp.on .now{animation:pop .5s ease-out forwards}
.cp.on .arrow{animation:draw .9s 1.3s ease-out forwards}
.cp.on .blk{animation:grow .8s cubic-bezier(.2,.7,.2,1) forwards}
.cp-steps{display:grid;grid-template-columns:minmax(0,1fr) 40px minmax(0,1fr);margin:18px 0 0}
.cp-step h3{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);font-weight:600;margin:0 0 8px}
.cp-step p{font-size:var(--t-body);line-height:1.6;color:var(--ink);margin:0;max-width:46ch}
.cp-step.two{grid-column:3}
.cp-opts{margin:22px 0 0}
.cp-opts-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--ink-soft);margin:0 0 10px}
.cp-chips{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 6px}
.cp-chips li{display:flex;min-width:0;max-width:100%}
.cp-chips .cp-chip{position:relative;display:inline-flex;align-items:center;box-sizing:border-box;min-height:36px;max-width:100%;padding:4px 12px;border:1px solid var(--teal);border-radius:18px;background:var(--paper,#fff);color:var(--ink);font-size:13px;line-height:1.35;overflow-wrap:anywhere;text-decoration:none;opacity:1}
.cp-chips a.cp-chip{min-height:36px;text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:3px}
.cp-chips a.cp-chip::before{content:'';position:absolute;inset:-4px 0}
.cp-chips a.cp-chip:hover,.cp-chips a.cp-chip:focus-visible{background:#e8f1f0;opacity:1}
.cp-chip sup{color:var(--teal);margin-left:1px;line-height:0}
.cp-opts-note{margin:8px 0 0;font-size:12px;color:var(--ink-soft)}
.cp-line{margin:22px 0 0;padding-top:14px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline}
.cp-line a{color:var(--teal);text-decoration:underline;text-underline-offset:3px;display:inline-flex;align-items:center;min-height:44px}
@media (max-width:760px){
.cp-steps{grid-template-columns:1fr;gap:18px}
.cp-step.two{grid-column:auto}
}
@media (prefers-reduced-motion:reduce){.cp .now{opacity:1;animation:none}.cp .blk{transform:none;animation:none}.cp .arrow{stroke-dashoffset:0;animation:none}}
`

export default function CarePath({ fig = 'The care path', brief = false }: { fig?: string; brief?: boolean } = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className={`cp${on ? ' on' : ''}`} id="care-path" ref={ref}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="cp-fig">{fig}</p>
      <h2 className="cp-title">Biology first. <em>Then what your child needs.</em></h2>

      <div className="cp-draw">
        <svg viewBox="0 0 640 230" role="img" aria-label="Phase 1: four blood markers move from outside the normal range back inside it. An arrow leads to Phase 2: therapies and supports build up, one on another.">
          <text className="ph" x="20" y="18">Phase 1 &middot; Biology first</text>
          <text className="ph" x="370" y="18">Phase 2 &middot; What your child needs</text>
          {/* Phase 1: markers come back into the normal range */}
          <rect className="band" x="20" y="78" width="270" height="56" />
          <line className="bandline" x1="20" x2="290" y1="78" y2="78" />
          <line className="bandline" x1="20" x2="290" y1="134" y2="134" />
          <text x="286" y="128" textAnchor="end">normal range</text>
          {MARKERS.map((m, i) => {
            const x = 50 + i * 66
            const y = 96 + (i % 2) * 18
            return (
              <g key={m.label}>
                <line className="trail" x1={x} x2={x} y1={m.from < 100 ? m.from + 6 : m.from - 6} y2={y} />
                <circle className="was" cx={x} cy={m.from} r="5" />
                <circle className="now" cx={x} cy={y} r="5" style={{ animationDelay: `${0.3 + i * 0.2}s` }} />
                <text x={x} y="204" textAnchor="middle">{m.label}</text>
              </g>
            )
          })}
          {/* the one arrow */}
          <path className="arrow" d="M302 106 H346 M336 96 L346 106 L336 116" />
          {/* Phase 2: supports build on a calmer base */}
          <line className="base" x1="370" x2="620" y1="180" y2="180" />
          {BUILD.map((b, i) => {
            const x = 378 + i * 62
            return (
              <g key={b.label}>
                <rect className="blk" x={x} y={180 - b.h} width="46" height={b.h} style={{ animationDelay: `${2 + i * 0.18}s` }} />
                <text x={x + 23} y="204" textAnchor="middle">{b.label}</text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="cp-steps">
        <div className="cp-step"><h3>{PHASE_1.k}</h3><p>{PHASE_1.p}</p></div>
        <div className="cp-step two"><h3>{PHASE_2.k}</h3><p>{PHASE_2.p}</p></div>
      </div>
      {!brief && <div className="cp-opts">
        <p className="cp-opts-h">Phase 2 options we track and research:</p>
        <ul className="cp-chips">
          {OPTIONS.map((o) => {
            const label = <>{o.t}{o.note && <sup aria-hidden="true">*</sup>}</>
            return (
              <li key={o.t}>
                {o.href ? <a className="cp-chip" href={o.href}>{label}</a> : <span className="cp-chip">{label}</span>}
              </li>
            )
          })}
        </ul>
        <p className="cp-opts-note">* With an experienced practitioner</p>
      </div>}
      <p className="cp-line">{PHASE_LINE} <a href="/learn">Every option, in the Field Guide &rarr;</a></p>
    </div>
  )
}
