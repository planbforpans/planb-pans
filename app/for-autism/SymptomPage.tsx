import type { Metadata } from 'next'
import { PA_CSS } from './_css'
import { SIGNUP, autismBase, hrefFor } from './_site'
import { SYMPTOMS } from './_symptoms'
import { AUTISM_OG_IMAGE, AUTISM_ORIGIN } from '@/lib/autism-site'

// One symptom page (stimming, head-banging, nonverbal, arfid). Served at planbforautism.com/<slug>
// and planbforpans.com/for-autism/<slug> (where Google Ads can point). Autism-only content,
// so the canonical is on planbforautism.com.
export function symptomMetadata(slug: string): Metadata {
  const s = SYMPTOMS[slug]
  const url = `${AUTISM_ORIGIN}/${slug}`
  return {
    title: s.title,
    description: s.desc,
    alternates: { canonical: url },
    openGraph: { title: s.title, description: s.desc, url, siteName: 'Plan B for Autism', type: 'article', images: [AUTISM_OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: s.title, description: s.desc },
  }
}

const css = `
.sy .hero{ padding:clamp(40px,6vw,80px) 0 clamp(40px,6vw,70px); border-bottom:1px solid var(--rule) }
.sy .hero svg{ width:72px; height:72px; display:block; margin:0 0 18px; opacity:0; animation:fade 1.2s .2s forwards }
.sy .hero h1{ font-size:clamp(38px,6vw,68px); line-height:1.02; max-width:900px }
.sy .calm{ display:grid; grid-template-columns:auto 1fr; gap:6px 16px; align-items:baseline; background:var(--cream-light); border:1px solid var(--rule); border-inline-start:3px solid var(--dusk); border-radius:4px 18px 18px 4px; padding:20px 22px; margin:30px 0 0; max-width:820px }
.sy .calm b{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3) }
.sy .calm span{ grid-column:1 / -1; color:var(--ink-soft) }
.sy .tell{ list-style:none; padding:0; margin:22px 0 0; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr)); gap:0 34px }
.sy .tell li{ border-top:1px solid var(--rule); padding:14px 0 16px; opacity:0; animation:rise .8s cubic-bezier(.2,.7,.2,1) forwards }
.sy .tell li b{ display:block; font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3); line-height:1.25; margin-bottom:4px }
.sy .tell li span{ color:#4A4E5E }
.sy .red{ background:#fff; border:1px solid #E7C9C3; border-inline-start:4px solid #A23B2C; border-radius:4px 18px 18px 4px; padding:22px 24px }
.sy .red .mono{ color:#A23B2C }
.sy .red ul{ margin:10px 0 0; padding-inline-start:20px } .sy .red li{ margin-bottom:8px }
.sy .two{ display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:16px }
.sy .two .col ul{ padding-inline-start:18px }
.sy .nexts{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr)); gap:16px; margin-top:16px }
@media (max-width:760px){ .sy .two{ grid-template-columns:1fr } }
@media (prefers-reduced-motion: reduce){ .sy .tell li, .sy .hero svg{ animation:none; opacity:1 } }
`

export default async function SymptomPage({ slug }: { slug: string }) {
  const s = SYMPTOMS[slug]
  const base = await autismBase()
  const link = (h: string) => (h.startsWith('http') || h.startsWith('/') ? h : hrefFor(base, h))
  return (
    <div className="pa sy">
      <style dangerouslySetInnerHTML={{ __html: PA_CSS + css }} />
      <header className="hero" style={{ overflow: 'visible' }}>
        <div className="wrap">
          <svg viewBox="0 0 64 64" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={s.icon} /></svg>
          <p className="mono r d1" style={{ color: 'var(--dusk2)', margin: '0 0 14px' }}>Plan B for Autism · {s.eyebrow}</p>
          <h1 className="serif r d2">{s.h1} <em>{s.h1em}</em></h1>
          <p className="lede r d3">{s.lede}</p>
          <div className="btns r d3">
            <a className="btn p" href={SIGNUP}>Start tracking, free</a>
            <a className="btn g" href={`https://app.planbforpans.com/ask?from=autism&q=${encodeURIComponent(`Question about ${s.eyebrow.toLowerCase()}: `)}`}>Ask Minta</a>
          </div>
          <p className="calm r d3"><b>{s.calm[0]}</b><span>{s.calm[1]}</span></p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>What it can be telling you</p>
          <h2 className="serif">Look at the body <em>first.</em></h2>
          <ul className="tell">
            {s.telling.map(([b, t], i) => <li key={b} style={{ animationDelay: `${0.1 + i * 0.06}s` }}><b>{b}</b><span>{t}</span></li>)}
          </ul>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="red">
            <p className="mono" style={{ margin: 0 }}>Red flags · see the doctor</p>
            <ul>{s.red.map((r) => <li key={r}>{r}</li>)}</ul>
            <p style={{ margin: '6px 0 0', fontSize: 'var(--t-small)', color: 'var(--ink-soft)' }}>In an emergency, call 911.</p>
          </div>
          <div className="two">
            <div className="col">
              <span className="mono" style={{ color: 'var(--dusk2)' }}>What to track</span>
              <h3>One minute a night</h3>
              <ul>{s.track.map((t) => <li key={t}>{t}</li>)}</ul>
              <p style={{ margin: '10px 0 0' }}><a href={hrefFor(base, 'free-tracker')} style={{ color: 'var(--teal)', fontWeight: 600 }}>The free tracker and app →</a></p>
            </div>
            <div className="col">
              <span className="mono" style={{ color: 'var(--dusk2)' }}>What to ask the doctor</span>
              <h3>Tests and checks to consider</h3>
              <ul>{s.ask.map(([b, t]) => <li key={b}><b>{b}</b>{t ? ` ${t}` : ''}</li>)}</ul>
            </div>
          </div>
          <p className="frame">Not medical advice. Plan B is not a doctor. These are questions to bring to yours, who knows your child.</p>
        </div>
      </section>

      {s.extra && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>{s.extra.eyebrow}</p>
            <h2 className="serif">{s.extra.h}</h2>
            <ul className="tell">
              {s.extra.items.map(([b, t]) => <li key={b} style={{ opacity: 1, animation: 'none' }}><b>{b}</b><span>{t}</span></li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>Keep going</p>
          <div className="nexts">
            {s.next.map((n) => (
              <a key={n.label} className="teaser" href={link(n.href)} style={{ marginTop: 0 }}>
                <span><span className="serif" style={{ fontSize: 'var(--t-h3)' }}>{n.label}</span><br /><span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-soft)' }}>{n.note}</span></span>
                <span aria-hidden style={{ fontSize: 'var(--t-h3)' }}>→</span>
              </a>
            ))}
          </div>
          <div className="btns" style={{ marginTop: 26 }}>
            <a className="btn d" href={SIGNUP}>Join free</a>
          </div>
        </div>
      </section>
    </div>
  )
}
