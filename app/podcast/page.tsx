import type { Metadata } from 'next'
import NewsletterForm from '../_components/NewsletterForm'
import ApplyNow from '../_components/ApplyNow'

// /podcast (Rachel, 2026-11-29: "We need a tab for the podcast and for applications for free case
// studies."). Name decided 2026-11-30: the show is "Plan B for PANS"; the free Case Review
// episodes are "Case Files". What it is, the episode list, get notified, apply. Episodes go in EPISODES as they ship.

export const metadata: Metadata = {
  title: 'Plan B for PANS, the podcast | Case Files',
  description:
    'Plan B for PANS, the podcast. In each Case File, Rachel walks through one free Case Review, with names and details changed, and makes new research usable for families.',
  alternates: { canonical: '/podcast' },
}

const EPISODES: { n: number; title: string; line: string; href: string }[] = []

const teal = 'var(--teal)'

export default function Podcast() {
  return (
    <main style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
      <section style={{ padding: 'clamp(48px,9vw,112px) 16px clamp(40px,7vw,80px)', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 20px' }}>Plan B for PANS &middot; the podcast</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(38px,6.4vw,72px)', lineHeight: 1, letterSpacing: '-0.03em', margin: '0 0 22px' }}>
            The Plan B for PANS podcast <em style={{ color: teal, whiteSpace: 'nowrap' }}>&middot; coming soon</em>
          </h1>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px,2.3vw,26px)', lineHeight: 1.4, color: 'var(--ink-soft)', margin: 0, maxWidth: '36ch' }}>
            Real families, real cases. Rachel reviews one child&rsquo;s case for free, on the show.
          </p>
          <ApplyNow label="Apply now for a free Case Review" sub="One short form. Names and details are changed on the show." />
        </div>
      </section>

      <section style={{ padding: 'clamp(40px,7vw,80px) 16px', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--t-h2)', margin: '0 0 18px' }}>What the show will be</h2>
          <ul style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', margin: 0, paddingInlineStart: 20 }}>
            <li><b>Case Files:</b> Rachel walks through one free Case Review, start to finish. Names and details are changed.</li>
            <li>New research, made usable: what a study found and what a family can do with it.</li>
          </ul>
        </div>
      </section>

      <section style={{ padding: 'clamp(40px,7vw,80px) 16px', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--t-h2)', margin: '0 0 18px' }}>Case Files</h2>
          {EPISODES.length === 0 ? (
            <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-soft)', margin: 0, padding: '18px 0', borderTop: '1px solid var(--sand)', borderBottom: '1px solid var(--sand)' }}>
              The first Case Files are coming soon.
            </p>
          ) : (
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {EPISODES.map((e) => (
                <li key={e.n} style={{ padding: '16px 0', borderTop: '1px solid var(--sand)' }}>
                  <a href={e.href} style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)', fontSize: 'var(--t-h3)' }}>{e.n}. {e.title}</a>
                  <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)', fontSize: 'var(--t-small)' }}>{e.line}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>

      <section style={{ padding: 'clamp(40px,7vw,80px) 16px', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--t-h2)', margin: '0 0 12px' }}>Get notified</h2>
          <p style={{ fontSize: 'var(--t-body)', color: 'var(--ink-soft)', margin: '0 0 22px' }}>One email when a new episode is out.</p>
          <NewsletterForm />
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--sand-dark)', fontStyle: 'italic', margin: '28px 0 0' }}>
            We&rsquo;re not doctors, and the podcast isn&rsquo;t medical advice.
          </p>
        </div>
      </section>
    </main>
  )
}
