'use client'

import { useEffect, useState } from 'react'
import { PLAN_B_ORDER } from '@/lib/plan-b-order'

// "Keep it deliberate. It's a lot to take in, so we need to go step by step."
// (Rachel, 2026-11-29.) Every feature is introduced in order, each step earning
// the next: the Tracker → the Synthesis → labs → Minta. Used on
// the homepage (the four steps of lib/plan-b-order.ts; the Case Review is a nav tab, not a step). The rail shows a parent where they are; each step
// ends with a gentle link down to the next.

// Derived from the one shared order, so the rail can never drop a step.
export const INTRO_STEPS: readonly RailStep[] = PLAN_B_ORDER.map((s, i) => ({
  n: i + 1,
  id: `step-${i + 1}`,
  label: s.short,
  long: i === PLAN_B_ORDER.length - 1 ? 'Keep troubleshooting with Minta' : s.title,
}))

const CSS = `
.sr{position:fixed;z-index:40;pointer-events:none;opacity:0;transition:opacity .4s ease}
.sr.on{opacity:1}
.sr a{pointer-events:auto;text-decoration:none}
.sr-desk{left:clamp(10px,1.6vw,26px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:0}
.sr-desk a{display:grid;grid-template-columns:22px auto;align-items:center;gap:10px;padding:9px 0;color:var(--sand-dark);font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;position:relative}
.sr-desk a::before{content:'';position:absolute;left:10.5px;top:-9px;height:18px;width:1px;background:var(--sand)}
.sr-desk a:first-child::before{display:none}
.sr-dot{width:22px;height:22px;border-radius:50%;border:1px solid var(--sand);display:grid;place-items:center;font-size:10px;letter-spacing:0;background:var(--cream,#fff);transition:background .3s,border-color .3s,color .3s}
.sr-desk a span:last-child{opacity:0;transform:translateX(-4px);transition:opacity .3s,transform .3s}
.sr-desk:hover a span:last-child,.sr-desk a.is-now span:last-child{opacity:1;transform:none}
.sr a.is-done .sr-dot{border-color:var(--teal-light);color:var(--teal)}
.sr a.is-now{color:var(--teal)}
.sr a.is-now .sr-dot{background:var(--teal);border-color:var(--teal);color:#fff}
.sr-mob{display:none;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(255,255,255,.97);border:1px solid var(--sand);border-radius:999px;padding:0 14px 0 4px;box-shadow:0 10px 30px -18px rgba(35,31,30,.5);align-items:center;gap:6px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.1em;text-transform:uppercase;color:var(--ink);white-space:nowrap}
.sr-mob .sr-pips{display:flex}
.sr-mob .sr-pips a{width:38px;height:44px;display:grid;place-items:center;color:var(--sand-dark)}
.sr-mob .sr-pips a span{width:24px;height:24px;border-radius:50%;border:1px solid var(--sand);display:grid;place-items:center;font-size:10px;letter-spacing:0;background:#fff}
.sr-mob .sr-pips a.is-done span{border-color:var(--teal-light);color:var(--teal)}
.sr-mob .sr-pips a.is-now span{background:var(--teal);border-color:var(--teal);color:#fff}
.sr-mob .sr-now{min-width:60px;max-width:calc(100vw - 250px);overflow:hidden;text-overflow:ellipsis}
@media (max-width:1479px){.sr-desk{display:none}.sr-mob{display:flex}}
[id^="step-"]{scroll-margin-top:72px}
@media (prefers-reduced-motion:reduce){.sr,.sr-dot,.sr-desk a span:last-child{transition:none}}
.step-label{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px;display:flex;align-items:center;gap:12px;justify-content:inherit}
.step-label b{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--teal);font-weight:500;letter-spacing:0;font-size:12px}
.step-label span.of{color:var(--sand-dark)}
@media (max-width:640px){.step-label span.of{display:none}.step-label{letter-spacing:.14em}}
.step-next{display:inline-flex;align-items:center;gap:10px;margin-top:clamp(36px,5vw,56px);font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--ink-soft);text-decoration:none;border-top:1px solid var(--sand);padding-top:14px}
.step-next em{font-style:normal;color:var(--teal)}
.step-next i{font-style:normal;display:inline-block;animation:stepNudge 2.4s ease-in-out infinite}
.step-next:hover{color:var(--teal)}
@keyframes stepNudge{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}
@media (prefers-reduced-motion:reduce){.step-next i{animation:none}}
`

export function StepStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />
}

export function StepLabel({ n, center = false }: { n: number; center?: boolean }) {
  const s = INTRO_STEPS[n - 1]
  return (
    <p className="step-label" style={center ? { justifyContent: 'center' } : undefined}>
      <b>{n}</b><span>{s.long}</span><span className="of">&middot; Step {n} of {INTRO_STEPS.length}</span>
    </p>
  )
}

export function StepNext({ from }: { from: number }) {
  const s = INTRO_STEPS[from]
  if (!s) return null
  return (
    <a className="step-next" href={`#${s.id}`}>
      Next <em>Step {s.n}: {s.long}</em> <i aria-hidden="true">&darr;</i>
    </a>
  )
}

export type RailStep = { n: number; id: string; label: string; long: string }

export default function StepRail({ steps = INTRO_STEPS }: { steps?: readonly RailStep[] }) {
  const [now, setNow] = useState(0)

  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const mid = window.innerHeight * 0.45
      let cur = 0
      steps.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= mid) cur = i + 1
      })
      const last = document.getElementById(steps[steps.length - 1].id)
      if (last && last.getBoundingClientRect().bottom < mid * 0.6) cur = 0
      setNow(cur)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf) }
  }, [steps])

  const cls = (i: number) => (i + 1 === now ? 'is-now' : i + 1 < now ? 'is-done' : '')
  const cur = steps[now - 1]
  return (
    <>
      <StepStyles />
      <nav className={`sr sr-desk${now ? ' on' : ''}`} aria-label="Steps">
        {steps.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} className={cls(i)} aria-current={i + 1 === now ? 'step' : undefined}>
            <span className="sr-dot">{s.n}</span><span>{s.label}</span>
          </a>
        ))}
      </nav>
      <nav className={`sr sr-mob${now ? ' on' : ''}`} aria-label="Steps">
        <span className="sr-pips">
          {steps.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} className={cls(i)} aria-label={`Step ${s.n}: ${s.long}`} aria-current={i + 1 === now ? 'step' : undefined}><span>{s.n}</span></a>
          ))}
        </span>
        <span className="sr-now" aria-hidden="true">{cur ? cur.label : ''}</span>
      </nav>
    </>
  )
}
