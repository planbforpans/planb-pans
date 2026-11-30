// "What we think is going on" (Rachel, 2026-11-29): ADHD, tics, ARFID and OCD are often a sign of an immune
// flare underneath (infection, inflammation, mold or other toxins, a nutrient gap) that hasn't turned into PANS
// yet. Public copy says "we think", never a promise about any child. Never stop a medication on your own.
import type { Condition } from './conditions'

const APP = 'https://app.planbforpans.com'

const CSS = `
.rc { padding: clamp(48px, 7vw, 88px) 24px; background: var(--cream-light); border-bottom: 1px solid var(--rule); }
.rc-in { max-width: 1100px; margin: 0 auto; }
.rc-eyebrow { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--teal); margin: 0 0 14px; }
.rc-lede { font-family: var(--font-display); font-size: var(--t-h2); line-height: 1.15; color: var(--ink); margin: 0 0 14px; max-width: 900px; border-inline-start: 4px solid var(--teal); padding-inline-start: clamp(14px, 2.4vw, 24px); }
.rc-lede em { color: var(--teal); }
.rc-sub { font-size: var(--t-body); line-height: 1.7; color: var(--ink-soft); margin: 0 0 clamp(24px, 3.5vw, 36px); max-width: 780px; }
.rc-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: clamp(18px, 3vw, 32px); }
.rc-card { border: 1px solid var(--sand); background: var(--cream); padding: clamp(18px, 3vw, 26px); }
.rc-card.flag { border-color: var(--ink); }
.rc-card h3 { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .16em; text-transform: uppercase; color: var(--teal); font-weight: 500; margin: 0 0 12px; }
.rc-card.flag h3 { color: var(--ink); }
.rc-card ul { margin: 0; padding-inline-start: 18px; }
.rc-card li { font-size: var(--t-body); line-height: 1.55; color: var(--ink-soft); margin: 0 0 10px; }
.rc-card li b { color: var(--ink); }
.rc-card p { font-size: var(--t-small); line-height: 1.6; color: var(--ink-soft); margin: 12px 0 0; }
.rc-cite { font-size: var(--t-small); line-height: 1.6; color: var(--ink-soft); margin: 18px 0 0; max-width: 780px; }
.rc-cite a { color: var(--teal); }
.rc-track { margin-top: clamp(28px, 4vw, 44px); border-top: 1px solid var(--ink); padding-top: 18px; }
.rc-track ol { list-style: none; counter-reset: rc; margin: 0 0 20px; padding: 0; display: grid; gap: 10px; max-width: 820px; }
.rc-track li { counter-increment: rc; display: grid; grid-template-columns: 34px minmax(0, 1fr); font-size: var(--t-body); line-height: 1.55; color: var(--ink-soft); }
.rc-track li::before { content: counter(rc, decimal-leading-zero); font-family: var(--font-mono); font-size: var(--t-label); color: var(--teal); padding-top: 4px; }
.rc-track li b { color: var(--ink); }
.rc-links { display: flex; gap: 22px; flex-wrap: wrap; align-items: center; }
.rc-fine { font-size: 12.5px; color: var(--sand-dark); font-style: italic; margin: 18px 0 0; }
.rc-close { padding: clamp(64px, 9vw, 112px) 24px; background: var(--ink); color: var(--cream); text-align: center; }
.rc-close blockquote { font-family: var(--font-display); font-size: var(--t-h2); line-height: 1.2; max-width: 860px; margin: 0 auto 18px; font-weight: 300; }
.rc-close blockquote em { color: var(--teal-light); }
.rc-close figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--teal-light); }
@media (max-width: 760px) { .rc-grid { grid-template-columns: minmax(0, 1fr); } }
`

export function RootCause({ c }: { c: Condition }) {
  const r = c.root
  if (!r) return null
  const from = `?from=${c.k}`
  return (
    <section className="rc" id="what-we-think" aria-label="What we think is going on">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="rc-in">
        <p className="rc-eyebrow">What we think is going on</p>
        <h2 className="rc-lede">We think many cases of {r.label} are a sign of something underneath &mdash; an infection, inflammation, mold, or a nutrient gap &mdash; <em>that hasn&rsquo;t turned into PANS yet.</em></h2>
        <p className="rc-sub">That&rsquo;s why we look for the root cause in every child, whatever the label. We think of it as an immune system flare, set off by an infection, inflammation, mold or other toxins, or a nutrient gap. Many families find that when they find what&rsquo;s underneath, things start to move.</p>
        <div className="rc-grid">
          <div className="rc-card">
            <h3>What the search covers</h3>
            <ul>
              <li><b>Strep and Mycoplasma.</b> Swabs and blood titers (ASO, anti-DNase B, Mycoplasma), for your child and the rest of the family, since someone at home can carry strep without symptoms.</li>
              <li><b>Immune markers.</b> Immunoglobulins and IgG subclasses, to see whether the immune system is clearing what it meets.</li>
              <li><b>The gut and the home.</b> Constipation, even in a child who goes every day, the gut&rsquo;s balance, and mold at home or school.</li>
              <li><b>Nutrients and sleep.</b> Iron stores (ferritin), zinc and B vitamins, and whether sleep is restful.</li>
            </ul>
          </div>
          <div className="rc-card flag">
            <h3>Look harder if</h3>
            <ul>
              <li>It <b>started suddenly or got much worse</b> fast. It doesn&rsquo;t have to be sudden: a slow creep counts too.</li>
              <li>It <b>flares with illness</b>: colds, strep, flu or a stomach bug.</li>
              <li>There are <b>urinary changes</b>: new bedwetting, urgency, or going much more often.</li>
            </ul>
            <p>Keep the care that is helping. Never stop a medication on your own; talk to your child&rsquo;s doctor first.</p>
          </div>
        </div>
        {r.cite && <p className="rc-cite">{r.cite[0]} <a href={r.cite[2]} target="_blank" rel="noopener">{r.cite[1]}</a></p>}

        <div className="rc-track">
          <p className="rc-eyebrow">Why tracking gets us out</p>
          <ol>
            <li><span><b>Behaviors are symptoms.</b> {r.behaviors}: each one is a clue, not a character trait.</span></li>
            <li><span><b>Tracked nightly,</b> in thirty seconds, they show what sets off a flare and what calms it.</span></li>
            <li><span><b>Everyone&rsquo;s information, anonymized</b> (names removed, only group counts, small groups never shown), shows patterns no single doctor can see.</span></li>
            <li><span><b>Together, we pull each other out.</b></span></li>
          </ol>
          <div className="rc-links">
            <a href={`${APP}/signup${from}&next=/tracker`} rel="noopener" className="cta-teal">Start the free tracker</a>
            <a href={`${APP}/signup${from}`} rel="noopener" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Start your free Synthesis &rarr;</a>
            <a href="/why-track" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>Why tracking gets us out &rarr;</a>
          </div>
          <p className="rc-fine">Parent education, not medical advice. Only a doctor can diagnose. No promise about any one child.</p>
        </div>
      </div>
    </section>
  )
}

export function RachelClose() {
  return (
    <section className="rc-close" aria-label="From Rachel">
      <figure style={{ margin: 0 }}>
        <blockquote>&ldquo;I truly believe there&rsquo;s an unlock, and we have to find it together: through tracking, through Plan B, through our children&rsquo;s trial and error. <em>Together we get everyone out.</em>&rdquo;</blockquote>
        <figcaption>&mdash; Rachel</figcaption>
      </figure>
    </section>
  )
}
