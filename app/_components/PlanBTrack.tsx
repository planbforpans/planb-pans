// "We want to put people on a track: synthesis → order labs → Case Review if
// they want a deeper dive → then …" (Rachel, 2026-11-29.) Drawn as a transit
// line: one station per stop, one line and one button each. Shown on the
// homepage and /method. The stations live in this ONE array so the last stop
// is easy to change.

const APP = 'https://app.planbforpans.com'

export const TRACK_STATIONS: { title: string; tag: string; line: string; cta: string; href: string }[] = [
  { title: 'Start tracking', tag: 'Free', line: 'One minute a night. Behaviors are symptoms, and the first clue.', cta: 'Start tracking', href: '/get-app' },
  { title: 'Upload labs, get your free Synthesis', tag: 'Free', line: 'Minta reads every lab and note together and writes what she sees.', cta: 'Upload labs', href: `${APP}/signup` },
  { title: 'Order the missing labs', tag: 'Codes + reasons + where', line: 'Each missing test comes with its code, why it matters, and where to get it.', cta: 'See a sample', href: '/sample-synthesis' },
  { title: 'Case Review', tag: 'When you want a deeper dive', line: 'Rachel goes through the whole record herself, birth to now.', cta: 'What a Case Review is', href: '/case-review' },
  { title: 'Keep going until there’s nothing left to track', tag: 'Together', line: 'Track daily, upload new labs as they come in, and talk to Minta whenever you’re stumped.', cta: 'Ask Minta', href: `${APP}/try` },
]

const CSS = `
.pt{padding:clamp(72px,9vw,120px) 24px;background:var(--paper,#fff);border-top:1px solid var(--ink);border-bottom:1px solid var(--rule)}
.pt-in{max-width:1200px;margin:0 auto}
.pt-fig{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:var(--teal);margin:0 0 18px}
.pt-fig span:last-child{color:var(--sand-dark)}
.pt h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0 0 clamp(34px,5vw,56px);color:var(--ink);max-width:820px}
.pt h2 em{color:var(--teal)}
.pt-line{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:relative}
.pt-line::before{content:'';position:absolute;left:10%;right:10%;top:17px;height:3px;background:var(--teal);border-radius:2px}
.pt-st{position:relative;text-align:center;padding:0 clamp(8px,1.4vw,18px)}
.pt-dot{position:relative;z-index:1;width:37px;height:37px;margin:0 auto 18px;border-radius:50%;background:var(--paper,#fff);border:3px solid var(--teal);display:grid;place-items:center;font-family:var(--font-mono);font-size:13px;color:var(--teal);font-weight:600}
.pt-st:first-child .pt-dot,.pt-st:last-child .pt-dot{background:var(--teal);color:#fff}
.pt-tag{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 6px}
.pt h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.12;margin:0 0 8px;color:var(--ink)}
.pt-st p.pt-l{font-size:var(--t-small);line-height:1.6;color:var(--ink-soft);margin:0 0 16px}
.pt-btn{display:inline-block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--teal);border:1px solid var(--teal);padding:9px 14px;border-radius:2px;text-decoration:none;transition:background .2s,color .2s}
.pt-btn:hover,.pt-btn:focus-visible{background:var(--teal);color:#fff}
@media (max-width:900px){
.pt{padding-left:16px;padding-right:16px}
.pt-line{grid-template-columns:1fr}
.pt-line::before{left:17px;right:auto;top:18px;bottom:18px;width:3px;height:auto}
.pt-st{text-align:left;display:grid;grid-template-columns:37px minmax(0,1fr);gap:16px;padding:0 0 28px}
.pt-dot{margin:0}
}
`

export default function PlanBTrack({ fig = 'The Plan B track' }: { fig?: string }) {
  return (
    <section className="pt" id="plan-b-track" aria-labelledby="pt-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pt-in">
        <p className="pt-fig"><span>{fig}</span><span>One stop at a time</span></p>
        <h2 id="pt-title">The Plan B track. <em>Get on at the first stop.</em></h2>
        <ol className="pt-line">
          {TRACK_STATIONS.map((s, i) => (
            <li key={s.title} className="pt-st">
              <span className="pt-dot" aria-hidden="true">{i + 1}</span>
              <div>
                <p className="pt-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p className="pt-l">{s.line}</p>
                <a className="pt-btn" href={s.href} rel={s.href.startsWith('http') ? 'noopener' : undefined}>{s.cta} &rarr;</a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
