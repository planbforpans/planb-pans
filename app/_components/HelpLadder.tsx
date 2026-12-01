import type { ReactNode } from 'react'
import { CASE_REVIEW_APPLY, CASE_REVIEW_LIMITED, CASE_REVIEW_PRICE, LAB_REVIEW_BOOK } from '@/lib/plan-b-order'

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
  { k: 'Depth', v: { minta: 'Answers your questions as they come.', lab: 'One focused session on the new results: what’s off, what changed, what to do next.', case: 'About 6 hours of Rachel’s work: research before and after, and time together.' } },
  { k: 'Extra research', v: { minta: '', lab: '', case: 'IEP and 504 help, letters to school, environmental exposures near home, medication interactions (for example, SSRIs with antibiotics).' } },
  { k: 'Order of operations', v: { minta: 'Minta suggests next steps.', lab: 'Rachel tells you what the new results change and what to do next.', case: 'Rachel builds your plan in order: what first, what can wait, what to test.' } },
  { k: 'In writing', v: { minta: 'Your Synthesis.', lab: 'Written notes and a fresh, dated Synthesis.', case: 'Findings in writing with test codes, and a fresh, dated Synthesis when new results come in.' } },
  { k: 'Accuracy today', only: 'accuracy', v: { minta: 'AI is getting close. It isn’t there yet.', lab: 'A human read on your new results.', case: 'The most accurate read on your child’s case, for now.' } },
  { k: 'Who it suits', v: { minta: 'Families comfortable driving and troubleshooting.', lab: 'Families who got their labs and want a human read on the results.', case: 'Families who want a human hand, want to turbocharge healing, or want to leave no stone unturned.' } },
  { k: 'Cost', v: { minta: 'Free. You pay only for your own Minta usage.', lab: '$250.', case: `${CASE_REVIEW_PRICE}, by application, with a 14-day refund.` } },
]

// 2026-11-30 (Rachel, "stay on brand"): the stock chat-bubble / test-tube / magnifier icons are replaced by three
// drawings of the page each rung actually hands you, in the same hairline ink as the packet: a conversation written
// down, one lab sheet with a value circled, and a packet whose top page is the Decision Tree. All three rungs now
// share one structure (line, who, an honest note on the read, three points, one button).
function MintaArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <rect x="6" y="4" width="44" height="56" className="hl-paper" />
      <path d="M12 12h24M12 18h30" />
      <path className="hl-soft" d="M16 27v12M20 28h22M20 33h18M20 38h20" />
      <path d="M12 47h26M12 53h16" />
      <path className="hl-soft" d="M58 22h26M58 30h40M58 38h32" strokeDasharray="1 4" />
    </svg>
  )
}

function LabArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <rect x="6" y="4" width="44" height="56" className="hl-paper" />
      <path d="M12 12h30" />
      {[21, 29, 37, 45, 53].map((y) => <path key={y} d={`M12 ${y}h16M34 ${y}h8`} />)}
      <path className="hl-soft" d="M30.5 37.5c1-4.5 9.5-5.4 12.8-2.2 3 3-.4 6.6-6 6.9-5.3.3-8.3-2-6.4-5.7 1-1.7 3.4-2.7 6-2.9" />
      <path className="hl-soft" d="M58 42 C70 40 76 30 86 28 S104 22 114 18" />
      {[[58, 42], [86, 28], [114, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" className="hl-dot" />)}
    </svg>
  )
}

function CaseArt() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true">
      <rect x="18" y="8" width="44" height="54" className="hl-paper" />
      <rect x="12" y="6" width="44" height="54" className="hl-paper" />
      <rect x="6" y="4" width="44" height="54" className="hl-paper" />
      <rect x="19" y="10" width="18" height="6" className="hl-ink" />
      <path className="hl-soft" d="M28 16v5H14v5M28 21h14v5M28 21v5" />
      <path d="M10 30h8M24 30h8M38 30h8" />
      <path d="M10 38h36M10 43h30M10 48h34" />
      <path className="hl-soft" d="M72 18h40M72 26h40M72 34h40M72 42h28" />
      <path d="M72 18v24" />
    </svg>
  )
}

export default function HelpLadder({ here, accuracy = false, note, id = 'how-much-help' }: { here?: 'case-review'; accuracy?: boolean; note?: ReactNode; id?: string }) {
  const caseHref = CASE_REVIEW_APPLY
  const cols: { key: Col; name: string; price: string; line: string; who: string; read: string; proof: string[]; art: ReactNode; link: ReactNode }[] = [
    {
      key: 'minta',
      name: 'Minta',
      price: 'Free',
      line: 'Read your results and troubleshoot anytime.',
      who: 'Start here. Come back anytime.',
      read: 'AI is getting close. It isn’t there yet.',
      proof: ['Your Synthesis, loaded', 'Questions answered as they come', 'Any hour, as often as you like'],
      art: <MintaArt />,
      link: <a className="cta-teal hl-btn" href={`${APP}/try`} rel="noopener">Start with Minta &rarr;</a>,
    },
    {
      key: 'lab',
      name: 'Lab Review',
      price: '$250',
      line: 'Rachel reads your new results with you: what’s off, what changed, what’s next.',
      who: 'For families who got their labs and want a human read.',
      read: 'A human read on your new results.',
      proof: ['One focused session on the new results', 'What changed since the last draw', 'Written notes and a fresh, dated Synthesis'],
      art: <LabArt />,
      link: <a className="cta-teal hl-btn" href={LAB_REVIEW_BOOK} rel="noopener">Book a Lab Review &rarr;</a>,
    },
    {
      key: 'case',
      name: 'Case Review',
      price: CASE_REVIEW_PRICE,
      line: 'Rachel works your whole case, birth to now: what’s going on, why, and a clear path forward.',
      who: 'For families who want a human hand on the whole case.',
      read: 'Rachel’s read is still more accurate than AI, for now.',
      proof: ['Every record, lab and note, birth to now', 'Research before and after (school, environment, medications)', 'Findings in writing with test codes'],
      art: <CaseArt />,
      link: <a className="cta-teal hl-btn" href={caseHref}>Apply for a Case Review &rarr;</a>,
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
              <p className="hl-depth">{String(i + 1).padStart(2, '0')} <span>/ 03</span></p>
              <h3><span>{c.name}</span><b>{c.price}</b></h3>
              <p className="hl-line">{c.line}</p>
              <p className="hl-who">{c.who}</p>
              <p className="hl-acc">{c.read}</p>
              <ul className="hl-proof">{c.proof.map((p) => <li key={p}>{p}</li>)}</ul>
              {c.key === "case" && <p className="hl-limit">{CASE_REVIEW_LIMITED}</p>}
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
.hl-acc{font-family:var(--font-display);font-style:italic;font-size:18px;line-height:1.35;color:var(--teal-deep);margin:0 0 12px;min-height:2.7em}
.hl-proof{list-style:none;margin:0 0 20px;padding:0}
.hl-proof li{position:relative;padding:7px 0 7px 22px;border-top:1px solid var(--sand);font-size:var(--t-small);line-height:1.5;color:var(--ink)}
.hl-proof li:last-child{border-bottom:1px solid var(--sand)}
.hl-limit{font-family:var(--font-display);font-style:italic;font-size:16px;line-height:1.45;color:var(--ink-soft);margin:-6px 0 20px}
.hl-proof li::before{content:'+';position:absolute;left:3px;top:6px;font-family:var(--font-mono);color:var(--teal)}
.hl-who{flex:none!important;margin-bottom:14px!important}
.hl-note{font-family:var(--font-display);font-size:clamp(20px,2.2vw,24px);line-height:1.35;color:var(--ink);margin:-18px 0 clamp(28px,4vw,40px);padding-inline-start:14px;border-inline-start:3px solid var(--teal);max-width:60ch}
.hl-art svg{width:120px;height:64px;display:block;fill:none;stroke:var(--ink);stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round;margin:0 0 16px}
.hl-art .hl-soft{stroke:var(--teal)}
.hl-art .hl-dot{fill:var(--teal);stroke:none}
.hl-art .hl-ink{fill:var(--ink);stroke:none}
.hl-art .hl-paper{fill:#FFFEFB}
.hl-depth{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;color:var(--teal);margin:0 0 8px;padding-top:10px;border-top:1px solid var(--sand)}
.hl-depth span{color:var(--sand-dark)}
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
