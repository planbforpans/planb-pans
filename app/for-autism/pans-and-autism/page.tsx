import type { Metadata } from 'next'
import { PA_CSS } from '../_css'
import { AUTISM_OG_IMAGE } from '@/lib/autism-site'
import { SIGNUP, autismBase, hrefFor } from '../_site'

// PANS & PANDAS and autism: the autism site's doorway into the existing Field Guide pages
// (public/*.html, which keep their own canonical on planbforpans.com). This page is autism-only.
const DESC = 'Many autistic kids also have PANS or PANDAS, an immune reaction to infection that can look like autism, or make it worse. How they overlap, the signs to watch for, the first tests to ask about, and the full guides.'
export const metadata: Metadata = {
  title: 'PANS & PANDAS and autism',
  description: DESC,
  alternates: { canonical: 'https://planbforautism.com/pans-and-autism' },
  openGraph: { title: 'PANS & PANDAS and autism · Plan B for Autism', description: DESC, url: 'https://planbforautism.com/pans-and-autism', siteName: 'Plan B for Autism', type: 'article', images: [AUTISM_OG_IMAGE] },
}

const GUIDES: [string, string, string][] = [
  ['/pans-and-autism.html', 'PANS and autism: the overlap most doctors miss', 'How the two show up together, and why an autism label should never block a PANS workup.'],
  ['/is-it-autism-or-pans.html', 'Is it autism or PANS?', 'How they differ, why the timeline matters most, and how they can coexist.'],
  ['/strep-pandas-and-autism.html', 'Strep, PANDAS and autism: regression after infection', 'When behavior or skills change with strep, and what to test.'],
  ['/autism-regression-causes.html', 'Autism regression: the treatable medical drivers to investigate', 'When a child loses skills they once had, the body causes worth checking.'],
]

export default async function Page() {
  const base = await autismBase()
  return (
    <div className="pa">
      <style dangerouslySetInnerHTML={{ __html: PA_CSS }} />
      <header className="hero" style={{ paddingTop: 'clamp(40px,6vw,80px)' }}>
        <div className="wrap">
          <p className="mono r d1" style={{ color: 'var(--dusk2)', margin: '0 0 14px' }}>Plan B for Autism · PANS & PANDAS</p>
          <h1 className="serif r d2" style={{ fontSize: 'clamp(38px,6vw,68px)', lineHeight: 1.02, maxWidth: 900 }}>Many autistic kids also have PANS or PANDAS. <em>It’s worth ruling in or out.</em></h1>
          <p className="lede r d3">PANS and PANDAS are an immune reaction to infection that can look like autism, or make it worse. It can arrive suddenly, or creep in and flare with each illness.</p>
          <div className="btns r d3">
            <a className="btn p" href={SIGNUP}>Join free</a>
            <a className="btn g" href="https://app.planbforpans.com/ask?from=autism">Ask Minta</a>
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="cols">
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>Signs worth a closer look</span><h3>When it may be more than autism</h3><ul><li>Rage, fear, rituals or tics that appeared fast, or flare with each illness</li><li>Lost words or skills after being sick</li><li>Food narrowing, or new fears about eating</li><li>Urinary urgency, or new bedwetting</li><li>Sleep that falls apart</li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>The first tests</span><h3>What to ask about</h3><ul><li><b>A strep PCR throat swab and a Mycoplasma PCR</b>, for your child and everyone at home</li><li><b>Pneumococcal titers and immunoglobulins</b>: does the immune system answer?</li><li><b>Ferritin, zinc and vitamin D</b></li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>What to track</span><h3>One minute a night</h3><ul><li>Behavior, sleep and words</li><li>Colds, fevers, and anyone sick at home</li><li>Every treatment, and the day it started</li></ul><p style={{ margin: '8px 0 0' }}><a href={hrefFor(base, 'free-tracker')} style={{ color: 'var(--teal)', fontWeight: 600 }}>The free tracker and app →</a></p></div>
          </div>
          <p className="frame">Not medical advice. Plan B is not a doctor. These are questions to bring to yours.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>The full guides</p>
          <h2 className="serif">Read more, <em>at your own pace.</em></h2>
          {GUIDES.map(([href, t, note]) => (
            <a key={href} className="teaser" href={href}>
              <span><span className="serif" style={{ fontSize: 'var(--t-h3)' }}>{t}</span><br /><span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-soft)' }}>{note}</span></span>
              <span aria-hidden style={{ fontSize: 'var(--t-h3)' }}>→</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
