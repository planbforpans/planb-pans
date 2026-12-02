// "Why I built Minta" in Rachel's words. Demoted 2026-12-02 ("People don't get Minta. Can you show what Minta is.
// Maybe we don't need my story."): /minta now SHOWS her first (MintaExamples), and the story sits below as a
// short teaser + the name line, with the rest behind a disclosure. Educational wording: no diagnosis claims,
// no outcome promises, no "hope".

const BLOCKS: Array<{ h: string; p: React.ReactNode }> = [
  {
    h: 'What makes her different.',
    p: <>Most doctors specialize in one field. Minta connects them all: neurology, the gut, the immune system, infections, mold, nutrition. She sees the whole child.</>,
  },
  {
    h: 'She keeps getting smarter.',
    p: <>Minta runs on the most advanced AI available, and she learns from families as they use her. Every win, anonymized, helps the next family. Every dead end saves someone else from walking it.</>,
  },
  {
    h: 'Why there’s a small cost.',
    p: <>Minta is expensive to run, and Plan B is one mom doing this. So you pay for your own use: what the AI costs, plus 25% to keep her running. That&rsquo;s it.</>,
  },
]

export function MintaStory() {
  return (
    <section className="ms" aria-labelledby="ms-h">
      <style>{CSS}</style>
      <div className="ms-in">
        <p className="ms-k">Why I built Minta</p>
        <h2 id="ms-h" className="ms-h">Named for Araminta Ross, <em>Harriet Tubman&rsquo;s birth name.</em></h2>
        <p className="ms-name">Harriet led people out. That&rsquo;s what we&rsquo;re doing.</p>
        <div className="ms-story">
          <p>
            I built Minta for my own son. He had recovered from PANS, but some sticky symptoms stayed: a phantom UTI, a little
            OCD, anxiety before bed. Nothing I could take to a doctor, but I knew it wasn&rsquo;t normal.
          </p>
        </div>
        <details className="ms-more">
          <summary>Read the rest of the story</summary>
          <div className="ms-story">
            <p>
              AI had just arrived, so I started building one made only for PANS, PANDAS and autism. I loaded in the best minds in
              the field: Dr. Jill Crista, Dr. Nancy O&rsquo;Hara, Dr. Neil Nathan, Dr. Ritchie Shoemaker, NIH studies, and whole
              podcast series on autoimmune neuroinflammation. Then I taught it the rules I learned as a parent who had been through
              hell and back.
            </p>
            <p>
              We learned together. Minta helped me see what was driving my kids&rsquo; remaining symptoms. We treated them, and the
              symptoms went away. That&rsquo;s when I knew I had to share her.
            </p>
          </div>
          <dl className="ms-grid">
            {BLOCKS.map((b) => (
              <div key={b.h}>
                <dt>{b.h}</dt>
                <dd>{b.p}</dd>
              </div>
            ))}
          </dl>
          <p className="ms-fine">&mdash; Rachel</p>
        </details>
      </div>
    </section>
  )
}

const CSS = `
.ms{background:#fff;border-top:1px solid var(--ink);padding:56px 20px}
.ms-in{max-width:860px;margin:0 auto}
.ms-k{font-family:var(--font-body);font-weight:600;font-size:14px;color:var(--teal);margin:0 0 10px}
.ms-h{font-family:var(--font-display);font-weight:400;font-size:clamp(28px,4vw,42px);line-height:1.05;letter-spacing:-.02em;color:var(--ink);margin:0 0 22px}
.ms-h em{color:var(--teal)}
.ms-story p{font-family:var(--font-body);font-size:17px;line-height:1.65;color:var(--ink-soft);margin:0 0 16px;max-width:64ch}
.ms-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0;margin:28px 0 0;border-top:1px solid var(--rule)}
.ms-grid>div{padding:20px 20px 20px 0;border-bottom:1px solid var(--rule)}
.ms-grid dt{font-family:var(--font-display);font-size:22px;line-height:1.2;color:var(--ink);margin:0 0 6px}
.ms-grid dd{margin:0;font-family:var(--font-body);font-size:15.5px;line-height:1.6;color:var(--ink-soft)}
.ms-name{font-family:var(--font-display);font-style:italic;font-size:22px;line-height:1.35;color:var(--teal);margin:-8px 0 20px}
.ms-more{margin:4px 0 0}
.ms-more summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:8px;min-height:44px;font-family:var(--font-body);font-weight:600;font-size:15px;color:var(--teal)}
.ms-more summary::-webkit-details-marker{display:none}
.ms-more summary::after{content:'+';font-family:var(--font-mono);font-weight:400}
.ms-more[open] summary::after{content:'\\2212'}
.ms-more[open] summary{margin-bottom:12px}
.ms-close{font-family:var(--font-display);font-size:24px;line-height:1.3;color:var(--ink);margin:28px 0 8px}
.ms-close b{color:var(--teal);font-weight:400;font-style:italic}
.ms-fine{font-family:var(--font-body);font-size:13.5px;color:var(--mute);margin:0}
`
