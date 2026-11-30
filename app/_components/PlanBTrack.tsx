import { PLAN_B_ORDER, RACHEL_EMAIL, STUCK_LINE, STUCK_CTA } from '@/lib/plan-b-order'

// How families use Plan B, in Rachel's FINAL order (2026-11-29). Drawn as a transit line: one
// station per stop, one line and one button each. The stops live in lib/plan-b-order.ts, the
// one list every page reads.

const CSS = `
.pt{padding:clamp(72px,9vw,120px) 24px;background:var(--paper,#fff);border-top:1px solid var(--ink);border-bottom:1px solid var(--rule)}
.pt-in{max-width:1200px;margin:0 auto}
.pt-fig{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 18px}
.pt-fig span:last-child{color:var(--sand-dark)}
.pt h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 clamp(34px,5vw,56px);color:var(--ink);max-width:820px}
.pt h2 em{color:var(--teal)}
.pt-line{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative}
.pt-line::before{content:'';position:absolute;left:12.5%;right:12.5%;top:17px;height:3px;background:var(--teal);border-radius:2px}
.pt-st{position:relative;text-align:center;padding:0 clamp(8px,1.4vw,18px)}
.pt-dot{position:relative;z-index:1;width:37px;height:37px;margin:0 auto 18px;border-radius:50%;background:var(--paper,#fff);border:3px solid var(--teal);display:grid;place-items:center;font-family:var(--font-mono);font-size:13px;color:var(--teal);font-weight:600}
.pt-st:first-child .pt-dot,.pt-st:last-child .pt-dot{background:var(--teal);color:#fff}
.pt-tag{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 6px}
.pt h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.12;margin:0 0 8px;color:var(--ink)}
.pt-st p.pt-l{font-size:var(--t-small);line-height:1.6;color:var(--ink-soft);margin:0 0 16px}
.pt-btn{display:inline-block;font-size:var(--t-small);font-weight:600;color:var(--teal);text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:4px}
.pt-btn:hover,.pt-btn:focus-visible{text-decoration-color:var(--teal)}
.pt-also{display:block;margin-top:8px;font-size:var(--t-small);color:var(--ink-soft);text-decoration:underline;text-decoration-color:var(--rule);text-underline-offset:4px}
.pt-stuck{margin:clamp(28px,4vw,44px) 0 0;padding-top:20px;border-top:1px solid var(--rule);font-family:var(--font-display);font-size:var(--t-h3);color:var(--ink)}
.pt-stuck a{color:var(--teal);text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:5px}
@media (max-width:900px){
.pt{padding-left:16px;padding-right:16px}
.pt-line{grid-template-columns:1fr}
.pt-line::before{left:17px;right:auto;top:18px;bottom:18px;width:3px;height:auto}
.pt-st{text-align:left;display:grid;grid-template-columns:37px minmax(0,1fr);gap:16px;padding:0 0 28px}
.pt-dot{margin:0}
}
`

export default function PlanBTrack({ fig = 'How families use Plan B', id = 'plan-b-track', base = '' }: { fig?: string; id?: string; base?: string }) {
  const at = (h: string) => (h.startsWith('/') ? base + h : h)
  return (
    <section className="pt" id={id} aria-labelledby={`${id}-title`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pt-in">
        <p className="pt-fig"><span>{fig}</span><span>One stop at a time</span></p>
        <h2 id={`${id}-title`}>Four stops, in order. <em>Get on at the first one.</em></h2>
        <ol className="pt-line">
          {PLAN_B_ORDER.map((s, i) => (
            <li key={s.title} className="pt-st">
              <span className="pt-dot" aria-hidden="true">{i + 1}</span>
              <div>
                <p className="pt-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p className="pt-l">{s.line}</p>
                <a className="pt-btn" href={at(s.href)} rel={s.href.startsWith('http') ? 'noopener' : undefined}>{s.cta} &rarr;</a>
                {s.also && <a className="pt-also" href={at(s.also.href)}>{s.also.cta} &rarr;</a>}
              </div>
            </li>
          ))}
        </ol>
        <p className="pt-stuck">{STUCK_LINE} <a href={RACHEL_EMAIL}>{STUCK_CTA} &rarr;</a></p>
      </div>
    </section>
  )
}
