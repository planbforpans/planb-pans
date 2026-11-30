// The extra research Rachel does beyond the core packet, drawn as sample
// sheets for the invented child Wren, plus the de-identified "range of the
// work" strip. FOUND lines describe the kind of thing found, never a child.

import { Note, Sheet, Stamp } from './Packet'
import { COUNTS, ENV, ENV_LEVEL, FOUND, IEP, MEDS, MED_LEVEL, RESEARCH_Q, SCHOOL_LETTER } from './packet-data'

function ResearchNotes() {
  return (
    <Sheet id="research" title="Research Notes" sub="The questions her case raised. Looked up before the call; the open ones chased down after it.">
      <Note>I read the studies so you don’t have to.</Note>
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
      <Stamp>Never stop a medication on your own</Stamp>
      {MEDS.map((m) => (
        <section key={m.med} className="cr-med">
          <p className="cr-med-h"><b>{m.med}</b><span>{m.meta}</span></p>
          {m.checks.map((c) => (
            <div key={c.with} className={`cr-med-r ${c.level}`}>
              <span className="cr-med-x">× {c.with}</span>
              <span className="cr-med-l">{MED_LEVEL[c.level]}</span>
              <span className="cr-med-n">{c.level === 'ask' ? <mark className="cr-hl">{c.note}</mark> : c.note}</span>
            </div>
          ))}
        </section>
      ))}
    </Sheet>
  )
}

function Environment() {
  return (
    <Sheet id="environment" title="The Environment Around Your Home" sub="What is near the house and in it, read for this child. All places here are invented.">
      <div className="cr-env-map" aria-hidden="true">
        <span className="cr-env-ring r3" /><span className="cr-env-ring r2" /><span className="cr-env-ring r1" />
        <span className="cr-env-home">⌂</span>
        <span className="cr-env-pin farm">Orchards</span>
        <span className="cr-env-pin smoke">Wood smoke</span>
        <span className="cr-env-pin water">City water</span>
        <span className="cr-env-k">1 mile</span>
      </div>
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
      <Stamp tone="teal">Ready for the meeting</Stamp>
      <div className="cr-iep">
        <div className="cr-iep-h"><span>What her pattern shows</span><span>What to ask for</span></div>
        {IEP.map((r, i) => (
          <div key={r.pattern}>
            <span>{r.pattern}</span>
            <span>{i === 0 ? <mark className="cr-hl">{r.ask}</mark> : r.ask}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function School() {
  return (
    <Sheet id="school" title="Letter to the School" sub="For the teacher and the nurse. Short, warm, and specific.">
      <Note>Teachers see her more hours than we do. Make them allies.</Note>
      <pre className="cr-pre">{SCHOOL_LETTER}</pre>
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
.cr-rq > div { display: grid; gap: 3px; padding: 10px 12px; border: 1px solid var(--sand); font-size: 13px; }
.cr-rq > div.b { box-shadow: inset 3px 0 0 var(--teal); }
.cr-rq > div.a { box-shadow: inset 3px 0 0 #6B46C1; }
.cr-rq-w { margin: 0; font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); }
.cr-rq > div.a .cr-rq-w { color: #6B46C1; }
.cr-rq b { font-size: 14px; }
.cr-rq span { color: var(--ink-soft); }
.cr-rq em { font-style: normal; font-family: var(--font-mono); font-size: 10.5px; color: var(--sand-dark); }
.cr-med { border-top: 1px solid var(--ink); padding: 10px 0 4px; }
.cr-med-h { margin: 0 0 6px; display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; align-items: baseline; }
.cr-med-h b { font-size: 15px; }
.cr-med-h span { font-family: var(--font-mono); font-size: 10.5px; color: var(--sand-dark); }
.cr-med-r { display: grid; grid-template-columns: minmax(110px, .9fr) auto; gap: 2px 10px; padding: 7px 0 7px 12px; margin-bottom: 6px; font-size: 13px; }
.cr-med-r.ask { box-shadow: inset 3px 0 0 #A3242F; } .cr-med-r.watch { box-shadow: inset 3px 0 0 #B7791F; } .cr-med-r.ok { box-shadow: inset 3px 0 0 #2E6E70; }
.cr-med-r.ask .cr-med-l { color: #A3242F; } .cr-med-r.watch .cr-med-l { color: #B7791F; } .cr-med-r.ok .cr-med-l { color: #2E6E70; }
.cr-med-x { font-weight: 600; }
.cr-med-l { font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; justify-self: end; }
.cr-med-n { grid-column: 1 / -1; color: var(--ink-soft); }
.cr-env-map { position: relative; height: 150px; margin: 0 0 12px; background: radial-gradient(circle at 50% 50%, rgba(46,110,112,.06), transparent 70%), repeating-linear-gradient(0deg, transparent 0 23px, rgba(31,107,107,.06) 23px 24px), repeating-linear-gradient(90deg, transparent 0 23px, rgba(31,107,107,.06) 23px 24px); border: 1px solid var(--sand); overflow: hidden; }
.cr-env-ring { position: absolute; left: 50%; top: 50%; border: 1px dashed var(--teal); border-radius: 50%; transform: translate(-50%, -50%); }
.cr-env-ring.r1 { width: 60px; height: 60px; } .cr-env-ring.r2 { width: 130px; height: 130px; opacity: .6; } .cr-env-ring.r3 { width: 220px; height: 220px; opacity: .35; }
.cr-env-home { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -55%); font-size: 22px; color: var(--ink); }
.cr-env-pin { position: absolute; font-family: var(--font-mono); font-size: 10px; letter-spacing: .06em; text-transform: uppercase; padding: 2px 6px; background: #fff; border: 1px solid currentColor; }
.cr-env-pin::before { content: ''; position: absolute; width: 7px; height: 7px; border-radius: 50%; background: currentColor; left: -11px; top: 50%; transform: translateY(-50%); }
.cr-env-pin.farm { color: #B7791F; left: 72%; top: 34%; }
.cr-env-pin.smoke { color: var(--sand-dark); left: 18%; top: 22%; }
.cr-env-pin.water { color: #2B6CB0; left: 24%; top: 70%; }
.cr-env-k { position: absolute; right: 8px; bottom: 6px; font-family: var(--font-mono); font-size: 9px; color: var(--sand-dark); }
.cr-env { display: grid; gap: 8px; }
.cr-env > div { display: grid; gap: 2px; padding: 8px 10px; border: 1px solid var(--sand); font-size: 13px; }
.cr-env > div.look { box-shadow: inset 3px 0 0 #B7791F; } .cr-env > div.fine { box-shadow: inset 3px 0 0 var(--teal); } .cr-env > div.past { box-shadow: inset 3px 0 0 var(--sand-dark); }
.cr-env p { margin: 0; display: flex; justify-content: space-between; gap: 8px; }
.cr-env-l { font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: var(--sand-dark); }
.cr-env-v { font-family: var(--font-mono); font-size: 11px; color: var(--ink); }
.cr-env > div > span:last-child { color: var(--ink-soft); }
.cr-iep { border: 1px solid var(--sand); font-size: 13px; }
.cr-iep > div { display: grid; grid-template-columns: 1fr 1.3fr; gap: 12px; padding: 8px 10px; border-top: 1px solid var(--sand); }
.cr-iep > div:first-child { border-top: 0; }
.cr-iep-h { font-family: var(--font-mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); background: var(--cream-light); }
.cr-iep > div:not(.cr-iep-h) span:first-child { color: var(--ink-soft); }

.cr-found { display: grid; grid-template-columns: minmax(0, .7fr) minmax(0, 2fr); gap: clamp(24px, 4vw, 56px); align-items: start; }
.cr-counts { display: grid; gap: 1px; background: var(--sand); border: 1px solid var(--sand); }
.cr-counts p { margin: 0; background: #fff; padding: 16px 18px; display: grid; }
.cr-counts b { font-family: var(--font-display); font-weight: 400; font-size: clamp(36px, 4vw, 52px); line-height: 1; color: var(--teal); }
.cr-counts span { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); margin-top: 6px; }
.cr-counts p.wide b { font-size: clamp(26px, 2.6vw, 32px); line-height: 1.1; }
.cr-counts p.wide span { text-transform: none; letter-spacing: .02em; font-size: 13px; line-height: 1.45; color: var(--ink-soft); }
.cr-found-l { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: var(--sand); border: 1px solid var(--sand); }
.cr-found-l li { background: #fff; padding: 16px 18px; display: grid; gap: 4px; font-size: var(--t-body); line-height: 1.45; position: relative; }
.cr-found-v { font-family: var(--f-hand), cursive; font-size: 22px; line-height: 1; color: var(--ember); transform: rotate(-2deg); transform-origin: left; display: inline-block; }
@media (prefers-reduced-motion: no-preference) {
  .cr-found-l li { opacity: 0; animation: crRise .6s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); transform: translateY(8px); }
}
@media (max-width: 820px) { .cr-found { grid-template-columns: 1fr; } .cr-counts { grid-template-columns: repeat(2, minmax(0, 1fr)); } .cr-counts p.wide { grid-column: 1 / -1; } .cr-counts p { padding: 12px; } .cr-counts span { font-size: 10px; letter-spacing: .06em; } }
@media (max-width: 560px) { .cr-found-l { grid-template-columns: 1fr; } .cr-iep > div { grid-template-columns: 1fr; gap: 3px; } .cr-iep-h span:last-child { display: none; } }
`
