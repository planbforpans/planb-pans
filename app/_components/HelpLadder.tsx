import type { ReactNode } from 'react'
import { LAB_REVIEW_BOOK } from '@/lib/plan-b-order'

// "How much help do you want?" (Rachel, 2026-11-30). One calm ladder, three rungs left to right by depth:
// Minta (free), Lab Review ($250), Case Review ($400). The free rung leads and stands on its own; the paid rungs are
// what-it-is, who-it-helps and price. Rachel, 2026-11-30: "The Case Review is BARELY a sell. At least let them know my
// read is currently better than AI." Then: "keep it light." So the Case Review rung carries the accuracy line,
// three proof points and a button the same weight as Minta's. No featured border, no tag, no quote, no urgency.
// The full comparison sits behind "Compare in detail", collapsed. The accuracy row shows only on /case-review
// (`accuracy`). Placed once per page, low on the page: the end of /synthesis and /labs, and on /case-review.

const APP = 'https://app.planbforpans.com'

type Col = 'minta' | 'lab' | 'case'

const ROWS: { k: string; v: Record<Col, string>; only?: 'accuracy' }[] = [
  { k: 'Who reads it', v: { minta: 'Minta (AI), with your Synthesis.', lab: 'Rachel reads your new results with you.', case: 'Rachel, a medical detective, personally: every record, lab and note, birth to now.' } },
  { k: 'Labs', v: { minta: 'You order the tests from your Synthesis and upload them; Minta reads them with you.', lab: 'You order the tests from your Synthesis, upload them, then book a session.', case: 'Rachel reads every result together and spots what the AI can miss.' } },
  { k: 'Depth', v: { minta: 'Answers your questions as they come.', lab: 'One focused session on the new results: what’s off, what changed, what to do next.', case: '90 minutes to 3 hours together, plus research before and after.' } },
  { k: 'Extra research', v: { minta: '', lab: '', case: 'IEP and 504 help, letters to school, environmental exposures near home, medication interactions (for example, SSRIs with antibiotics).' } },
  { k: 'Order of operations', v: { minta: 'Minta suggests next steps.', lab: 'Rachel tells you what the new results change and what to do next.', case: 'Rachel builds your plan in order: what first, what can wait, what to test.' } },
  { k: 'In writing', v: { minta: 'Your Synthesis.', lab: 'Written notes and a fresh, dated Synthesis.', case: 'Findings in writing with test codes, and a fresh, dated Synthesis when new results come in.' } },
  { k: 'Accuracy today', only: 'accuracy', v: { minta: 'AI is getting close. It isn’t there yet.', lab: 'A human read on your new results.', case: 'The most accurate read on your child’s case, for now.' } },
  { k: 'Who it suits', v: { minta: 'Families comfortable driving and troubleshooting.', lab: 'Families who got their labs and want a human read on the results.', case: 'Families who want a human hand, want to turbocharge healing, or want to leave no stone unturned.' } },
  { k: 'Cost', v: { minta: 'Free. You pay only for your own Minta usage.', lab: '$250.', case: '$400, with a 14-day refund.' } },
]

function MintaArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <path d="M14 12h62a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H40l-12 10V46H14a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" />
      <path className="hl-soft" d="M18 24h48M18 33h34" />
      <path d="M92 26h16a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-2v7l-8-7h-6a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z" />
    </svg>
  )
}

function LabArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <rect x="14" y="8" width="14" height="50" rx="7" />
      <rect x="11" y="4" width="20" height="7" rx="1.5" className="hl-fill" />
      <path className="hl-soft" d="M17 30h8" />
      <rect x="36" y="8" width="14" height="50" rx="7" />
      <rect x="33" y="4" width="20" height="7" rx="1.5" />
      <circle cx="84" cy="30" r="17" />
      <path d="M96 42l14 14" />
      <path className="hl-soft" d="M74 32l6 6 12-14" />
    </svg>
  )
}

function CaseArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <rect x="8" y="14" width="30" height="40" />
      <rect x="14" y="9" width="30" height="40" className="hl-paper" />
      <rect x="20" y="4" width="30" height="40" className="hl-paper" />
      <path className="hl-soft" d="M26 14h18M26 21h18M26 28h12" />
      <path d="M60 50h54" />
      {[64, 76, 88, 100, 112].map((x) => <path key={x} className="hl-soft" d="M0 0v6" transform={`translate(${x} 47)`} />)}
      <circle cx="88" cy="30" r="12" />
      <path d="M88 42v8" />
    </svg>
  )
}

export default function HelpLadder({ here, accuracy = false, note, id = 'how-much-help' }: { here?: 'case-review'; accuracy?: boolean; note?: ReactNode; id?: string }) {
  const caseHref = here === 'case-review' ? '#book' : '/case-review#book'
  const cols: { key: Col; name: string; price: string; line: string; who: string; art: ReactNode; link: ReactNode; extra?: ReactNode }[] = [
    {
      key: 'minta',
      name: 'Minta',
      price: 'Free',
      line: 'Read your results and troubleshoot anytime.',
      who: 'Start here. Come back anytime.',
      art: <MintaArt />,
      link: <a className="cta-teal hl-btn" href={`${APP}/try`} rel="noopener">Start with Minta &rarr;</a>,
    },
    {
      key: 'lab',
      name: 'Lab Review',
      price: '$250',
      line: 'Rachel reads your new results with you: what’s off, what changed, what’s next.',
      who: 'For families who got their labs and want a human read.',
      art: <LabArt />,
      link: <a className="hl-link" href={LAB_REVIEW_BOOK} rel="noopener">Book a Lab Review &rarr;</a>,
    },
    {
      key: 'case',
      name: 'Case Review',
      price: '$400',
      line: 'Rachel works your whole case, birth to now: what’s going on, why, and a clear path forward.',
      who: 'For families who want a human hand on the whole case.',
      art: <CaseArt />,
      extra: (
        <>
          <p className="hl-acc">Rachel&rsquo;s read is still more accurate than AI &mdash; for now.</p>
          <ul className="hl-proof">
            <li>Every record, lab and note &mdash; birth to now</li>
            <li>Research before and after (school, environment, medications)</li>
            <li>Findings in writing with test codes</li>
          </ul>
        </>
      ),
      link: <a className="cta-teal hl-btn" href={caseHref}>Book a Case Review &rarr;</a>,
    },
  ]
  const rows = ROWS.filter((r) => !r.only || accuracy)
  const cell = (s: string) => (s ? s : <span className="hl-none"><span aria-hidden="true">&mdash;</span><span className="hl-sr">Not included</span></span>)
  return (
    <section className="hl" id={id} aria-labelledby={`${id}-t`} style={{ scrollMarginTop: 80 }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="hl-in">
        <p className="hl-k">After your Synthesis</p>
        <h2 id={`${id}-t`}>How much help do you want?</h2>
        <p className="hl-dek">The tools are free. Rachel&rsquo;s Lab Review and Case Review are there when you want a human read.</p>
        {note && <p className="hl-note">{note}</p>}

        <ol className="hl-rungs">
          {cols.map((c, i) => (
            <li key={c.key} className={`hl-rung hl-${c.key}`} style={{ ['--d' as string]: `${i * 120}ms` }}>
              <div className="hl-art">{c.art}</div>
              <p className="hl-depth" aria-hidden="true">{[0, 1, 2].map((n) => <i key={n} className={n <= i ? 'on' : ''} />)}</p>
              <h3><span>{c.name}</span><b>{c.price}</b></h3>
              <p className="hl-line">{c.line}</p>
              <p className="hl-who">{c.who}</p>
              {c.extra}
              <div className="hl-go">{c.link}</div>

            </li>
          ))}
        </ol>

        <details className="hl-more">
          <summary>Compare in detail</summary>
          <table className="hl-table">
            <thead>
              <tr>
                <th scope="col"><span className="hl-sr">Compare</span></th>
                {cols.map((c) => <th key={c.key} scope="col">{c.name}<small>{c.price}</small></th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.k}>
                  <th scope="row">{r.k}</th>
                  {cols.map((c) => <td key={c.key}>{cell(r.v[c.key])}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="hl-cards">
            {cols.map((c) => (
              <div key={c.key} className="hl-card">
                <p className="hl-card-h"><span>{c.name}</span><b>{c.price}</b></p>
                <dl>
                  {rows.map((r) => (
                    <div key={r.k}>
                      <dt>{r.k}</dt>
                      <dd>{cell(r.v[c.key])}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="hl-fine">Education, not medical advice. Your child&rsquo;s own doctors decide what is tested and treated.</p>
        </details>
      </div>
    </section>
  )
}

const CSS = `
.hl{padding:clamp(64px,8vw,112px) 24px;background:var(--cream-light);border-top:1px solid var(--sand);border-bottom:1px solid var(--sand);background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:28px 28px;color:var(--ink)}
.hl-in{max-width:1160px;margin:0 auto}
.hl-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 22px;padding-top:14px;border-top:1px solid var(--ink)}
.hl h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.04;letter-spacing:-.02em;margin:0 0 12px}
.hl-dek{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0 0 clamp(28px,4vw,44px);max-width:60ch}
.hl-rungs{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--sand);border:1px solid var(--sand);position:relative;align-items:stretch}
.hl-rung{background:#fff;padding:clamp(20px,2.4vw,30px);display:flex;flex-direction:column;position:relative}
.hl-acc{font-family:var(--font-display);font-size:20px;line-height:1.3;color:var(--teal);margin:0 0 12px}
.hl-proof{list-style:none;margin:0 0 20px;padding:0}
.hl-proof li{position:relative;padding:7px 0 7px 22px;border-top:1px solid var(--sand);font-size:var(--t-small);line-height:1.5;color:var(--ink)}
.hl-proof li:last-child{border-bottom:1px solid var(--sand)}
.hl-proof li::before{content:'+';position:absolute;left:3px;top:6px;font-family:var(--font-mono);color:var(--teal)}
.hl-case .hl-who{flex:none;margin-bottom:14px}
.hl-note{font-family:var(--font-display);font-size:clamp(20px,2.2vw,24px);line-height:1.35;color:var(--ink);margin:-18px 0 clamp(28px,4vw,40px);padding-inline-start:14px;border-inline-start:3px solid var(--teal);max-width:60ch}
.hl-art svg{width:120px;height:64px;display:block;fill:none;stroke:var(--ink);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;margin:0 0 14px}
.hl-art .hl-soft{stroke:var(--teal)}
.hl-art .hl-fill{fill:var(--teal-light);stroke:var(--teal)}
.hl-art .hl-paper{fill:#fff}
.hl-depth{display:flex;gap:4px;margin:0 0 12px}
.hl-depth i{width:22px;height:4px;background:var(--sand);border-radius:2px}
.hl-depth i.on{background:var(--teal)}
.hl-rung h3{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 10px;font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.15}
.hl-rung h3 b{font-family:var(--font-mono);font-weight:500;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);white-space:nowrap}
.hl-line{font-size:var(--t-body);line-height:1.6;color:var(--ink);margin:0 0 8px}
.hl-who{font-size:var(--t-small);line-height:1.55;color:var(--ink-soft);margin:0 0 20px;flex:1}
.hl-go{margin-top:auto}
.hl .hl-btn{text-decoration:none;padding:15px 22px}
.hl-link{display:inline-flex;align-items:center;min-height:44px;font-size:var(--t-small);font-weight:600;color:var(--teal);text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:4px}
.hl-link:hover{text-decoration-color:var(--teal);opacity:1}
@media (prefers-reduced-motion:no-preference){.hl-rung{animation:hlRise .7s ease both;animation-delay:var(--d,0ms)}}
@keyframes hlRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.hl-more{margin:22px 0 0}
.hl-more summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:10px;min-height:44px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.hl-more summary::-webkit-details-marker{display:none}
.hl-more summary::after{content:'▾';color:var(--teal);font-size:14px;transition:transform .25s}
.hl-more[open] summary::after{transform:rotate(180deg)}
.hl-more summary:hover{color:var(--teal)}
.hl-table{width:100%;border-collapse:collapse;margin:14px 0 0;background:#fff;border:1px solid var(--sand);table-layout:fixed}
.hl-table th,.hl-table td{text-align:left;vertical-align:top;padding:14px 16px;border-bottom:1px solid var(--sand);font-size:var(--t-small);line-height:1.55}
.hl-table thead th{font-family:var(--font-display);font-weight:500;font-size:20px;line-height:1.2;border-bottom:1px solid var(--ink)}
.hl-table thead th small{display:block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--teal);margin-top:4px}
.hl-table thead th:first-child{width:18%}
.hl-table tbody th{font-family:var(--font-mono);font-weight:500;font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark)}
.hl-table td{color:var(--ink-soft)}
.hl-table tr:last-child th,.hl-table tr:last-child td{border-bottom:0}
.hl-none{color:var(--sand-dark)}
.hl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.hl-cards{display:none}
.hl-fine{font-size:var(--t-small);color:var(--sand-dark);margin:14px 0 0}
@media (max-width:900px){
.hl{padding-left:16px;padding-right:16px}
.hl-rungs{grid-template-columns:1fr;gap:14px;background:transparent;border:0}
.hl-rung{border:1px solid var(--sand)}
.hl-table{display:none}
.hl-cards{display:grid;gap:14px;margin:14px 0 0}
.hl-card{background:#fff;border:1px solid var(--sand);padding:16px 16px 6px}
.hl-card-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 6px;padding-bottom:10px;border-bottom:1px solid var(--ink);font-family:var(--font-display);font-size:22px;font-weight:500}
.hl-card-h b{font-family:var(--font-mono);font-weight:500;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--teal)}
.hl-card dl{margin:0}
.hl-card dl div{padding:10px 0;border-bottom:1px solid var(--sand)}
.hl-card dl div:last-child{border-bottom:0}
.hl-card dt{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 3px}
.hl-card dd{margin:0;font-size:var(--t-small);line-height:1.55;color:var(--ink-soft)}
}
`
