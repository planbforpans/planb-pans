'use client'

import { useMemo, useState } from 'react'
import { STRENGTH_WORDS, firstSentence, studyLine, type Paper } from '../../lib/research-data'

// New research, in plain language (Rachel, 2026-12-01: "Post this research on the website under a tab marked
// Research"). Papers come from the app's research library, only the ones Rachel or staff ticked Publish; newest first.

const css = `
.rp{padding:clamp(56px,8vw,96px) 16px;border-bottom:1px solid var(--rule);background:#fff}
.rp-in{max-width:1100px;margin:0 auto}
.rp-fig{display:flex;justify-content:space-between;gap:12px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 18px;padding-bottom:10px;border-bottom:1px solid var(--rule)}
.rp-fig span:last-child{color:var(--mute)}
.rp h2{font-family:var(--serif);font-weight:300;font-size:var(--t-h2);letter-spacing:-.02em;line-height:1.04;color:var(--ink);margin:0 0 14px}
.rp h2 em{color:var(--teal)}
.rp-lede{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft);font-weight:300;max-width:700px;margin:0 0 26px}
.rp-tags{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 8px}
.rp-tags button{font:inherit;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.08em;text-transform:uppercase;background:#fff;color:var(--ink-soft);border:1px solid var(--rule);padding:0 12px;min-height:36px;cursor:pointer;transition:border-color .2s,color .2s,background .2s}
.rp-tags button:hover{border-color:var(--teal);color:var(--teal)}
.rp-tags button[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff}
.rp-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--ink)}
.rp-item{border-bottom:1px solid var(--rule);opacity:0;animation:rpIn .5s ease-out forwards}
.rp-item a{display:grid;grid-template-columns:150px minmax(0,1fr) auto;gap:6px 28px;padding:26px 0;text-decoration:none;color:inherit}
.rp-meta{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.08em;text-transform:uppercase;color:var(--mute);line-height:1.7}
.rp-meta b{display:block;color:var(--teal);font-weight:500}
.rp-item h3{font-family:var(--serif);font-weight:400;font-size:var(--t-h3);line-height:1.2;color:var(--ink);margin:0;transition:color .2s}
.rp-item p{font-size:var(--t-small);line-height:1.6;color:var(--ink-soft);margin:8px 0 0;max-width:70ch}
.rp-str{display:inline-block;margin-top:12px;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.06em;color:var(--teal);border:1px solid var(--teal-light);padding:2px 8px}
.rp-go{align-self:center;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--teal);white-space:nowrap}
.rp-item a:hover h3{color:var(--teal)}
.rp-empty{padding:34px 20px;border:1px dashed var(--teal);text-align:center;font-family:var(--serif);font-size:var(--t-h3);color:var(--ink)}
.rp-note{font-family:var(--font-mono);font-size:var(--t-label);line-height:1.6;color:var(--mute);margin:18px 0 0}
@keyframes rpIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.rp-item{animation:none;opacity:1}}
@media (max-width:760px){.rp-item a{grid-template-columns:1fr;gap:8px}.rp-go{justify-self:start}}
`

export default function Papers({ papers }: { papers: Paper[] }) {
  const [tag, setTag] = useState<string | null>(null)
  const tags = useMemo(() => {
    const n = new Map<string, number>()
    for (const p of papers) for (const t of new Set(p.tags || [])) n.set(t, (n.get(t) || 0) + 1)
    return [...n.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12).map(([t]) => t)
  }, [papers])
  const shown = tag ? papers.filter((p) => (p.tags || []).includes(tag)) : papers
  return (
    <section className="rp" id="new-research" aria-label="New research, in plain language">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="rp-in">
        <p className="rp-fig"><span>New research</span><span>Updated weekly</span></p>
        <h2>New research, <em>in plain words.</em></h2>
        <p className="rp-lede">
          Published studies on PANS, PANDAS, autism, tics, OCD and ARFID, read for families: what they found, what it could mean, and how strong the evidence is. Newest first.
        </p>
        {tags.length > 1 && (
          <div className="rp-tags" role="group" aria-label="Filter by topic">
            <button type="button" aria-pressed={tag === null} onClick={() => setTag(null)}>All</button>
            {tags.map((t) => (
              <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>{t}</button>
            ))}
          </div>
        )}
        {shown.length ? (
          <ul className="rp-list">
            {shown.map((p, i) => {
              const [head, rest] = firstSentence(p.finding)
              const s = STRENGTH_WORDS[p.evidence_strength || '']
              return (
                <li className="rp-item" key={p.slug} style={{ animationDelay: `${Math.min(i, 8) * 70}ms` }}>
                  <a href={`/research/${p.slug}`}>
                    <span className="rp-meta"><b>{[p.journal, p.year].filter(Boolean).join(' · ')}</b>{studyLine(p)}</span>
                    <span>
                      <h3>{head}</h3>
                      {rest && <p>{rest}</p>}
                      {s && <span className="rp-str">{s.label}</span>}
                    </span>
                    <span className="rp-go">Read &rarr;</span>
                  </a>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="rp-empty">The first plain-language summaries are on their way.</div>
        )}
        <p className="rp-note">One study is a clue, not proof. Educational, not medical advice. Summaries from PubMed abstracts, checked by Plan B for PANS.</p>
      </div>
    </section>
  )
}
