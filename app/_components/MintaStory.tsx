// "Who is Minta?" in Rachel's words (2026-12-02: "people don't get Minta. When they peruse
// the site, despite our streamline, it's not totally clear what the hell Minta is").
// Full story on /minta, the short version on the homepage step 4. Educational wording:
// no diagnosis claims, no outcome promises, no "hope".

export const MINTA_SHORT = (
  <>
    <b>Meet Minta.</b> I built her for my own son after PANS. She&rsquo;s trained on the field&rsquo;s best minds and connects
    neurology, the gut and the immune system the way no single specialist can. She learns from every family, anonymously,
    so the next one gets further, faster. Named for Araminta Ross, Harriet Tubman&rsquo;s birth name.
  </>
)

const BLOCKS: Array<{ h: string; p: React.ReactNode }> = [
  {
    h: 'Why “Minta”?',
    p: <>She&rsquo;s named after Araminta Ross, Harriet Tubman&rsquo;s birth name. Harriet led people out. That&rsquo;s what we&rsquo;re doing.</>,
  },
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
        <p className="ms-k">Who is Minta?</p>
        <h2 id="ms-h" className="ms-h">I built Minta for <em>my own child.</em></h2>
        <div className="ms-story">
          <p>
            My son had recovered from PANS, but some sticky symptoms stayed: a phantom UTI, a little OCD, anxiety before bed.
            Nothing I could take to a doctor, but I knew it wasn&rsquo;t normal.
          </p>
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
        <p className="ms-close">She&rsquo;s here any time, day or night. <b>Ask her anything.</b></p>
        <p className="ms-fine">Minta is educational, not medical advice. Always bring what you learn to your child&rsquo;s doctor.</p>
      </div>
    </section>
  )
}

const CSS = `
.ms{background:#fff;border-top:1px solid var(--ink);padding:56px 20px}
.ms-in{max-width:860px;margin:0 auto}
.ms-k{font-family:var(--font-body);font-weight:600;font-size:14px;color:var(--teal);margin:0 0 10px}
.ms-h{font-family:var(--font-display);font-weight:400;font-size:clamp(32px,5vw,52px);line-height:1.05;letter-spacing:-.02em;color:var(--ink);margin:0 0 22px}
.ms-h em{color:var(--teal)}
.ms-story p{font-family:var(--font-body);font-size:17px;line-height:1.65;color:var(--ink-soft);margin:0 0 16px;max-width:64ch}
.ms-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0;margin:28px 0 0;border-top:1px solid var(--rule)}
.ms-grid>div{padding:20px 20px 20px 0;border-bottom:1px solid var(--rule)}
.ms-grid dt{font-family:var(--font-display);font-size:22px;line-height:1.2;color:var(--ink);margin:0 0 6px}
.ms-grid dd{margin:0;font-family:var(--font-body);font-size:15.5px;line-height:1.6;color:var(--ink-soft)}
.ms-close{font-family:var(--font-display);font-size:24px;line-height:1.3;color:var(--ink);margin:28px 0 8px}
.ms-close b{color:var(--teal);font-weight:400;font-style:italic}
.ms-fine{font-family:var(--font-body);font-size:13.5px;color:var(--mute);margin:0}
`
