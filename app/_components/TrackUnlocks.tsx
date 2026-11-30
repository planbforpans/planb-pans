import { TRACKER_START } from '@/lib/plan-b-order'
import { UNLOCKS, NAMES, NAMES_LINE, ANNIVERSARIES, COMMUNITY_PAUSE } from '@/lib/pathfinder-ladder'
import RevealOnView from './RevealOnView'

// "You track. You see the trends." (Rachel, 2026-11-30: "This needs to be on the website too. YOU track, you see
// the trends, and learn what's moving us all. Together we get out.")
// Final ladder, same day (lib/pathfinder-ladder.ts): two simple parts. "What unlocks as you track" is the night
// ladder (time-based, no titles); "Names you earn as nights get better" is Pathfinder, Trailblazer, Beacon, read
// from the child's own logs. `full` is the /daily-tracker section (#path, with a blurred SAMPLE chart and the
// tagline); `compact` sits inside homepage step 1 and shows just the three names, linking to the full path.
// No counts here, ever: public numbers stay hidden until 500 Pathfinders.

const CSS = `
.tu{--tu-gap:clamp(10px,1.6vw,22px)}
#path{scroll-margin-top:96px}
.tu-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px}
.tu h2.tu-h{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.05;letter-spacing:-.02em;margin:0 0 clamp(28px,4vw,48px);color:var(--ink);max-width:22ch}
.tu h2.tu-h em{color:var(--teal)}
.tu h3.tu-part{font-family:var(--font-display);font-weight:400;font-size:clamp(24px,2.4vw,30px);line-height:1.1;color:var(--ink);margin:0 0 clamp(18px,2.4vw,26px);display:flex;align-items:baseline;gap:12px}
.tu h3.tu-part span{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;color:var(--teal)}
.tu-body{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(32px,6vw,88px);align-items:start}
.tu-side{position:sticky;top:110px}
.tu-path{list-style:none;margin:0;padding:0;position:relative}
.tu-path::before{content:'';position:absolute;left:21px;top:22px;bottom:30px;width:1px;background:var(--teal-light);transform-origin:top}
.tu-path li{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);gap:0 clamp(14px,2vw,22px);padding:0 0 clamp(14px,1.8vw,20px);align-items:start}
.tu-node{width:44px;height:44px;border-radius:50%;border:1px solid var(--teal);background:var(--paper,#fff);display:grid;place-items:center;font-family:var(--font-display);font-size:19px;line-height:1;color:var(--teal);position:relative;z-index:1}
.tu-path li:first-child .tu-node{background:var(--teal);color:#fff}
.tu-path li.tu-every .tu-node{border-style:dashed;font-size:15px}
.tu-night{display:block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:3px 0 4px}
.tu-night i{font-style:normal;text-transform:none;letter-spacing:.04em}
.tu-un{margin:0;font-family:var(--font-display);font-size:clamp(18px,1.6vw,20px);line-height:1.35;color:var(--ink)}
.tu-anniv+.tu-anniv{margin-top:8px}
.tu-anniv{margin:6px 0 0 calc(44px + clamp(14px,2vw,22px));font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;max-width:52ch}
.tu-names-w{margin-top:clamp(44px,6vw,72px);padding-top:clamp(28px,3.5vw,40px);border-top:1px solid var(--ink)}
.tu-names{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,2.4vw,32px) var(--tu-gap);position:relative}
.tu-names::before{content:'';position:absolute;left:22px;right:calc(100% / 3 - 22px);top:22px;height:1px;background:var(--teal-light);transform-origin:left}
.tu-names li{position:relative}
.tu-names li:first-child .tu-node{background:var(--teal);color:#fff}
.tu-names li:last-child .tu-node{border-style:dashed}
.tu .tu-name{font-family:var(--font-display);font-weight:400;font-size:clamp(26px,2.6vw,34px);line-height:1.05;letter-spacing:-.01em;color:var(--ink);margin:14px 0 4px}
.tu-names li:last-child .tu-name{color:var(--teal)}
.tu-names .tu-night{margin:0}
.tu-names .tu-nl{margin:10px 0 0;font-size:var(--t-body);line-height:1.55;color:var(--ink-soft);max-width:34ch}
.tu-mark{width:24px;height:24px;display:block}
.tu-mark *{fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.tu-nr{font-family:var(--font-display);font-style:italic;font-size:clamp(18px,1.7vw,21px);line-height:1.45;color:var(--teal);margin:clamp(22px,3vw,32px) 0 0;max-width:60ch}
.tu-line{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0;max-width:56ch}
.tu-side .tu-line{padding-top:18px;border-top:1px solid var(--sand)}
.tu-tag{font-family:var(--font-display);font-style:italic;font-size:clamp(24px,2.6vw,32px);line-height:1.2;color:var(--teal);margin:14px 0 0}
.tu-cta{margin-top:26px}
.tu-cta .cta-teal{display:inline-flex;align-items:center;gap:10px}
.tu-cta .cta-teal i{font-style:normal;transition:transform .25s}
.tu-cta .cta-teal:hover i{transform:translateX(4px)}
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
.tu.compact .tu-names .tu-name{font-size:clamp(24px,2.3vw,30px)}
.tu.compact .tu-bottom{margin-top:clamp(24px,3vw,32px);padding-top:18px;border-top:1px solid var(--sand);display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;justify-content:space-between}
.tu-links{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center}
.tu-links .tu-cta{margin:0}
.tu-more{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal);text-decoration:none;border-bottom:1px solid var(--teal-light);padding-bottom:3px}
.tu-more:hover{border-bottom-color:var(--teal)}
.tu.in-view .tu-path::before{animation:tuLineV 1.4s cubic-bezier(.4,0,.2,1) both}
.tu.in-view .tu-names::before{animation:tuLine 1.2s cubic-bezier(.4,0,.2,1) both}
.tu.in-view .tu-path li,.tu.in-view .tu-names li{animation:tuRise .6s ease both;animation-delay:calc(var(--i) * 130ms + 150ms)}
@keyframes tuLine{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes tuLineV{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes tuRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (max-width:900px){
.tu-body{grid-template-columns:1fr}
.tu-side{position:static}
.tu.compact .tu-bottom{display:block}
.tu-links{margin-top:18px}
}
@media (max-width:640px){
.tu-names{grid-template-columns:1fr;gap:18px}
.tu-names::before{display:none}
.tu-names li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:0 16px;align-items:start}
.tu-names li > .tu-node{grid-row:span 3}
.tu .tu-name{margin:2px 0 4px}
.tu-names .tu-nl{margin-top:6px}
.tu-anniv{margin-left:0}
}
@media (prefers-reduced-motion:reduce){.tu.in-view .tu-path::before,.tu.in-view .tu-names::before,.tu.in-view .tu-path li,.tu.in-view .tu-names li{animation:none}}
`

// Line-art marks: Trailblazer (a path that rises), Beacon (a small lantern, giving off light).
function Mark({ name }: { name: string }) {
  if (name === 'Trailblazer') {
    return (
      <svg className="tu-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.5 18.5c3-.4 4.2-2.6 6-5.2 1.6-2.3 3.4-3.6 6.5-4.4" />
        <path d="M14 6.6l3.4 2-2 3.3" />
        <circle cx="3.5" cy="18.5" r=".6" />
      </svg>
    )
  }
  if (name === 'Beacon') {
    return (
      <svg className="tu-mark" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 3.5h4M12 2v1.5M8.5 7h7l-1-3.5h-5z" />
        <path d="M9 7v9.5h6V7M8 16.5h8l-1 2.5H9z" />
        <path d="M12 9.8c1 1 1.4 2 .8 2.9-.4.6-1.7.6-2-.2-.3-.8.3-1.6 1.2-2.7z" />
        <path d="M3.5 11.5h1.8M18.7 11.5h1.8M4.8 6.4l1.4 1M19.2 6.4l-1.4 1" />
      </svg>
    )
  }
  return <span aria-hidden="true">1</span>
}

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

function Names({ withLines }: { withLines: boolean }) {
  return (
    <ol className="tu-names" aria-label="Names you earn as nights get better">
      {NAMES.map((n, i) => (
        <li key={n.name} style={{ ['--i' as string]: i }}>
          <span className="tu-node"><Mark name={n.name} /></span>
          <p className="tu-name">{n.name}</p>
          <span className="tu-night">{n.when}</span>
          {withLines && <p className="tu-nl">{n.line}</p>}
        </li>
      ))}
    </ol>
  )
}

export default function TrackUnlocks({ variant = 'full', from }: { variant?: 'full' | 'compact'; from: string }) {
  const compact = variant === 'compact'
  const cta = (
    <div className="tu-cta">
      <a href={`${TRACKER_START}&from=${from}`} rel="noopener" className="cta-teal">Start tracking tonight <i aria-hidden="true">&rarr;</i></a>
    </div>
  )
  const line = <p className="tu-line">Every night unlocks more &mdash; for your child and for every family tracking with you. Nights count in total, so a missed night never takes anything away.</p>
  const heading = <h2 className="tu-h">You track. You see the trends. <em>You learn what&rsquo;s moving us all.</em></h2>
  const namesLine = <p className="tu-nr">{NAMES_LINE}</p>

  if (compact) {
    return (
      <div className="tu compact">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <RevealOnView selector=".tu" />
        {heading}
        <Names withLines={false} />
        {namesLine}
        <div className="tu-bottom">
          {line}
          <div className="tu-links">
            <a href="/daily-tracker#path" className="tu-more">See the full path &rarr;</a>
            {cta}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="tu" id="path">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <RevealOnView selector=".tu" />
      <p className="tu-k">The Pathfinder path</p>
      {heading}
      <div className="tu-body">
        <div>
          <h3 className="tu-part"><span>01</span>What unlocks as you track</h3>
          <ol className="tu-path">
            {UNLOCKS.map((u, i) => (
              <li key={u.unlock} className={u.every ? 'tu-every' : undefined} style={{ ['--i' as string]: i }}>
                <span className="tu-node" aria-hidden="true">{u.every ? '90d' : u.nights}</span>
                <div>
                  <span className="tu-night">{u.every ?? `Night ${u.nights}`}{u.note && <i> &middot; {u.note}</i>}</span>
                  <p className="tu-un">{u.unlock}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="tu-anniv">{COMMUNITY_PAUSE}</p>
          <p className="tu-anniv">{ANNIVERSARIES}</p>
        </div>
        <div className="tu-side">
          {line}
          <p className="tu-tag">Together we get out.</p>
          {cta}
          <SampleChart />
        </div>
      </div>
      <div className="tu-names-w">
        <h3 className="tu-part"><span>02</span>Names you earn as nights get better</h3>
        <Names withLines />
        {namesLine}
      </div>
    </div>
  )
}
