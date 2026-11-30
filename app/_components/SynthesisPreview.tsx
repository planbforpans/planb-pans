import { DRAWS, GAPS, THEORIES, TRENDS, TESTS, type Trend } from '../sample-synthesis/wren'

// Step 2 on the homepage. Rachel, 2026-11-30: "We need to intro the synthesis better. Right now it
// looks like decoration." So this is a cut of the real thing, not an illustration: four pieces of the
// /sample-synthesis page (Wren, an invented child), each with a numbered note saying what it is.
// Styled after the app's ReadableSynthesis (Bodoni, ink on paper, oxblood labels, teal codes).
// "Tests to ask for" is the piece that matters most, so it gets the box.

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const when = (d: string) => `${MON[Number(d.slice(5, 7)) - 1]} ${d.slice(0, 4)}`

const STANDS_OUT = [TRENDS[2], TRENDS[0]]
const MISSING = GAPS[1]
const MISSING_WHY = THEORIES[1].why
const ASK = TESTS.slice(0, 3).map((t) => ({
  name: t.name.split(' — ')[0],
  cpt: (t.codes.match(/CPT ([^,·]+)/)?.[1] || '').trim(),
  icd: t.icd.split(' · ')[0],
  changes: t.changes,
}))
const QUESTION = TESTS[2].say
const YEARS = `${DRAWS[0].date.slice(0, 4)}–${DRAWS[DRAWS.length - 1].date.slice(0, 4)}`

const OUT = '#A3242F'
const OK = '#2E6E70'

const CSS = `
.sx{--sx-ink:#16120E;--sx-ox:#7A2233;--sx-rule:#D8CFB8;--sx-pad:clamp(30px,3vw,38px);margin:0;background:#F5F7F6;border-top:2px solid var(--sx-ink);padding:clamp(14px,2.2vw,24px) clamp(14px,2.4vw,26px) clamp(12px,2vw,20px) var(--sx-pad);color:var(--sx-ink);box-shadow:0 30px 60px -44px rgba(22,18,14,.5);position:relative}
.sx p{margin:0}
.sx-top{display:flex;justify-content:space-between;align-items:baseline;gap:4px 14px;flex-wrap:wrap;padding-bottom:10px;border-bottom:1px solid var(--sx-rule)}
.sx-eb{font-family:var(--font-inter);font-size:10.5px;font-weight:600;letter-spacing:.26em;text-transform:uppercase;color:var(--sx-ox)}
.sx-t{font-family:var(--font-display);font-weight:500;font-size:clamp(22px,2.4vw,27px);line-height:1.05;margin-top:4px!important}
.sx-from{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.08em;color:var(--sand-dark)}
.sx-s{position:relative;padding:11px 0;border-bottom:1px solid var(--sx-rule)}
.sx-s:last-child{border-bottom:0;padding-bottom:2px}
@media (max-width:600px){.sx-s:nth-last-child(2){border-bottom:0;padding-bottom:2px}}
.sx-n{position:absolute;left:calc(-1 * var(--sx-pad) + 6px);top:11px;width:19px;height:19px;border-radius:50%;background:var(--teal);color:#fff;font-family:var(--font-mono);font-size:10.5px;font-weight:600;display:grid;place-items:center;line-height:1}
.sx-h{font-family:var(--font-inter);font-size:10.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--sx-ox);padding-top:3px}
.sx-note{font-family:var(--font-display);font-style:italic;font-size:14px;line-height:1.3;color:var(--teal);margin:2px 0 8px!important}
.sx-labs{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.sx-ln{font-size:13px;font-weight:600;line-height:1.3}
.sx-lab svg{display:block;width:100%;height:28px;margin:4px 0 3px;overflow:visible}
.sx-v{font-family:var(--font-mono);font-size:10.5px;color:var(--ink-soft);letter-spacing:.02em;line-height:1.45}
.sx-st{font-family:var(--font-inter);font-size:9.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin-top:3px!important;line-height:1.35}
.sx-miss{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.sx-miss b{font-family:var(--font-display);font-weight:600;font-size:16.5px;line-height:1.2}
.sx-tag{font-family:var(--font-inter);font-size:9.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:${OUT};border:1px solid ${OUT};padding:2px 7px}
.sx-why{font-size:13.5px;line-height:1.45;color:#3a342c;margin-top:4px!important}
.sx-ask{background:#fff;border:1px solid var(--teal);border-left:4px solid var(--teal);padding:2px 12px 4px}
.sx-ask ul{list-style:none;margin:0;padding:0}
.sx-ask li{padding:8px 0;border-bottom:1px solid #E1D9C6}
.sx-ask li:last-child{border-bottom:0}
.sx-tn{font-family:var(--font-display);font-weight:600;font-size:16.5px;line-height:1.2}
.sx-code{font-family:var(--font-mono);font-size:11px;font-weight:600;color:var(--teal);letter-spacing:.02em;margin-top:4px!important;display:flex;flex-wrap:wrap;gap:4px 6px}
.sx-code span{background:#EEF4F3;padding:1px 6px}
.sx-ch{font-size:13px;line-height:1.4;color:#4A423A;margin-top:5px!important}
@media (max-width:600px){.sx-vals,.sx-more,.sx-from,.sx-ask4{display:none}.sx-ask li:nth-child(2){border-bottom:0}}
.sx-q{font-family:var(--font-display);font-style:italic;font-size:16px;line-height:1.4;color:#2E4A44;background:#EEF4F3;border-left:3px solid var(--teal);padding:7px 11px;margin-top:6px!important}
`

function Spark({ t, color }: { t: Trend; color: string }) {
  const max = Math.max(t.hi, ...t.points.map((p) => p.v)) * 1.12
  const xy = t.points.map((p, i) => [4 + (i * 112) / Math.max(1, t.points.length - 1), 27 - (p.v / max) * 25])
  const yHi = 27 - (t.hi / max) * 25
  return (
    <svg viewBox="0 0 120 30" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" x2="120" y1={yHi} y2={yHi} stroke="#B9B0A0" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <polyline points={xy.map((p) => p.join(',')).join(' ')} fill="none" stroke="#16120E" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === xy.length - 1 ? 3 : 2.2} fill={i === xy.length - 1 ? color : '#16120E'} />)}
    </svg>
  )
}

export default function SynthesisPreview() {
  return (
    <figure className="sx" aria-label="Part of a sample Synthesis for a fictional child, with notes">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sx-top">
        <div>
          <p className="sx-eb">Sample &mdash; fictional child</p>
          <p className="sx-t">Wren&rsquo;s Synthesis</p>
        </div>
        <p className="sx-from">{DRAWS.length} lab draws &middot; {YEARS}</p>
      </div>

      <div className="sx-s">
        <span className="sx-n" aria-hidden="true">1</span>
        <p className="sx-h">What stands out</p>
        <p className="sx-note">Every date lined up, so you see the trend.</p>
        <div className="sx-labs">
          {STANDS_OUT.map((t) => {
            const out = t.status !== 'back_in_range'
            const c = out ? OUT : OK
            return (
              <div key={t.name} className="sx-lab">
                <p className="sx-ln">{t.name.replace(' (strep antibody)', '')}</p>
                <Spark t={t} color={c} />
                <p className="sx-v sx-vals">{t.points.map((p) => p.v).join(' → ')}</p>
                <p className="sx-v">{when(t.points[0].date)} &rarr; {when(t.points[t.points.length - 1].date)}</p>
                <p className="sx-st" style={{ color: c }}>{out ? 'Now out of range' : 'Back in range'}</p>
              </div>
            )
          })}
        </div>
      </div>

      <div className="sx-s">
        <span className="sx-n" aria-hidden="true">2</span>
        <p className="sx-h">What&rsquo;s missing</p>
        <p className="sx-note">A test that was never run isn&rsquo;t a normal result.</p>
        <p className="sx-miss"><b>{MISSING.what}</b><span className="sx-tag">Never done</span></p>
        <p className="sx-why">{MISSING_WHY}</p>
      </div>

      <div className="sx-s">
        <span className="sx-n" aria-hidden="true">3</span>
        <p className="sx-h">Tests to ask for</p>
        <p className="sx-note">With codes, why it matters, and what to say if they say no.</p>
        <div className="sx-ask">
          <ul>
            {ASK.map((t, i) => (
              <li key={t.name} className={i === 2 ? 'sx-more' : undefined}>
                <p className="sx-tn">{t.name}</p>
                <p className="sx-code"><span>CPT {t.cpt}</span><span>ICD-10 {t.icd}</span></p>
                {i === 0 && <p className="sx-ch">{t.changes}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sx-s sx-ask4">
        <span className="sx-n" aria-hidden="true">4</span>
        <p className="sx-h">Questions for her doctor</p>
        <p className="sx-q">{QUESTION}</p>
      </div>
    </figure>
  )
}
