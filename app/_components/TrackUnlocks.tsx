import { TRACKER_START } from '@/lib/plan-b-order'
import RevealOnView from './RevealOnView'

// "You track. You see the trends." (Rachel, 2026-11-30: "This needs to be on the website too. YOU track, you see
// the trends, and learn what's moving us all. Together we get out.") The unlock ladder, in nights tracked.
// `full` is the /daily-tracker section (with a blurred SAMPLE chart and the tagline); `compact` sits inside
// homepage step 1 (no tagline: the homepage already has its own "Together we get out" section).
// No counts here, ever: public numbers stay hidden until 500 Pathfinders.

const UNLOCKS = [
  { n: 1, t: 'You’re a Pathfinder.' },
  { n: 3, t: 'A first look at your child’s trends.' },
  { n: 7, t: 'Your child’s full analytics: what comes before flares, and what helps.' },
  { n: 14, t: 'Community analytics: what’s moving families like yours.' },
  { n: 30, t: 'Families like yours.' },
]

const CSS = `
.tu{--tu-gap:clamp(10px,1.6vw,22px)}
.tu-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px}
.tu h2.tu-h{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.05;letter-spacing:-.02em;margin:0 0 clamp(28px,4vw,48px);color:var(--ink);max-width:22ch}
.tu h2.tu-h em{color:var(--teal)}
.tu-ladder{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 var(--tu-gap);position:relative}
.tu-ladder::before{content:'';position:absolute;left:22px;right:calc(20% - 22px);top:22px;height:1px;background:var(--teal-light);transform-origin:left;transform:scaleX(1)}
.tu-ladder li{position:relative;padding:0}
.tu-node{width:44px;height:44px;border-radius:50%;border:1px solid var(--teal);background:var(--paper,#fff);display:grid;place-items:center;font-family:var(--font-display);font-size:21px;line-height:1;color:var(--teal);position:relative;z-index:1}
.tu-ladder li:first-child .tu-node{background:var(--teal);color:#fff}
.tu-ladder li:last-child .tu-node{border-style:dashed}
.tu-night{display:block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:16px 0 6px}
.tu-ladder p{margin:0;font-family:var(--font-display);font-size:clamp(18px,1.7vw,21px);line-height:1.3;color:var(--ink);max-width:22ch}
.tu-line{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:clamp(28px,4vw,44px) 0 0;max-width:56ch;padding-top:18px;border-top:1px solid var(--sand)}
.tu-tag{font-family:var(--font-display);font-style:italic;font-size:clamp(24px,2.6vw,32px);line-height:1.2;color:var(--teal);margin:14px 0 0}
.tu-cta{margin-top:26px}
.tu-cta .cta-teal{display:inline-flex;align-items:center;gap:10px}
.tu-cta .cta-teal i{font-style:normal;transition:transform .25s}
.tu-cta .cta-teal:hover i{transform:translateX(4px)}
.tu-foot{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.9fr);gap:clamp(32px,6vw,88px);align-items:center}
.tu-fig{margin:clamp(28px,4vw,44px) 0 0;border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(14px,2vw,22px)}
.tu-fig-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 10px;display:flex;justify-content:space-between;gap:10px}
.tu-fig-h span:first-child{color:var(--teal)}
.tu-chart{position:relative;overflow:hidden}
.tu-chart svg{display:block;width:100%;height:auto;filter:blur(3.2px);opacity:.85}
.tu-chart svg .ax{stroke:var(--ink);stroke-width:1}
.tu-chart svg .gl{stroke:var(--sand);stroke-width:.8}
.tu-chart svg .a{fill:none;stroke:var(--teal);stroke-width:2}
.tu-chart svg .b{fill:none;stroke:var(--sand-dark);stroke-width:1.4;stroke-dasharray:4 4}
.tu-chart svg .band{fill:rgba(156,199,195,.25)}
.tu-chart b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-mono);font-weight:400;font-size:var(--t-label);letter-spacing:.24em;text-transform:uppercase;color:var(--teal)}
.tu-chart b span{background:var(--paper,#fff);border:1px solid var(--teal-light);padding:8px 14px}
.tu-fig-note{font-size:var(--t-small);color:var(--sand-dark);margin:10px 0 0;font-style:italic}
.tu.compact{margin-top:clamp(48px,6vw,80px);padding-top:clamp(28px,3.5vw,40px);border-top:1px solid var(--ink)}
.tu.compact h2.tu-h{font-size:clamp(28px,3.4vw,42px);max-width:none;margin-bottom:clamp(24px,3vw,36px)}
.tu.compact .tu-ladder p{font-size:clamp(17px,1.5vw,19px)}
.tu.compact .tu-line{margin-top:28px}
.tu.compact .tu-row{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between}
.tu.compact .tu-row .tu-line{border-top:0;padding-top:0;margin:0}
.tu.compact .tu-row .tu-cta{margin:0}
.tu.compact .tu-bottom{margin-top:28px;padding-top:18px;border-top:1px solid var(--sand)}
.tu.in-view .tu-ladder::before{animation:tuLine 1.4s cubic-bezier(.4,0,.2,1) both}
.tu.in-view .tu-ladder li{animation:tuRise .6s ease both;animation-delay:calc(var(--i) * 180ms + 150ms)}
@keyframes tuLine{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes tuRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (max-width:900px){
.tu-ladder{grid-template-columns:1fr;gap:0}
.tu-ladder::before{left:21px;right:auto;top:22px;bottom:44px;width:1px;height:auto;transform-origin:top}
.tu-ladder li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:0 16px;padding:0 0 18px;align-items:start}
.tu-night{margin:2px 0 2px}
.tu-ladder p{max-width:none}
.tu.in-view .tu-ladder::before{animation-name:tuLineV}
.tu-foot{grid-template-columns:1fr;align-items:start}
.tu.compact .tu-row{display:block}
.tu.compact .tu-row .tu-cta{margin-top:20px}
}
@keyframes tuLineV{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){.tu.in-view .tu-ladder::before,.tu.in-view .tu-ladder li{animation:none}}
`

function SampleChart() {
  return (
    <figure className="tu-fig" aria-label="Sample trend chart: an illustration, not real data">
      <figcaption className="tu-fig-h"><span>Sample</span><span>Your child&rsquo;s trends</span></figcaption>
      <div className="tu-chart">
        <svg viewBox="0 0 320 150" aria-hidden="true">
          {[30, 60, 90].map((y) => <line key={y} className="gl" x1="20" x2="310" y1={y} y2={y} />)}
          <rect className="band" x="150" y="12" width="44" height="108" />
          <path className="b" d="M20 96 L60 92 L100 98 L140 70 L170 40 L200 52 L240 84 L280 90 L310 94" />
          <path className="a" d="M20 84 L60 80 L100 88 L140 60 L170 26 L200 38 L240 72 L280 80 L310 86" />
          <line className="ax" x1="20" x2="310" y1="120" y2="120" />
          <line className="ax" x1="20" x2="20" y1="12" y2="120" />
        </svg>
        <b><span>Unlocks with your nights</span></b>
      </div>
      <p className="tu-fig-note">Sample: an illustration, not real data.</p>
    </figure>
  )
}

export default function TrackUnlocks({ variant = 'full', from }: { variant?: 'full' | 'compact'; from: string }) {
  const compact = variant === 'compact'
  const cta = (
    <div className="tu-cta">
      <a href={`${TRACKER_START}&from=${from}`} rel="noopener" className="cta-teal">Start tracking tonight <i aria-hidden="true">&rarr;</i></a>
    </div>
  )
  return (
    <div className={`tu${compact ? ' compact' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <RevealOnView selector=".tu" />
      {!compact && <p className="tu-k">What every night unlocks</p>}
      <h2 className="tu-h">You track. You see the trends. <em>You learn what&rsquo;s moving us all.</em></h2>
      <ol className="tu-ladder">
        {UNLOCKS.map((u, i) => (
          <li key={u.n} style={{ ['--i' as string]: i }}>
            <span className="tu-node" aria-hidden="true">{u.n}</span>
            <div><span className="tu-night">Night {u.n}</span><p>{u.t}</p></div>
          </li>
        ))}
      </ol>
      {compact ? (
        <div className="tu-bottom tu-row">
          <p className="tu-line">Every night unlocks more &mdash; for your child and for every family tracking with you.</p>
          {cta}
        </div>
      ) : (
        <div className="tu-foot">
          <div>
            <p className="tu-line">Every night unlocks more &mdash; for your child and for every family tracking with you.</p>
            <p className="tu-tag">Together we get out.</p>
            {cta}
          </div>
          <SampleChart />
        </div>
      )}
    </div>
  )
}
