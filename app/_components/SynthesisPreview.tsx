import { KINDS, STORY, TRENDS, TESTS } from '../sample-synthesis/wren'

// "We want to show what the synthesis is too." (Rachel, 2026-11-29.) A small card
// cut from the /sample-synthesis page (Wren, an invented child): a slice of her
// story line, two lab trends, and the tests to ask for. Never a real child.

const STORY_PICK = [6, 7, 9, 11].map((i) => STORY[i])
const TREND_PICK = [TRENDS[0], TRENDS[3]]
const TEST_PICK = TESTS.slice(0, 3)

const STATUS: Record<string, { label: string; color: string }> = {
  back_in_range: { label: 'Back in range', color: 'var(--teal)' },
  now_out: { label: 'Now out of range', color: 'var(--signal)' },
  still_out: { label: 'Still out of range', color: 'var(--signal)' },
}

const CSS = `
.sp{border:1px solid var(--sand);background:var(--paper,#fff);box-shadow:0 30px 60px -40px rgba(35,31,30,.45);padding:clamp(18px,2.6vw,28px);position:relative}
.sp-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline;border-bottom:1px solid var(--ink);padding-bottom:10px;margin:0 0 16px}
.sp-h p{margin:0;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.sp-h p.sp-fict{color:var(--sand-dark)}
.sp-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 10px}
.sp-story{list-style:none;margin:0 0 20px;padding:0 0 0 14px;border-left:1px solid var(--sand)}
.sp-story li{position:relative;padding:0 0 12px 8px;font-size:var(--t-small);line-height:1.45;color:var(--ink)}
.sp-story li i{position:absolute;left:-19.5px;top:5px;width:10px;height:10px;border-radius:50%;border:2px solid var(--paper,#fff)}
.sp-story li b{display:block;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark);font-weight:500}
.sp-labs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 20px}
.sp-lab{border-top:1px solid var(--sand);padding-top:8px}
.sp-lab p{margin:0;font-size:var(--t-small);line-height:1.4;color:var(--ink-soft)}
.sp-lab p.sp-ln{color:var(--ink);font-weight:600}
.sp-lab p.sp-st{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;margin:4px 0}
.sp-lab svg{display:block;width:100%;height:28px;margin:4px 0}
.sp-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0}
.sp-chips span{font-size:var(--t-small);border:1px solid var(--teal-light);color:var(--teal);padding:4px 10px;border-radius:999px;background:var(--cream,#fff)}
@media (max-width:560px){.sp-labs{grid-template-columns:1fr}}
`

function Spark({ pts, hi }: { pts: Array<{ v: number }>; hi: number }) {
  const max = Math.max(hi, ...pts.map((p) => p.v)) * 1.1
  const xy = pts.map((p, i) => [4 + (i * 112) / Math.max(1, pts.length - 1), 26 - (p.v / max) * 24])
  const yHi = 26 - (hi / max) * 24
  return (
    <svg viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" x2="120" y1={yHi} y2={yHi} stroke="var(--sand)" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <polyline points={xy.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--ink)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" fill="var(--teal)" />)}
    </svg>
  )
}

export default function SynthesisPreview() {
  return (
    <figure className="sp" style={{ margin: 0 }} aria-label="A sample Synthesis for a fictional child">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sp-h"><p>Synthesis &middot; Wren, 9</p><p className="sp-fict">Sample &mdash; fictional child</p></div>
      <p className="sp-k">Her story, in order</p>
      <ol className="sp-story">
        {STORY_PICK.map((e) => (
          <li key={e.when + e.what}><i style={{ background: KINDS[e.kind].color }} /><b>{e.when}</b>{e.what}</li>
        ))}
      </ol>
      <p className="sp-k">Her labs, read together</p>
      <div className="sp-labs">
        {TREND_PICK.map((t) => (
          <div key={t.name} className="sp-lab">
            <p className="sp-ln">{t.name}</p>
            <Spark pts={t.points} hi={t.hi} />
            <p className="sp-st" style={{ color: STATUS[t.status].color }}>{STATUS[t.status].label}</p>
            <p>{t.note}</p>
          </div>
        ))}
      </div>
      <p className="sp-k">Tests to ask for</p>
      <p className="sp-chips">{TEST_PICK.map((t) => <span key={t.name}>{t.name.split(' — ')[0]}</span>)}</p>
    </figure>
  )
}
