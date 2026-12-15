import { PACKET_CSS, SHEETS } from '../case-review/Packet'
import { DOCS } from '../case-review/packet-data'
import { CASE_REVIEW_APPLY, CASE_REVIEW_HONEST, CASE_REVIEW_LIMITED, CASE_REVIEW_PRICE, SYNTHESIS_PRICE } from '@/lib/plan-b-order'

// Rachel, 2026-12-01: "Not as a hard sell, but as a deeper look." Title + framing below are hers; one text link, no buttons.
// "Your Synthesis" ($20) next to "+ Case Review with Rachel" ($600) (Rachel, 2026-12-01: "We should show parents what
// they get with a Case Review that goes with the Synthesis."; prices 2026-12-14). On /synthesis after the showcase, and near the
// top of /case-review. Light on purpose (CORE: no hard sell, no urgency): what each one is, three real sample pages
// (Wren, invented), the honest AI line, the limited line and the refund line. A text link, never a big button.
// Plan B has no in-house ordering clinicians, so "who to see" is Rachel's own recommendations, never an in-house team.
// On /case-review the hero right above already carries the honest AI line and the limited line, so they are not repeated.

const FREE: Array<[string, string]> = [
  ['Birth-to-now timeline', 'Every illness, flare, treatment and lab on one line.'],
  ['A leading hypothesis', 'What we think is driving it, in plain words, and what would change our mind.'],
  ['Every test still missing', 'With CPT and ICD-10 codes, why each one matters, and what it will show.'],
  ['What to watch tonight', 'The few things to log in the tracker so the next read is sharper.'],
  ['Reviewed by Rachel', 'She reads every Synthesis before you see it.'],
]

const ADDS: Array<[string, string]> = [
  ['Rachel reads every record herself', 'About 6 hours of her work: research before and after, and time together. Every lab, note and discharge summary, birth to now.'],
  ['The Action Items packet', 'One thing at a time, in her fixed order: this week, the one-stick draw, draw day, safety, the house, food, when results land.'],
  ['A Decision Tree from behavior', 'Starts from what you see at home. Each branch names the one test that tells the causes apart, and what to do if yes or no.'],
  ['Letters to your doctors', 'Gentle, curious, written as a team, with the coded list inside. Ready to paste into the portal.'],
  ['Records-request letters', 'One for each office, so the missing pages come to you.'],
  ['Who to see, and why', 'The specific practitioners Rachel recommends for your child’s open questions, and why each one fits.'],
  ['The whole map, beyond antibiotics', 'Phage, classical homeopathy, biomagnetism, targeted supplements: what is worth it for your child, what waits, and in what order.'],
  ['One follow-up', 'After the call, Rachel chases the open questions and follows up in writing.'],
]

const THUMBS = ['actions', 'tree', 'letter'] as const

export default function SynthesisPlusCaseReview({ here }: { here: 'synthesis' | 'case-review' }) {
  const onCR = here === 'case-review'
  return (
    <section className="spc" aria-labelledby="spc-t">
      <style dangerouslySetInnerHTML={{ __html: PACKET_CSS + CSS }} />
      <div className="spc-in">
        <p className="spc-k">{onCR ? "How it goes with your Synthesis" : "After your Synthesis"}</p>
        <h2 id="spc-t">Want a <em>deeper look?</em></h2>
        <p className="spc-dek">Your Synthesis is the written whole picture. A Case Review is Rachel working the whole case with you, every record, birth to now.</p>

        <div className="spc-cols">
          <div className="spc-col">
            <p className="spc-h"><span>Your Synthesis</span><b>{SYNTHESIS_PRICE}</b></p>
            <ul>
              {FREE.map(([h, p]) => <li key={h}><b>{h}</b>{p}</li>)}
            </ul>
          </div>
          <div className="spc-col on">
            <p className="spc-h"><span>+ Case Review with Rachel</span><b>{CASE_REVIEW_PRICE}</b></p>
            <p className="spc-sub">Everything in your Synthesis, plus:</p>
            <ul>
              {ADDS.map(([h, p]) => <li key={h}><b>{h}</b>{p}</li>)}
            </ul>
          </div>
        </div>

        <div className="spc-pages">
          <p className="spc-pk">From the sample packet &middot; fictional child</p>
          <div className="spc-thumbs">
            {THUMBS.map((id) => {
              const d = DOCS.find((x) => x.id === id)!
              const S = SHEETS[id]
              return (
                <a key={id} href={`/case-review/sample#${id}`} className="spc-thumb">
                  <div className="cr-thumb-paper" aria-hidden="true"><div className="cr-thumb-inner"><S /></div></div>
                  <p>{d.title}<span>{d.pages}</span></p>
                </a>
              )
            })}
          </div>
        </div>

        <div className="spc-foot">
          {!onCR && <p>{CASE_REVIEW_HONEST}</p>}
          {!onCR && <p>{CASE_REVIEW_LIMITED}</p>}
          <p>&ldquo;If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you.&rdquo; &mdash; Rachel</p>
          <p className="spc-links">
            {onCR ? <a href="/case-review/sample">See the whole sample packet &rarr;</a> : <a href="/case-review">About the Case Review &rarr;</a>}
            {' '}<a href={CASE_REVIEW_APPLY}>Apply for a Case Review &rarr;</a>
          </p>
        </div>
      </div>
    </section>
  )
}

const CSS = `
.spc{padding:clamp(64px,8vw,104px) 24px;background:#fff;border-top:1px solid var(--sand);border-bottom:1px solid var(--sand);color:var(--ink)}
.spc-in{max-width:1160px;margin:0 auto}
.spc-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px;padding-top:14px;border-top:1px solid var(--ink)}
.spc h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.05;letter-spacing:-.02em;margin:0 0 12px;max-width:22ch}
.spc h2 em{color:var(--teal)}
.spc-dek{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0 0 clamp(28px,4vw,44px);max-width:62ch}
.spc-cols{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.4fr);gap:clamp(20px,3vw,40px);align-items:start}
.spc-col{border-top:1px solid var(--ink);padding-top:14px}
.spc-col.on{border-top:2px solid var(--teal)}
.spc-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 6px;font-family:var(--font-display);font-size:clamp(22px,2.4vw,28px);line-height:1.15}
.spc-h b{font-family:var(--font-mono);font-weight:500;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);white-space:nowrap}
.spc-col:not(.on) .spc-h b{color:var(--sand-dark)}
.spc-sub{margin:0 0 4px;font-family:var(--font-display);font-style:italic;font-size:17px;color:var(--teal-deep)}
.spc-col ul{list-style:none;margin:0;padding:0}
.spc-col li{position:relative;padding:12px 0 12px 22px;border-bottom:1px solid var(--sand);font-size:var(--t-small);line-height:1.55;color:var(--ink-soft)}
.spc-col li::before{content:'';position:absolute;left:2px;top:19px;width:8px;height:8px;border:1px solid var(--sand-dark)}
.spc-col.on li::before{content:'+';border:0;width:auto;height:auto;top:11px;left:3px;font-family:var(--font-mono);font-size:14px;color:var(--teal)}
.spc-col li b{display:block;font-weight:600;color:var(--ink);font-size:var(--t-body);margin-bottom:1px}
.spc-col.on ul{columns:2 260px;column-gap:28px}
.spc-col.on li{break-inside:avoid}
.spc-pages{margin:clamp(36px,5vw,56px) 0 0}
.spc-pk{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);margin:0 0 16px}
.spc-thumbs{display:grid;grid-template-columns:repeat(3,minmax(0,200px));gap:24px}
.spc-thumb{text-decoration:none;color:var(--ink);display:block}
.spc-thumb .cr-thumb-paper{box-shadow:5px 5px 0 var(--cream-soft)}
.spc .cr-sheet,.spc .cr-thumb-paper{background:#fff}
.spc .cr-thumb-paper::after{background:linear-gradient(to bottom,rgba(255,255,255,0),#fff 85%)}
.spc-thumb p{margin:12px 0 0;font-family:var(--font-display);font-size:18px;line-height:1.2;display:flex;flex-direction:column;gap:3px}
.spc-thumb p span{font-family:var(--font-mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark)}
.spc-thumb:hover p{color:var(--teal)}
.spc-thumb:hover .cr-thumb-paper{border-color:var(--teal)}
.spc-foot{margin:clamp(36px,5vw,52px) 0 0;padding-top:18px;border-top:1px solid var(--sand);max-width:68ch;display:grid;gap:10px}
.spc-foot p{margin:0;font-family:var(--font-display);font-style:italic;font-size:clamp(17px,1.8vw,19px);line-height:1.45;color:var(--ink-soft)}
.spc-foot p:first-child{font-style:normal;color:var(--ink)}
.spc-foot .spc-links{font-style:normal;display:flex;flex-wrap:wrap;gap:8px 26px;margin-top:6px}
.spc-links a{display:inline-flex;align-items:center;min-height:44px;font-family:var(--font-body);font-size:var(--t-small);font-weight:600;color:var(--teal);text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:4px}
.spc-links a:hover{text-decoration-color:var(--teal)}
@media (max-width:900px){
.spc{padding-left:16px;padding-right:16px}
.spc-cols{grid-template-columns:minmax(0,1fr)}
.spc-thumbs{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.spc-thumb p{font-size:15px}
}
`
