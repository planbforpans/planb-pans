import type { ReactNode } from 'react'
import { STEP_NAV } from '@/lib/plan-b-order'
import RevealOnView from './RevealOnView'

// One page per step, all in the same template (Rachel, 2026-11-30: "We want parents to fully understand how the
// steps work. Everything else is extra."):
//   Step N of 4 + the step rail -> what it is (one sentence) -> how it works (3-4 numbered sub-steps + a drawing)
//   -> what you get -> what it costs + the one button -> [optional detail] -> how it leads to the next step
//   -> "<- Step N-1 | Step N+1 ->".
// Used by /daily-tracker, /synthesis, /labs and /minta (lib/plan-b-order.ts STEP_PAGES). /case-review is a
// standalone page (its own nav tab), so prev/next go Labs -> Minta.

export type HowStep = { h: string; p: ReactNode }

export default function StepPage({
  n = 0,
  title,
  what,
  heroCta,
  intro,
  afterHero,
  how,
  fig,
  figLabel,
  howNote,
  getTitle,
  get,
  getAside,
  getNote,
  afterGet,
  cost,
  costId,
  cta,
  next,
  className,
  children,
}: {
  // 0 = a standalone page in the same template (the Case Review): no step rail, no "Step N of 4", no number.
  n?: number
  title: ReactNode
  what: ReactNode
  heroCta?: ReactNode
  intro?: ReactNode
  afterHero?: ReactNode
  how: HowStep[]
  fig: ReactNode
  figLabel: string
  howNote?: ReactNode
  getTitle?: ReactNode
  get: ReactNode[]
  getAside?: ReactNode
  getNote?: ReactNode
  afterGet?: ReactNode
  cost: ReactNode
  costId?: string
  cta: { label: string; href: string; ext?: boolean }
  next: ReactNode
  className?: string
  children?: ReactNode
}) {
  const solo = n === 0
  const prev = solo ? undefined : STEP_NAV[n - 2]
  const after = solo ? undefined : STEP_NAV[n]
  const nn = solo ? '' : String(n).padStart(2, '0')
  const id = solo ? 'cr' : String(n)
  return (
    <main className={`stp${className ? ` ${className}` : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: STEP_CSS }} />
      <RevealOnView selector=".stp-reveal" />

      <header className="stp-hero">
        <div className="stp-in">
          {!solo && <nav className="stp-rail" aria-label="The four steps">
            <ol>
              {STEP_NAV.map((s) => (
                <li key={s.href} className={s.n === n ? 'is-now' : s.n < n ? 'is-done' : ''}>
                  <a href={s.href} aria-current={s.n === n ? 'step' : undefined}>
                    <b>{s.n}</b><span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>}
          <div className={`stp-head${solo ? ' solo' : ''}`}>
            {!solo && <p className="stp-num" aria-hidden="true">{nn}</p>}
            {!solo && <p className="stp-of">Step {n} of {STEP_NAV.length}</p>}
            <h1>{title}</h1>
            {heroCta}
            <p className="stp-what">{what}</p>
            {intro && <div className="stp-intro">{intro}</div>}
          </div>
        </div>
      </header>

      {afterHero}

      <section className="stp-sec stp-reveal" aria-labelledby={`stp-how-${id}`}>
        <div className="stp-in stp-grid">
          <div>
            <p className="stp-k" id={`stp-how-${id}`}>How it works</p>
            <ol className="stp-how">
              {how.map((s, i) => (
                <li key={s.h} style={{ ['--d' as string]: `${i * 110}ms` }}>
                  <span className="stp-how-n">{i + 1}</span>
                  <div><h2>{s.h}</h2><p>{s.p}</p></div>
                </li>
              ))}
            </ol>
            {howNote && <p className="stp-note">{howNote}</p>}
          </div>
          <figure className="stp-fig">
            <figcaption className="stp-fig-h"><span>{solo ? 'Fig.' : `Fig. ${nn}`}</span><span>{figLabel}</span></figcaption>
            {fig}
          </figure>
        </div>
      </section>

      <section className="stp-sec alt stp-reveal" aria-labelledby={`stp-get-${id}`}>
        <div className={`stp-in${getAside ? ' stp-grid' : ''}`}>
          <div>
            <p className="stp-k" id={`stp-get-${id}`}>What you get</p>
            {getTitle && <p className="stp-get-t">{getTitle}</p>}
            <ul className="stp-get">
              {get.map((g, i) => <li key={i}>{g}</li>)}
            </ul>
            {getNote && <p className="stp-fine">{getNote}</p>}
          </div>
          {getAside && <div className="stp-aside">{getAside}</div>}
        </div>
      </section>

      {afterGet}

      <section id={costId} className="stp-sec stp-cost stp-reveal" style={costId ? { scrollMarginTop: 80 } : undefined} aria-labelledby={`stp-cost-${id}`}>
        <div className="stp-in">
          <p className="stp-k" id={`stp-cost-${id}`}>What it costs</p>
          <div className="stp-cost-b">{cost}</div>
          <a className="cta-teal" href={cta.href} {...(cta.ext ? { rel: 'noopener' } : {})}>{cta.label}</a>
        </div>
      </section>

      {children}

      <section className="stp-sec alt stp-next">
        <div className="stp-in">
          <p className="stp-k">{after ? `Then, step ${after.n}` : 'And after that'}</p>
          <p className="stp-next-line">{next}</p>
          <nav className="stp-pn" aria-label="Previous and next step">
            {prev ? <a href={prev.href} className="prev"><i aria-hidden="true">&larr;</i> Step {prev.n}: {prev.label}</a> : <span />}
            {after ? <a href={after.href} className="next">Step {after.n}: {after.label} <i aria-hidden="true">&rarr;</i></a> : solo ? <a href={STEP_NAV[STEP_NAV.length - 1].href} className="next">Step {STEP_NAV.length}: {STEP_NAV[STEP_NAV.length - 1].label} <i aria-hidden="true">&rarr;</i></a> : <a href={STEP_NAV[0].href} className="next">Back to step 1: {STEP_NAV[0].label} <i aria-hidden="true">&rarr;</i></a>}
          </nav>
        </div>
      </section>
    </main>
  )
}

const STEP_CSS = `
.stp{background:var(--cream);color:var(--ink);overflow-x:clip}
.stp-in{max-width:1160px;margin:0 auto}
.stp-hero{padding:clamp(28px,4vw,44px) 24px clamp(56px,7vw,96px);background:var(--cream-light);border-bottom:1px solid var(--sand);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:28px 28px}
.stp-rail ol{list-style:none;margin:0 0 clamp(40px,6vw,72px);padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--sand)}
.stp-rail li{position:relative}
.stp-rail li::before{content:'';position:absolute;left:0;right:0;top:-1px;height:2px;background:transparent;transform-origin:left}
.stp-rail li.is-done::before{background:var(--teal-light)}
.stp-rail li.is-now::before{background:var(--teal);animation:stpBar .9s cubic-bezier(.2,.7,.2,1) both}
.stp-rail a{display:flex;align-items:center;min-width:44px;gap:8px;min-height:48px;padding:6px 6px 0 0;text-decoration:none;color:var(--sand-dark);font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase}
.stp-rail a:hover{color:var(--teal);opacity:1}
.stp-rail b{flex:none;display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid var(--sand);font-weight:500;letter-spacing:0;background:#fff}
.stp-rail li.is-done b{border-color:var(--teal-light);color:var(--teal)}
.stp-rail li.is-now a{color:var(--teal)}
.stp-rail li.is-now b{background:var(--teal);border-color:var(--teal);color:#fff}
@keyframes stpBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.stp-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 clamp(20px,3vw,44px);align-items:start}
.stp-num{grid-row:span 3;font-family:var(--font-display);font-weight:300;font-size:clamp(84px,12vw,168px);line-height:.78;letter-spacing:-.04em;color:var(--teal);margin:0;animation:stpRise .8s ease both}
.stp-of{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.22em;text-transform:uppercase;color:var(--teal);margin:0 0 14px;animation:stpRise .8s .08s ease both}
.stp-head.solo{grid-template-columns:1fr}
.stp-head.solo .stp-intro{grid-column:auto}
.stp-head.solo h1{max-width:22ch}
.stp-head h1{font-family:var(--font-display);font-weight:400;font-size:var(--t-display);line-height:1;letter-spacing:-.025em;margin:0;max-width:16ch;animation:stpRise .8s .16s ease both}
.stp-head h1 em{color:var(--teal)}
.stp-what{font-family:var(--font-display);font-size:clamp(20px,2.3vw,27px);line-height:1.4;color:var(--ink-soft);margin:22px 0 0;max-width:40ch;animation:stpRise .8s .26s ease both}
.stp-intro{grid-column:2;margin:22px 0 0;max-width:60ch;animation:stpRise .8s .34s ease both}
.stp-intro ul{list-style:none;margin:0 0 18px;padding:0}
.stp-intro li{font-family:var(--font-display);font-size:clamp(19px,2vw,23px);line-height:1.35;color:var(--ink);padding:10px 0 10px 26px;border-top:1px solid var(--sand);position:relative}
.stp-intro li:last-child{border-bottom:1px solid var(--sand)}
.stp-intro li::before{content:"→";position:absolute;left:2px;top:10px;color:var(--teal);font-family:var(--font-mono);font-size:15px}
.stp-intro p.does{border:0;padding:0;margin:0 0 16px;font-family:var(--font-display);font-size:clamp(20px,2.2vw,25px);line-height:1.4;color:var(--ink)}
.stp-intro p{margin:0;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);border-inline-start:3px solid var(--teal);padding-inline-start:16px}
@keyframes stpRise{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.stp-sec{padding:clamp(64px,8vw,112px) 24px;border-bottom:1px solid var(--sand)}
.stp-sec.alt{background:var(--cream-light)}
.stp-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(36px,6vw,88px);align-items:center}
.stp-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 22px;padding-top:14px;border-top:1px solid var(--ink)}
.stp-how{list-style:none;margin:0;padding:0;counter-reset:s}
.stp-how li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:16px;padding:18px 0;border-bottom:1px solid var(--sand)}
.stp-how li:first-child{padding-top:4px}
.stp-how-n{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;border:1px solid var(--teal);font-family:var(--font-mono);font-size:13px;color:var(--teal)}
.stp-how h2{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.2;margin:4px 0 6px;letter-spacing:-.01em}
.stp-how p{margin:0;font-size:var(--t-body);line-height:1.65;color:var(--ink-soft);max-width:58ch}
.stp-how a,.stp-get a,.stp-fine a,.stp-note a,.stp-next-line a{color:var(--teal);text-decoration:underline;text-underline-offset:3px}
.stp-reveal .stp-how li{opacity:0;transform:translateY(10px);transition:opacity .6s ease,transform .6s ease;transition-delay:var(--d,0ms)}
.stp-reveal.in-view .stp-how li{opacity:1;transform:none}
.stp-note{margin:22px 0 0;padding:16px 18px;border-inline-start:3px solid var(--teal);background:var(--cream-light);font-size:var(--t-body);line-height:1.6;color:var(--ink);max-width:60ch}
.stp-note b{color:var(--teal)}
.stp-fig{margin:0;border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(16px,2.4vw,26px)}
.stp-fig-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 12px;display:flex;justify-content:space-between;gap:10px}
.stp-fig-h span:first-child{color:var(--teal)}
.stp-get-t{font-family:var(--font-display);font-size:var(--t-h2);line-height:1.08;letter-spacing:-.02em;margin:0 0 26px;max-width:22ch}
.stp-get-t em{color:var(--teal)}
.stp-get{list-style:none;margin:0;padding:0;max-width:66ch}
.stp-get li{position:relative;padding:14px 0 14px 28px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft)}
.stp-get li:last-child{border-bottom:1px solid var(--sand)}
.stp-get li::before{content:'+';position:absolute;left:4px;top:13px;font-family:var(--font-mono);color:var(--teal)}
.stp-get li b{color:var(--ink)}
.stp-fine{font-size:var(--t-small);line-height:1.6;color:var(--sand-dark);margin:18px 0 0;max-width:66ch}
.stp-cost .stp-in{max-width:760px}
.stp-cost-b{font-size:var(--t-body);line-height:1.65;color:var(--ink-soft);margin:0 0 28px}
.stp-cost-b p{margin:0 0 12px}
.stp-cost-b .big{font-family:var(--font-display);font-size:clamp(44px,6vw,68px);line-height:1;color:var(--ink);margin:0 0 14px;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}
.stp-cost-b .big small{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark)}
.stp-cost-b .promise{color:var(--teal)}
.stp-next .stp-in{max-width:900px}
.stp-next-line{font-family:var(--font-display);font-size:clamp(24px,3vw,34px);line-height:1.3;margin:0 0 clamp(32px,4vw,48px);max-width:34ch}
.stp-pn{display:flex;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;border-top:1px solid var(--ink);padding-top:6px}
.stp-pn a{display:inline-flex;align-items:center;gap:10px;min-height:48px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--ink);text-decoration:none}
.stp-pn a:hover{color:var(--teal);opacity:1}
.stp-pn a i{font-style:normal;color:var(--teal);transition:transform .25s}
.stp-pn a.prev:hover i{transform:translateX(-4px)}
.stp-pn a.next:hover i{transform:translateX(4px)}
.stp-pn a.next{margin-left:auto}
.stp-detail{padding:clamp(56px,7vw,96px) 24px;border-bottom:1px solid var(--sand)}
@media (max-width:900px){
.stp-hero,.stp-sec,.stp-detail{padding-left:16px;padding-right:16px}
.stp-grid{grid-template-columns:1fr}
.stp-head{grid-template-columns:1fr}
.stp-intro{grid-column:auto}
.stp-num{grid-row:auto;font-size:76px;margin:0 0 10px}
.stp-rail a span{display:none}
.stp-rail li.is-now a span{display:inline}
.stp-rail li.is-now{grid-column:span 1}
.stp-rail ol{grid-template-columns:repeat(4,auto);justify-content:space-between}
}
.stp-reveal.in-view .draw{animation:draw 2.2s cubic-bezier(.4,0,.2,1) forwards}
.stp-reveal.in-view .draw.link{animation-delay:1s}
.stp-reveal.in-view .pt,.stp-reveal.in-view .dot,.stp-reveal.in-view .hit{animation:pop .5s ease-out forwards}
.stp-reveal.in-view .liquid,.stp-reveal.in-view .ph-spark span,.stp-reveal.in-view .col{animation:grow 1s cubic-bezier(.2,.7,.2,1) forwards}
.stp-reveal.in-view .ph-track i{animation:slide 1s cubic-bezier(.2,.7,.2,1) forwards}
.stp-reveal.in-view .tick{animation:fadein .4s ease-out forwards}
.stp-fig .phone{width:min(260px,70vw)}
.cr-fig .yr{fill:none;stroke:var(--ink);stroke-width:1.2}
.cr-fig .tick{stroke:var(--sand-dark);stroke-width:1}
.cr-fig .doc{fill:var(--paper,#fff);stroke:var(--sand-dark);stroke-width:1}
.cr-fig .lens{fill:rgba(156,199,195,.18);stroke:var(--teal);stroke-width:1.6}
.cr-fig text{font-family:var(--font-mono);font-size:9px;letter-spacing:.12em;text-transform:uppercase;fill:var(--sand-dark)}
.stp .mask{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
.stp .stp-how .mask a{display:inline-flex;align-items:center;min-height:44px;padding:6px 14px;border:1px solid var(--teal-light);border-radius:999px;background:#fff;color:var(--teal);font-size:var(--t-small);text-decoration:none;line-height:1.3}
.stp .stp-how .mask a:hover{border-color:var(--teal);opacity:1}
@media (prefers-reduced-motion:reduce){.stp-num,.stp-of,.stp-head h1,.stp-what,.stp-rail li.is-now::before{animation:none}.stp-reveal .stp-how li{opacity:1;transform:none;transition:none}}
`
