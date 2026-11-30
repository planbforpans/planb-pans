// The extra research Rachel does beyond the core packet, drawn as sample
// sheets for the invented child Wren, plus the de-identified "range of the
// work" strip. FOUND lines describe the kind of thing found, never a child.
// Same document palette as Packet.tsx: no stamps, no handwriting, no highlighter.

import { Note, Sheet } from './Packet'
import { COUNTS, ENV, ENV_LEVEL, FOUND, IEP, MEDS, MED_LEVEL, RESEARCH_Q, SCHOOL_LETTER } from './packet-data'

function ResearchNotes() {
  return (
    <Sheet id="research" title="Research Notes" sub="The questions her case raised. Looked up before the call; the open ones chased down after it.">
      <div className="cr-rq">
        {RESEARCH_Q.map((r) => (
          <div key={r.q} className={r.when === 'Before' ? 'b' : 'a'}>
            <p className="cr-rq-w">{r.when} the call</p>
            <b>{r.q}</b>
            <span>{r.found}</span>
            <em>{r.src}</em>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function Meds() {
  return (
    <Sheet id="meds" title="Medication Research" sub="Every current medication, checked against everything else she takes. Questions for her prescriber, never changes to make alone.">
      <p className="cr-red">Never stop or change a medication on your own. Bring these questions to the prescriber.</p>
      {MEDS.map((m) => (
        <section key={m.med} className="cr-med">
          <p className="cr-med-h"><b>{m.med}</b><span>{m.meta}</span></p>
          {m.checks.map((c) => (
            <div key={c.with} className={`cr-med-r ${c.level}`}>
              <span className="cr-med-x">&times; {c.with}</span>
              <span className="cr-med-l">{MED_LEVEL[c.level]}</span>
              <span className="cr-med-n">{c.note}</span>
            </div>
          ))}
        </section>
      ))}
    </Sheet>
  )
}

function EnvMap() {
  return (
    <svg className="cr-env-map" viewBox="0 0 400 150" role="img" aria-label="A drawn map: the house at the center, rings at a quarter, half and one mile, orchards to the east, wood smoke and city water">
      {[24, 50, 82].map((r) => <circle key={r} cx="200" cy="75" r={r} className="ring" />)}
      <path d="M190 80 v-10 l10 -8 l10 8 v10 z" className="house" />
      <path d="M197 80 v-6 h6 v6" className="house" />
      {[[288, 46], [300, 52], [312, 46], [296, 40], [306, 58]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" className="tree" />)}
      <text x="322" y="50" className="lbl">Orchards</text>
      <path d="M96 40 q6 -8 0 -14 q-6 -6 0 -12" className="smoke" />
      <path d="M106 42 q6 -8 0 -14 q-6 -6 0 -12" className="smoke" />
      <text x="62" y="58" className="lbl">Wood smoke</text>
      <path d="M118 118 h40 M118 124 h40" className="water" />
      <text x="70" y="124" className="lbl">City water</text>
      <text x="390" y="142" textAnchor="end" className="k">rings: ¼ · ½ · 1 mile</text>
    </svg>
  )
}

function Environment() {
  return (
    <Sheet id="environment" title="The Environment Around Your Home" sub="What is near the house and in it, read for this child. All places here are invented.">
      <EnvMap />
      <Note>Is spring harder? The tracker will tell us.</Note>
      <div className="cr-env">
        {ENV.map((e) => (
          <div key={e.k} className={e.level}>
            <p><b>{e.k}</b><span className="cr-env-l">{ENV_LEVEL[e.level]}</span></p>
            <span className="cr-env-v">{e.v}</span>
            <span>{e.read}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function Iep() {
  return (
    <Sheet id="iep" title="IEP / 504 Accommodations" sub="Each request is tied to something the tracker shows. Bring this to the school meeting.">
      <div className="cr-iep">
        <div className="cr-iep-h"><span>What her pattern shows</span><span>What to ask for</span></div>
        {IEP.map((r) => (
          <div key={r.pattern}>
            <span>{r.pattern}</span>
            <span>{r.ask}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function School() {
  return (
    <Sheet id="school" title="Letter to the School" sub="For the teacher and the nurse. Short, warm, and specific.">
      <pre className="cr-pre">{SCHOOL_LETTER}</pre>
      <Note>Teachers see her more hours of the day than we do. Bring them onto the team.</Note>
    </Sheet>
  )
}

export const EXTRA_SHEETS: Record<string, () => JSX.Element> = {
  research: ResearchNotes, meds: Meds, environment: Environment, iep: Iep, school: School,
}

export function FoundStrip() {
  return (
    <div className="cr-found">
      <div className="cr-counts">
        {COUNTS.map((c) => (
          <p key={c.k} className={c.wide ? 'wide' : undefined}><b>{c.n}</b><span>{c.k}</span></p>
        ))}
      </div>
      <ul className="cr-found-l">
        {FOUND.map((f, i) => (
          <li key={f.line} style={{ ['--d' as string]: `${i * 50}ms` }}>
            <span className="cr-found-v">{f.verb}</span>
            <span>{f.line}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const RESEARCH_CSS = `
.cr-rq { display: grid; gap: 10px; }
.cr-rq > div { display: grid; gap: 3px; padding: 2px 0 2px 12px; border-inline-start: 2px solid var(--teal); font-size: 13px; }
.cr-rq > div.a { border-inline-start-color: var(--ink); }
.cr-rq-w { margin: 0; font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); }
.cr-rq > div.a .cr-rq-w { color: var(--ink); }
.cr-rq b { font-family: var(--font-display); font-weight: 400; font-size: 17px; line-height: 1.25; }
.cr-rq span { color: var(--ink-soft); }
.cr-rq em { font-style: normal; font-family: var(--font-mono); font-size: 10.5px; color: var(--sand-dark); }
.cr-med { border-top: 1px solid var(--ink); padding: 10px 0 4px; }
.cr-med-h { margin: 0 0 6px; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline; }
.cr-med-h b { font-family: var(--font-display); font-weight: 400; font-size: 18px; }
.cr-med-h span { font-family: var(--font-mono); font-size: 10.5px; color: var(--sand-dark); }
.cr-med-r { display: grid; grid-template-columns: minmax(110px, .9fr) auto; gap: 2px 10px; padding: 6px 0 6px 12px; margin-bottom: 4px; font-size: 13px; border-inline-start: 2px solid var(--sand); }
.cr-med-r.ask { border-inline-start-color: var(--signal); }
.cr-med-r.ask .cr-med-l { color: var(--signal); } .cr-med-r.watch .cr-med-l { color: var(--ink); } .cr-med-r.ok .cr-med-l { color: var(--teal); }
.cr-med-x { font-weight: 600; }
.cr-med-l { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; justify-self: end; }
.cr-med-n { grid-column: 1 / -1; color: var(--ink-soft); }
.cr-env-map { display: block; width: 100%; height: auto; margin: 0 0 6px; background: #fff; border: 1px solid var(--sand); }
.cr-env-map .ring { fill: none; stroke: var(--teal); stroke-width: 1; stroke-dasharray: 2 4; }
.cr-env-map .house { fill: #FFFEFB; stroke: var(--ink); stroke-width: 1.2; stroke-linejoin: round; }
.cr-env-map .tree { fill: none; stroke: var(--ink); stroke-width: 1; }
.cr-env-map .smoke, .cr-env-map .water { fill: none; stroke: var(--sand-dark); stroke-width: 1.2; stroke-linecap: round; }
.cr-env-map .lbl { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; fill: var(--ink-soft); }
.cr-env-map .k { font-family: var(--font-mono); font-size: 8.5px; fill: var(--sand-dark); }
.cr-env { display: grid; gap: 0; }
.cr-env > div { display: grid; gap: 2px; padding: 8px 0; border-top: 1px solid var(--sand); font-size: 13px; }
.cr-env p { margin: 0; display: flex; justify-content: space-between; gap: 8px; }
.cr-env-l { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--sand-dark); }
.cr-env > div.look .cr-env-l { color: var(--teal); }
.cr-env-v { font-family: var(--font-mono); font-size: 11px; color: var(--ink); }
.cr-env > div > span:last-child { color: var(--ink-soft); }
.cr-iep { border: 1px solid var(--sand); font-size: 13px; background: #fff; }
.cr-iep > div { display: grid; grid-template-columns: 1fr 1.3fr; gap: 12px; padding: 8px 10px; border-top: 1px solid var(--sand); }
.cr-iep > div:first-child { border-top: 0; }
.cr-iep-h { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); background: var(--cream-light); }
.cr-iep > div:not(.cr-iep-h) span:first-child { color: var(--ink-soft); }

.cr-found { display: grid; grid-template-columns: minmax(0, .7fr) minmax(0, 2fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
.cr-counts { display: grid; gap: 0; border-top: 1px solid var(--ink); }
.cr-counts p { margin: 0; padding: 14px 0; display: grid; border-bottom: 1px solid var(--sand); }
.cr-counts b { font-family: var(--font-display); font-weight: 400; font-size: clamp(34px, 3.6vw, 46px); line-height: 1; color: var(--ink); }
.cr-counts span { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); margin-top: 6px; }
.cr-counts p.wide b { font-size: clamp(24px, 2.4vw, 30px); line-height: 1.1; }
.cr-counts p.wide span { text-transform: none; letter-spacing: .02em; font-size: 13px; line-height: 1.45; color: var(--ink-soft); }
.cr-found-l { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(20px, 3vw, 40px); border-top: 1px solid var(--ink); }
.cr-found-l li { padding: 14px 0; border-bottom: 1px solid var(--sand); display: grid; gap: 4px; font-size: var(--t-body); line-height: 1.45; }
.cr-found-v { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .16em; text-transform: uppercase; color: var(--teal); }
@media (prefers-reduced-motion: no-preference) {
  .cr-found-l li { opacity: 0; animation: crFadeIn .6s ease forwards; animation-delay: var(--d, 0ms); }
}
@media (max-width: 820px) { .cr-found { grid-template-columns: 1fr; } .cr-counts { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 16px; } .cr-counts p.wide { grid-column: 1 / -1; } .cr-counts span { font-size: 10px; letter-spacing: .06em; } }
@media (max-width: 560px) { .cr-found-l { grid-template-columns: 1fr; } .cr-iep > div { grid-template-columns: 1fr; gap: 3px; } .cr-iep-h span:last-child { display: none; } }
`
