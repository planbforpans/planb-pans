import type { ReactNode } from 'react'
import StepRail from './StepRail'

// A page told one step at a time (Rachel, 2026-11-29: "Keep it deliberate…
// step by step", "explain the method to our madness, methodically"). One idea
// per section, a simple step graphic, a gentle Next at the end of each.
// Used by /why-track, /method and the homepage's four steps (NumberedSteps).

export type NumberedStep = { label: string; title: ReactNode; body: ReactNode }

const CSS = `
.np-hero{padding:clamp(64px,10vw,128px) 24px clamp(56px,8vw,96px);background:var(--cream,#fff);border-bottom:1px solid var(--ink)}
.np-hero-in{max-width:1100px;margin:0 auto}
.np-kick{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 22px}
.np-hero h1{font-family:var(--font-display);font-weight:300;font-size:var(--t-display,clamp(48px,9vw,112px));line-height:.92;letter-spacing:-.035em;margin:0 0 26px;color:var(--ink);max-width:960px}
.np-hero h1 em{color:var(--teal)}
.np-lede{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);max-width:720px;margin:0 0 30px}
.np-toc{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px 10px}
.np-toc a{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.1em;text-transform:uppercase;color:var(--ink);border:1px solid var(--sand);padding:7px 11px;border-radius:2px;text-decoration:none}
.np-toc a b{color:var(--teal);font-weight:600}
.np-toc a:hover{border-color:var(--teal);color:var(--teal)}
.np-s{padding:clamp(80px,10vw,140px) 24px;border-bottom:1px solid var(--rule)}
.np-s:nth-of-type(even){background:var(--cream-light)}
.np-s-in{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:220px minmax(0,1fr);gap:clamp(24px,5vw,72px)}
.np-num{font-family:var(--font-display);font-weight:300;font-size:clamp(72px,10vw,132px);line-height:.8;color:var(--teal);margin:0 0 18px;letter-spacing:-.04em}
.np-pips{display:block;overflow:visible}
.np-pips line{stroke:var(--sand);stroke-width:1.4}
.np-pips circle{fill:var(--cream,#fff);stroke:var(--sand);stroke-width:1.4}
.np-pips circle.d{fill:var(--teal-light);stroke:var(--teal-light)}
.np-pips circle.n{fill:var(--teal);stroke:var(--teal)}
.np-pips line.d{stroke:var(--teal-light)}
.np-lab{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:14px 0 0}
.np-body{max-width:680px}
.np-body h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.04;letter-spacing:-.02em;margin:0 0 24px;color:var(--ink)}
.np-body h2 em{color:var(--teal)}
.np-body p{font-size:var(--t-body);line-height:1.72;color:var(--ink-soft);margin:0 0 16px}
.np-body p b,.np-body li b{color:var(--ink)}
.np-body ul,.np-body ol{list-style:none;margin:8px 0 18px;padding:0}
.np-body li{position:relative;padding:14px 0 14px 28px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.65;color:var(--ink-soft)}
.np-body li:last-child{border-bottom:1px solid var(--sand)}
.np-body li::before{content:'+';position:absolute;left:4px;top:13px;font-family:var(--font-mono);color:var(--teal)}
.np-body a:not(.cta-teal):not(.step-next){color:var(--teal);text-decoration:underline;text-underline-offset:4px}
.np-box{border:1px solid var(--teal-light);background:var(--cream,#fff);padding:clamp(18px,2.6vw,28px);margin:22px 0 10px}
.np-box p.np-box-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin:0 0 10px}
.np-body ol.np-ladder{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin:6px 0 18px;border-top:1px solid var(--ink)}
.np-body ol.np-ladder li{padding:10px 6px 0 0;border:0;display:flex;flex-direction:column;gap:2px;font-size:var(--t-small);line-height:1.3}
.np-body ol.np-ladder li::before{content:none}
.np-body ol.np-ladder li span{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;color:var(--sand-dark)}
.np-body ol.np-ladder li b{font-family:var(--font-display);font-weight:500;font-size:clamp(14px,1.6vw,18px);color:var(--teal)}
.np-quote{font-family:var(--font-display);font-style:italic;font-size:var(--t-h3);line-height:1.4;color:var(--ink);border-left:2px solid var(--teal);padding-left:20px;margin:6px 0 26px}
.np-quote span{display:block;font-style:normal;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin-top:12px}
.np-close{padding:clamp(72px,9vw,120px) 24px;text-align:center;background:var(--cream,#fff)}
.np-close-in{max-width:720px;margin:0 auto}
@media (max-width:600px){.np-body ol.np-ladder{grid-template-columns:1fr}.np-body ol.np-ladder li{flex-direction:row;align-items:baseline;gap:12px;padding:8px 0;border-bottom:1px solid var(--sand)}.np-body ol.np-ladder li span{min-width:34px}}
@media (max-width:820px){.np-s-in{grid-template-columns:1fr;gap:18px}.np-num{font-size:72px;margin:0 0 12px}.np-s,.np-hero,.np-close{padding-left:16px;padding-right:16px}}
`

function Pips({ n, total }: { n: number; total: number }) {
  const gap = 22
  const w = (total - 1) * gap + 12
  return (
    <svg className="np-pips" width={w} height="12" viewBox={`0 0 ${w} 12`} aria-hidden="true">
      {Array.from({ length: total - 1 }, (_, i) => <line key={i} className={i + 1 < n ? 'd' : ''} x1={6 + i * gap} x2={6 + (i + 1) * gap} y1="6" y2="6" />)}
      {Array.from({ length: total }, (_, i) => <circle key={i} className={i + 1 === n ? 'n' : i + 1 < n ? 'd' : ''} cx={6 + i * gap} cy="6" r={i + 1 === n ? 5.5 : 4} />)}
    </svg>
  )
}

export function NumberedSteps({ steps }: { steps: NumberedStep[] }) {
  const rail = steps.map((s, i) => ({ n: i + 1, id: `step-${i + 1}`, label: s.label, long: s.label }))
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <StepRail steps={rail} />
      {steps.map((s, i) => {
        const nxt = rail[i + 1]
        return (
          <section key={i} className="np-s" id={`step-${i + 1}`}>
            <div className="np-s-in">
              <div>
                <p className="np-num">{String(i + 1).padStart(2, '0')}</p>
                <Pips n={i + 1} total={steps.length} />
                <p className="np-lab">Step {i + 1} of {steps.length} &middot; {s.label}</p>
              </div>
              <div className="np-body">
                <h2>{s.title}</h2>
                {s.body}
                {nxt && (
                  <a className="step-next" href={`#${nxt.id}`}>
                    Next <em>Step {nxt.n}: {nxt.label}</em> <i aria-hidden="true">&darr;</i>
                  </a>
                )}
              </div>
            </div>
          </section>
        )
      })}
    </>
  )
}

export default function NumberedPage({
  kicker,
  title,
  lede,
  steps,
  after,
  tail,
  close,
}: {
  kicker: string
  title: ReactNode
  lede: ReactNode
  steps: NumberedStep[]
  after?: ReactNode
  tail?: ReactNode
  close?: ReactNode
}) {
  return (
    <main style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
      <section className="np-hero">
        <div className="np-hero-in">
          <p className="np-kick">{kicker}</p>
          <h1>{title}</h1>
          <p className="np-lede">{lede}</p>
          <ol className="np-toc">
            {steps.map((s, i) => <li key={i}><a href={`#step-${i + 1}`}><b>{i + 1}</b>{s.label}</a></li>)}
          </ol>
        </div>
      </section>
      {after}
      <NumberedSteps steps={steps} />
      {tail}
      {close && <section className="np-close"><div className="np-close-in">{close}</div></section>}
    </main>
  )
}
