import type { Metadata } from 'next'
import { PACKET_CSS, SHEETS } from '../Packet'
import { EXTRA_SHEETS, RESEARCH_CSS } from '../Research'
import { DOCS, EXTRA_DOCS } from '../packet-data'

// The sample Case Review packet, page by page. Wren is invented (same child as
// /sample-synthesis). Prices and booking stay on /case-review.

export const metadata: Metadata = {
  title: 'Sample Case Review Packet | Plan B for PANS',
  description:
    'What a family walks away with from a Case Review, shown with an invented child: action items, a decision tree from behavior, tests to order with codes and what to say, a doctor letter, the birth-to-now timeline, what’s missing and why, the whole map, who to see, a records request and follow-up.',
  alternates: { canonical: '/case-review/sample' },
}

const CSS = `
.crs { background: var(--cream-light); color: var(--ink); overflow-x: clip; }
.crs-in { max-width: 860px; margin: 0 auto; padding: 0 16px; }
.crs-hero { padding: clamp(40px, 7vw, 84px) 0 28px; }
.crs-k { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--teal); margin: 0 0 14px; }
.crs-h1 { font-family: var(--font-display); font-weight: 500; font-size: clamp(34px, 5.6vw, 60px); line-height: 1.06; margin: 0 0 18px; }
.crs-lede { font-size: var(--t-body); line-height: 1.6; color: var(--ink-soft); max-width: 640px; margin: 0 0 18px; }
.crs-flag { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .14em; text-transform: uppercase; color: var(--signal); margin: 0 0 26px; }
.crs-toc { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--ink); columns: 2 280px; column-gap: 32px; }
.crs-toc li { break-inside: avoid; }
.crs-toc a { display: grid; grid-template-columns: 30px 1fr auto; gap: 8px; align-items: baseline; padding: 10px 0; min-height: 44px; box-sizing: border-box; border-bottom: 1px solid var(--sand); font-family: var(--font-display); font-size: 18px; line-height: 1.25; color: var(--ink); text-decoration: none; }
.crs-toc a span { font-family: var(--font-mono); font-size: 11px; color: var(--sand-dark); }
.crs-toc a em { font-style: normal; font-family: var(--font-mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--sand-dark); }
.crs-toc a:hover { color: var(--teal); }
.crs-doc { padding: 26px 0; scroll-margin-top: 80px; }
.crs-doc .cr-sheet { box-shadow: 8px 8px 0 var(--cream-soft); }
.crs-cap { font-size: 14px; line-height: 1.55; color: var(--ink-soft); margin: 14px 0 0; max-width: 640px; }
.crs-end { padding: 40px 0 96px; }
.crs-end-box { background: #fff; border: 1px solid var(--sand); padding: 26px 24px; }
.crs-end-box p { margin: 0 0 14px; font-size: var(--t-body); line-height: 1.6; }
.crs-end-box a.btn { display: inline-block; padding: 14px 26px; background: var(--teal); color: #fff; text-decoration: none; font-weight: 600; }
`

export default function Page() {
  return (
    <main className="crs">
      <style>{PACKET_CSS + RESEARCH_CSS + CSS}</style>
      <div className="crs-in">
        <header className="crs-hero">
          <p className="crs-k"><a href="/case-review" style={{ color: 'inherit' }}>The Case Review</a> · sample packet</p>
          <h1 className="crs-h1">What a family walks away with.</h1>
          <p className="crs-lede">
            Every Case Review ends with a packet like this one, written for one child. It holds the findings, and it equips you to act on
            them yourself: what to order, why, the codes, what to say, and who to see.
          </p>
          <p className="crs-flag">Sample · fictional child. Wren, 9, is invented. No real family’s record is used.</p>
          <ul className="crs-toc">
            {[...DOCS, ...EXTRA_DOCS].map((d, i) => <li key={d.id}><a href={`#${d.id}`}><span>{String(i + 1).padStart(2, '0')}</span>{d.title}<em>{d.pages}</em></a></li>)}
          </ul>
        </header>
        {DOCS.map((d) => {
          const S = SHEETS[d.id]
          return (
            <section key={d.id} id={d.id} className="crs-doc">
              <S />
              <p className="crs-cap">{d.what}{!['ongoing', '1 page'].includes(d.pages) ? ` In a real packet this runs about ${d.pages}; shown here is the first part.` : ''}</p>
            </section>
          )
        })}
        <header className="crs-hero" style={{ paddingBottom: 0 }}>
          <p className="crs-k">The extra research</p>
          <h2 className="crs-h1" style={{ fontSize: 'clamp(28px, 4.4vw, 44px)' }}>When the case calls for it.</h2>
          <p className="crs-lede">Research before and after the call, and the pieces a child sometimes needs: medications checked against each other, the environment around the home, the school.</p>
        </header>
        {EXTRA_DOCS.map((d) => {
          const S = EXTRA_SHEETS[d.id]
          return (
            <section key={d.id} id={d.id} className="crs-doc">
              <S />
              <p className="crs-cap">{d.what}</p>
            </section>
          )
        })}
        <section className="crs-end">
          <div className="crs-end-box">
            <p>
              This is educational, not medical advice. Rachel is not a doctor; everything here goes to your child’s own clinicians,
              who decide what is tested and treated.
            </p>
            <a className="btn" href="/case-review">About the Case Review &rarr;</a>
          </div>
        </section>
      </div>
    </main>
  )
}
