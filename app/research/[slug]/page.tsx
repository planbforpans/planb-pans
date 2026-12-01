import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { TRACKER_START } from '@/lib/plan-b-order'
import { STRENGTH_WORDS, fetchPaper, fetchPapers, firstSentence, studyLine } from '../../../lib/research-data'

// One published paper in plain language (Rachel, 2026-12-01). Data: the app's public research endpoint, ISR hourly.

export const revalidate = 3600

export async function generateStaticParams() {
  return (await fetchPapers()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = await fetchPaper(slug)
  if (!p) return { title: 'Research — Plan B for PANS' }
  const [head] = firstSentence(p.finding)
  return {
    title: `${head.length > 90 ? `${head.slice(0, 87)}…` : head} — Plan B for PANS`,
    description: `${p.journal || 'Published study'}${p.year ? `, ${p.year}` : ''}. ${STRENGTH_WORDS[p.evidence_strength || '']?.label || 'Evidence not yet rated'}. Plain-language summary for families.`,
    alternates: { canonical: `/research/${p.slug}` },
  }
}

const css = `
.rd{background:#fff;padding:clamp(40px,7vw,88px) 16px clamp(56px,8vw,96px)}
.rd-in{max-width:780px;margin:0 auto}
.rd-back{display:inline-flex;align-items:center;min-height:44px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--teal);text-decoration:none}
.rd-kick{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:18px 0 14px;padding-bottom:10px;border-bottom:1px solid var(--ink)}
.rd h1{font-family:var(--serif);font-weight:300;font-size:clamp(28px,4vw,42px);letter-spacing:-.015em;line-height:1.12;color:var(--ink);margin:0 0 18px}
.rd-lede{font-size:clamp(17px,2vw,19px);line-height:1.65;color:var(--ink-soft);margin:0 0 34px}
.rd h2{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);font-weight:500;margin:0 0 10px}
.rd-block{padding:24px 0;border-top:1px solid var(--rule)}
.rd-block p{font-size:var(--t-body);line-height:1.7;color:var(--ink);margin:0}
.rd-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:var(--rule);border:1px solid var(--rule);margin:0 0 8px}
.rd-facts div{background:#fff;padding:14px 16px}
.rd-facts dt{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin:0 0 4px}
.rd-facts dd{margin:0;font-family:var(--serif);font-size:20px;line-height:1.25;color:var(--ink)}
.rd-str{border-left:3px solid var(--teal);padding:4px 0 4px 16px}
.rd-str b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;color:var(--teal);margin-bottom:4px}
.rd-cite{font-size:var(--t-small);line-height:1.6;color:var(--ink-soft)}
.rd-actions{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin:30px 0 0}
.rd-actions a.rd-paper{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border:1px solid var(--ink);color:var(--ink);text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.04em}
.rd-actions a.rd-paper:hover{border-color:var(--teal);color:var(--teal)}
.rd-actions a.rd-track{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;background:var(--teal);color:#fff;text-decoration:none;font-weight:600;font-size:14px;letter-spacing:.04em}
.rd-actions a.rd-track:hover{background:var(--teal-deep)}
.rd-disc{margin:34px 0 0;padding:16px 18px;background:var(--cream-light);font-size:var(--t-small);line-height:1.6;color:var(--ink)}
.rd-disc b{color:var(--teal)}
@media (max-width:560px){.rd-facts{grid-template-columns:1fr}}
`

export default async function PaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await fetchPaper(slug)
  if (!p) notFound()
  const [head, rest] = firstSentence(p.finding)
  const s = STRENGTH_WORDS[p.evidence_strength || '']
  return (
    <main className="rd">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <article className="rd-in">
        <a href="/research#new-research" className="rd-back">&larr; All research</a>
        <p className="rd-kick">New research &middot; {[p.journal, p.year].filter(Boolean).join(', ')}</p>
        <h1>{head}</h1>
        {rest && <p className="rd-lede">{rest}</p>}

        <dl className="rd-facts">
          <div><dt>Study</dt><dd>{studyLine(p)}</dd></div>
          <div><dt>Journal</dt><dd>{p.journal || 'Not listed'}</dd></div>
          <div><dt>Year</dt><dd>{p.year || 'Not listed'}</dd></div>
        </dl>

        <section className="rd-block" aria-labelledby="rd-mean">
          <h2 id="rd-mean">What it could mean</h2>
          <p>{p.what_it_could_mean || 'We have not written this part yet.'}</p>
        </section>

        <section className="rd-block" aria-labelledby="rd-str">
          <h2 id="rd-str">How strong is the evidence</h2>
          <div className="rd-str">
            <b>{s?.label || 'Not yet rated'}</b>
            <p>{s?.line || 'We have not rated this study yet.'}</p>
          </div>
        </section>

        <section className="rd-block" aria-labelledby="rd-src">
          <h2 id="rd-src">The paper</h2>
          <p className="rd-cite">
            {p.authors_short ? `${p.authors_short} ` : ''}&ldquo;{p.title}&rdquo; <i>{p.journal}</i>{p.year ? ` ${p.year}` : ''}.
            {p.doi ? ` DOI ${p.doi}.` : ''}
          </p>
          <div className="rd-actions">
            {p.link && <a className="rd-paper" href={p.link} target="_blank" rel="noopener">Read the paper &rarr;</a>}
            <a className="rd-track" href={`${TRACKER_START}&from=research-${p.slug.slice(0, 40)}`} rel="noopener">Start tracking tonight</a>
          </div>
        </section>

        <p className="rd-disc">
          <b>One study is a clue, not proof.</b> Educational, not medical advice. Bring questions to your child&rsquo;s doctor.
        </p>
      </article>
    </main>
  )
}
