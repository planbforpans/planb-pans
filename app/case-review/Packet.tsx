// The Case Review packet, drawn as quiet document pages. The same sheets render as small
// thumbnails on /case-review and full size on /case-review/sample.
// Every sheet is the invented child "Wren" (see packet-data.ts) and says so.
//
// 2026-11-30 (Rachel: "The Case Review looks a little cheesy. Mine don't look like that."): the rubber stamps,
// handwritten margin notes, yellow highlighter, purple chips and tilted paper are gone. The sheets now follow her
// real deliverables: a plain header, a serif title, letter-spaced teal section heads over a teal rule, ☐ checklists,
// a red box only for the one non-negotiable, the Decision Tree's dark trunk and branch cards, and the doctor letter
// as a typed block. Paper, ink, teal, and the signal red used sparingly.

import {
  ACTION_SECTIONS, CALL_DATE, DOCS, FOLLOW, GAPS, GAP_STATES, KID, LETTER, MAP, ORDER_TESTS, RECORDS_EMAIL,
  STORY, TREE_BRANCHES, TREE_TABLE, TREE_TRUNK, UNFINISHED, VERDICTS, WHO, EXTRA_DOCS, type DocId, type ExtraId,
} from './packet-data'
import type { Kind } from '../sample-synthesis/wren'

const SAMPLE = 'Sample · fictional child'

export type AnyId = DocId | ExtraId
export type DocMeta = { id: AnyId; title: string; pages: string; what: string }
const ALL_DOCS: DocMeta[] = [...DOCS, ...EXTRA_DOCS]

// One teal, one warm red, ink and grey. Wren's shared data carries a wider palette for the Synthesis; the packet
// pages stay in the document palette.
const KIND_TONE: Record<Kind, string> = {
  exposure: 'var(--sand-dark)', illness: 'var(--signal)', behavior: 'var(--ink-soft)', treatment: 'var(--teal)', test: 'var(--teal-deep)', turn: 'var(--ink)',
}
const KIND_LABEL: Record<Kind, string> = { exposure: 'Exposure', illness: 'Illness', behavior: 'Behavior', treatment: 'Treatment', test: 'Test', turn: 'Turning point' }
const GAP_TONE: Record<string, string> = { never: 'var(--signal)', ordered: 'var(--ink)', unread: 'var(--teal-deep)', parent: 'var(--sand-dark)', stale: 'var(--teal)' }

// Rachel's note, the way her real packets carry one: a ruled aside, plain type.
export function Note({ children }: { children: React.ReactNode }) {
  return <aside className="cr-note"><span>Rachel&rsquo;s note</span>{children}</aside>
}
// A flat label, never a rubber stamp.
export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="cr-tag">{children}</span>
}
function H({ children }: { children: React.ReactNode }) {
  return <p className="cr-h">{children}</p>
}

function TreeSvg() {
  const B = [
    { x: 100, l: 'Rage after illness', c: [['40', 'Carrier'], ['100', 'Myco'], ['160', 'Antibody']] },
    { x: 300, l: 'Evening meltdowns', c: [['265', 'Sugar dips'], ['335', 'Iron']] },
    { x: 500, l: 'Slow creep', c: [['465', 'Tonsils'], ['535', 'Zinc']] },
  ]
  let k = 0
  return (
    <svg className="cr-treesvg" viewBox="0 0 600 190" role="img" aria-label="Decision tree: what you see, three branches, and the causes each one decides between">
      <rect x="215" y="4" width="170" height="30" className="cr-ts-trunk" />
      <text x="300" y="24" textAnchor="middle" className="cr-ts-tt">What you see</text>
      {B.map((b, bi) => (
        <g key={b.l}>
          <path d={`M300 34 V50 H${b.x} V66`} pathLength={1} className="cr-ts-line" style={{ ['--d' as string]: `${150 + bi * 150}ms` }} />
          <rect x={b.x - 78} y="66" width="156" height="28" className="cr-ts-branch cr-ts-fade" style={{ ['--d' as string]: `${450 + bi * 150}ms` }} />
          <text x={b.x} y="85" textAnchor="middle" className="cr-ts-bt cr-ts-fade" style={{ ['--d' as string]: `${450 + bi * 150}ms` }}>{b.l}</text>
          {b.c.map(([cx, cl]) => {
            const d = 900 + k++ * 90
            return (
              <g key={cl}>
                <path d={`M${b.x} 94 V110 H${cx} V128`} pathLength={1} className="cr-ts-line thin" style={{ ['--d' as string]: `${d - 150}ms` }} />
                <circle cx={cx} cy="134" r="5" className="cr-ts-dot cr-ts-fade" style={{ ['--d' as string]: `${d}ms` }} />
                <text x={cx} y="158" textAnchor="middle" className="cr-ts-ct cr-ts-fade" style={{ ['--d' as string]: `${d}ms` }}>{cl}</text>
                <text x={cx} y="174" textAnchor="middle" className="cr-ts-ct2 cr-ts-fade" style={{ ['--d' as string]: `${d}ms` }}>yes / no</text>
              </g>
            )
          })}
        </g>
      ))}
    </svg>
  )
}

function TimelineSvg() {
  const n = STORY.length
  const x = (i: number) => 22 + i * (556 / (n - 1))
  return (
    <svg className="cr-tlsvg" viewBox="0 0 600 110" role="img" aria-label="Wren's timeline from pregnancy to now, as a ruled line with events">
      <path d="M8 55 H592" pathLength={1} className="cr-tls-line" />
      {STORY.map((e, i) => {
        const up = i % 2 === 0
        const key = e.what.startsWith('Croup')
        return (
          <g key={e.when + e.what} className="cr-ts-fade" style={{ ['--d' as string]: `${300 + i * 60}ms` }}>
            <line x1={x(i)} x2={x(i)} y1={up ? 41 : 55} y2={up ? 55 : 69} stroke="var(--sand-dark)" strokeWidth="1" />
            <circle cx={x(i)} cy="55" r={key ? 5.5 : 4} fill={KIND_TONE[e.kind]} stroke="#fff" strokeWidth="1.5" />
            {key && <circle cx={x(i)} cy="55" r="10" fill="none" stroke="var(--signal)" strokeWidth="1" />}
            <text x={x(i)} y={up ? 33 : 84} textAnchor="middle" className="cr-tls-t">{e.when.replace('Pregnancy', 'Preg.')}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function Sheet({ id, title, sub, children }: { id: AnyId; title: string; sub?: string; children: React.ReactNode }) {
  const doc = ALL_DOCS.find((d) => d.id === id)!
  const total = doc.pages.match(/^(\d+)/)?.[1]
  return (
    <article className="cr-sheet" data-doc={id}>
      <header className="cr-sh-top">
        <span>Plan B for PANS &middot; Case Review</span>
        <span className="cr-sh-sample">{SAMPLE}</span>
      </header>
      <p className="cr-sh-k">{KID.name}, {KID.age} &middot; {doc.pages}</p>
      <h3 className="cr-sh-t">{title}</h3>
      {sub && <p className="cr-sh-sub">{sub}</p>}
      {children}
      <footer className="cr-sh-foot">
        <span>Education, not medical advice. Her own doctors decide what is tested and treated.</span>
        {total && <span>Page 1 of {total}</span>}
      </footer>
    </article>
  )
}

function Actions() {
  return (
    <Sheet id="actions" title={`${KID.name} — Action Items`} sub={`From the call with Rachel · ${CALL_DATE} · one thing at a time; items 1–4 are this week`}>
      <div className="cr-act">
        {ACTION_SECTIONS.map((s) => (
          <section key={s.n} className="cr-act-s">
            <H>{s.n} &middot; {s.h}</H>
            <ul className="cr-chk">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            {s.red && <p className="cr-red">{s.red}</p>}
          </section>
        ))}
      </div>
    </Sheet>
  )
}

function Tree() {
  const tones = ['var(--teal)', 'var(--ink)', 'var(--sand-dark)']
  return (
    <Sheet id="tree" title="The Decision Tree" sub="Starts from what you see at home, not from a lab value. Each branch names the one test that tells the causes apart, and what you do if it’s yes and if it’s no.">
      <TreeSvg />
      <div className="cr-trunk">
        <p className="cr-mini">The trunk &middot; the sentence that opens the door</p>
        <p>{TREE_TRUNK}</p>
      </div>
      {TREE_BRANCHES.map((b, bi) => (
        <section key={b.see} className="cr-branch" style={{ ['--c' as string]: tones[bi] }}>
          <H>Branch {bi + 1} &middot; what you see</H>
          <p className="cr-branch-see">{b.see}</p>
          <p className="cr-branch-first"><i>Notice first</i> {b.first}</p>
          <div className="cr-causes">
            {b.causes.map((c) => (
              <div key={c.name} className="cr-cause">
                <p className="cr-cause-n">{c.name}</p>
                <p><i>Looks like</i> {c.looks}</p>
                <p className="cr-cause-t"><i>Deciding test</i> {c.test}</p>
                <p className="cr-then"><i>If yes</i> {c.yes}</p>
                <p className="cr-then"><i>If no</i> {c.no}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="cr-branch">
        <H>The unfinished experiments</H>
        <p className="cr-branch-first" style={{ marginTop: 6 }}>Things that helped once and were dropped without a recorded outcome.</p>
        <div className="cr-unf">
          {UNFINISHED.map((u) => (
            <div key={u.what}><b>{u.what}</b><span>{u.result}</span><em>{u.gap}</em></div>
          ))}
        </div>
      </section>
      <H>Every test, and the branch it decides</H>
      <div className="cr-tbl cr-tbl3">
        <div className="cr-tbl-h"><span>Test</span><span>Decides</span><span>If abnormal</span></div>
        {TREE_TABLE.map((r) => <div key={r[0]}>{r.map((c) => <span key={c}>{c}</span>)}</div>)}
      </div>
      <p className="cr-companion">Companion pages: Action Items &middot; Birth-to-Now Timeline</p>
    </Sheet>
  )
}

function Tests() {
  return (
    <Sheet id="tests" title="Tests to Order" sub="One draw. Codes for the requisition, the finding in her own record that justifies each one, and what to say when a doctor pushes back.">
      <p className="cr-red">Specimen handling: zinc in a royal-blue trace-element tube, spun promptly. Morning draw, water only since bedtime.</p>
      {ORDER_TESTS.map((t, i) => (
        <section key={t.name} className="cr-test">
          <p className="cr-test-n"><b>{i + 1}</b> {t.name}{i === 0 && <Tag>Order first</Tag>}{i === 3 && <Tag>Ordered, never drawn</Tag>}</p>
          <p className="cr-codes">{t.cpt.split(' · ').map((c) => <span key={c}>{c}</span>)}<span className="icd">ICD-10 {t.icd}</span></p>
          <p><i>Why her</i> {t.why}</p>
          <p><i>What it changes</i> {t.changes}</p>
          <div className="cr-push">
            <p className="they"><i>If they say</i> {t.ifTheySay}</p>
            <p className="you"><i>You say</i> {t.youSay}</p>
          </div>
        </section>
      ))}
    </Sheet>
  )
}

function Letter() {
  return (
    <Sheet id="letter" title="Letter to the Doctor" sub="Copy and paste into the portal. Gentle and curious on purpose: doctors lean in when they’re asked for advice.">
      <pre className="cr-pre">{LETTER}</pre>
      <Note>Asking for advice opens doors. Prodding closes them.</Note>
    </Sheet>
  )
}

function Timeline() {
  return (
    <Sheet id="timeline" title="Birth to Now" sub="One story, in order. Dated where the record dates it; ≈ where it came from your memory.">
      <TimelineSvg />
      <Note>The steroid, then her worst stretch two weeks later. Tell every prescriber.</Note>
      <ol className="cr-tl">
        {STORY.map((e) => (
          <li key={e.when + e.what} style={{ ['--c' as string]: KIND_TONE[e.kind] }}>
            <span className="cr-tl-w">{e.approx ? '≈ ' : ''}{e.when} <span className="cr-tl-k">{KIND_LABEL[e.kind]}</span></span>
            <b>{e.what}</b>
            {e.after && <span className="cr-tl-a">{e.after}</span>}
          </li>
        ))}
      </ol>
    </Sheet>
  )
}

function Missing() {
  return (
    <Sheet id="missing" title="What’s Missing, and Why" sub="There are five reasons a result can be missing. Only one of them means “order it.”">
      <div className="cr-five">
        {Object.entries(GAP_STATES).map(([k, s]) => (
          <p key={k} style={{ ['--c' as string]: GAP_TONE[k] }}><b>{s.label}</b><span>{s.verb}</span></p>
        ))}
      </div>
      <H>Her gaps</H>
      <div className="cr-gaps">
        {GAPS.map((g) => (
          <div key={g.what} style={{ ['--c' as string]: GAP_TONE[g.state] }}>
            <b>{g.what}</b><span className="cr-gap-s">{GAP_STATES[g.state].label} &rarr; {GAP_STATES[g.state].verb}</span><span>{g.detail}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function WholeMap() {
  return (
    <Sheet id="map" title="The Whole Map" sub="Beyond the standard, for this child: what’s worth it, what waits, and the order. Sequence is the point.">
      <div className="cr-map">
        {MAP.map((m) => (
          <div key={m.name} className={`cr-v-${m.v}`}>
            <p className="cr-map-top"><span className="cr-chip">{VERDICTS[m.v]}</span><span className="cr-step">{m.step}</span></p>
            <b>{m.name}</b>
            <span>{m.why}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function Who() {
  return (
    <Sheet id="who" title="Who to See, and Why" sub="In a real review these are named practitioners and clinics. Here they are described by role.">
      <div className="cr-who">
        {WHO.map((w) => (
          <div key={w.role}><b>{w.role}</b><span>{w.why}</span><em>Bring: {w.bring}</em></div>
        ))}
      </div>
    </Sheet>
  )
}

function Records() {
  return (
    <Sheet id="records" title="Records Request" sub="One per office. It opens in your own email, ready to send.">
      <pre className="cr-pre">{RECORDS_EMAIL}</pre>
    </Sheet>
  )
}

function Follow() {
  return (
    <Sheet id="follow" title="After the Call" sub="You aren’t handed a document and left on your own.">
      <div className="cr-follow">
        {FOLLOW.map((f) => <div key={f.when}><b>{f.when}</b><span>{f.what}</span></div>)}
      </div>
    </Sheet>
  )
}

export const SHEETS: Record<string, () => JSX.Element> = {
  actions: Actions, tree: Tree, tests: Tests, letter: Letter, timeline: Timeline,
  missing: Missing, map: WholeMap, who: Who, records: Records, follow: Follow,
}

export function PacketThumbs({ docs = DOCS, sheets = SHEETS }: { docs?: DocMeta[]; sheets?: Record<string, () => JSX.Element> }) {
  return (
    <div className="cr-thumbs">
      {docs.map((d, i) => {
        const S = sheets[d.id]
        return (
          <a key={d.id} href={`/case-review/sample#${d.id}`} className="cr-thumb" style={{ ['--d' as string]: `${i * 60}ms` }}>
            <div className="cr-thumb-paper" aria-hidden="true">
              <div className="cr-thumb-inner"><S /></div>
            </div>
            <p className="cr-thumb-t">{d.title}<span>{d.pages}</span></p>
            <p className="cr-thumb-d">{d.what}</p>
          </a>
        )
      })}
    </div>
  )
}

const ROWS: Array<[string, string, string]> = [
  ['Time on your child', 'An automated read, drafted in minutes', 'Research before the call, a 90-minute-to-3-hour session, and more research after on the open questions'],
  ['Who does it', 'AI, drafted from what you uploaded', 'Rachel, personally — a parent who walked this road with her own children'],
  ['What gets read', 'The labs you uploaded and your intake answers', 'Everything: every lab, every note, discharge summaries, portal messages, the birth-to-now story, every treatment and what happened after'],
  ['What’s missing', 'Flags gaps in what was uploaded', 'Finds what’s missing and why — never done, ordered but never resulted, unread, remembered with no page, too old — and the right move for each'],
  ['The plan', 'Suggested next steps', 'A Decision Tree built from your child’s behavior, in a real sequence'],
  ['Getting tests ordered', 'Tests to ask about, with codes', 'A tests-to-order sheet with codes, the finding that justifies each one, and the words to use when a doctor pushes back'],
  ['Your doctors', '—', 'Gentle letters written as a team, ready to paste into a portal'],
  ['Who to see', '—', 'Named practitioners and clinics, and why each one fits your child'],
  ['Beyond the standard', '—', 'The whole map — phage, homeopathy, biomagnetism, supplements — and the order to try them in'],
  ['Extra research', '—', 'Medication interactions, the environment around your home, IEP / 504 accommodations and a letter to the school, when your child needs them'],
  ['Talking it through', 'Minta, any time', 'Time with Rachel (about 6 hours of her work in all), follow-up in writing afterward, and Minta with the whole review loaded'],
]

export function Compare() {
  return (
    <div className="cr-cmp">
      <div className="cr-cmp-head">
        <div className="cr-cmp-col">
          <div className="cr-stack cr-stack-1" aria-hidden="true"><i /></div>
          <p className="cr-cmp-name">The free synthesis</p>
          <p className="cr-cmp-tag">An automated read · free</p>
        </div>
        <div className="cr-cmp-col on">
          <div className="cr-stack" aria-hidden="true">{DOCS.map((d) => <i key={d.id} />)}</div>
          <p className="cr-cmp-name">The Case Review</p>
          <p className="cr-cmp-tag">About 6 hours of Rachel’s work · by application</p>
        </div>
      </div>
      {ROWS.map(([k, a, b], i) => (
        <div key={k} className="cr-cmp-row" style={{ ['--d' as string]: `${i * 60}ms` }}>
          <p className="cr-cmp-k">{k}</p>
          <p className={`cr-cmp-a${a === '—' ? ' none' : ''}`}>{a === '—' ? 'Not included' : a}</p>
          <p className="cr-cmp-b">{b}</p>
        </div>
      ))}
    </div>
  )
}

export const PACKET_CSS = `
.cr-sheet { position: relative; overflow: hidden; background: #FFFEFB; color: var(--ink); border: 1px solid var(--sand); padding: 28px 34px 22px; font-size: 14px; line-height: 1.5; box-sizing: border-box; }
.cr-sheet i { font-style: normal; font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); margin-right: 6px; }
.cr-sh-top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 10px; letter-spacing: .18em; text-transform: uppercase; color: var(--teal); padding-bottom: 9px; border-bottom: 2px solid var(--ink); }
.cr-sh-sample { color: var(--ink); }
.cr-sh-k { font-family: var(--font-mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--sand-dark); margin: 16px 0 4px; }
.cr-sh-t { font-family: var(--font-display); font-weight: 400; font-size: 34px; line-height: 1.05; letter-spacing: -.01em; margin: 0 0 6px; }
.cr-sh-sub { font-family: var(--font-display); font-style: italic; color: var(--ink-soft); margin: 0 0 18px; font-size: 16px; line-height: 1.4; max-width: 62ch; }
.cr-sh-foot { display: flex; justify-content: space-between; gap: 6px 14px; flex-wrap: wrap; margin-top: 20px; padding-top: 8px; border-top: 1px solid var(--sand); font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .06em; color: var(--sand-dark); }
.cr-h { margin: 16px 0 7px; padding-bottom: 3px; border-bottom: 2px solid var(--teal); font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); }
.cr-mini { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--teal-light); margin: 0 0 6px; }
.cr-red { border: 1.5px solid var(--signal); background: #FDF6F5; color: var(--ink); padding: 8px 11px; margin: 8px 0 14px; font-size: 13px; font-weight: 600; }
.cr-note { display: block; margin: 12px 0 14px; padding: 2px 0 2px 12px; border-inline-start: 2px solid var(--teal); font-size: 13.5px; line-height: 1.5; color: var(--ink); }
.cr-note span { display: block; font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .16em; text-transform: uppercase; color: var(--teal); margin-bottom: 1px; }
.cr-tag { display: inline-block; vertical-align: 2px; margin-left: 8px; font-family: var(--font-mono); font-size: 9.5px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--teal); border: 1px solid var(--teal); padding: 1px 6px; }
.cr-chk { list-style: none; margin: 0; padding: 0; display: grid; gap: 3px; font-size: 13px; color: var(--ink); }
.cr-chk li { position: relative; padding-left: 20px; }
.cr-chk li::before { content: ''; position: absolute; left: 1px; top: 4px; width: 9px; height: 9px; border: 1px solid var(--teal); }
.cr-act { columns: 2 260px; column-gap: 30px; }
.cr-act-s { break-inside: avoid; margin: 0 0 4px; }
.cr-act-s .cr-h { margin-top: 10px; }
.cr-trunk { background: var(--ink); color: #FFFEFB; padding: 14px 18px; margin: 0 0 4px; }
.cr-trunk p:last-child { margin: 0; font-family: var(--font-display); font-size: 17px; line-height: 1.45; }
.cr-branch { margin: 0 0 10px; }
.cr-branch-see { margin: 0; font-family: var(--font-display); font-size: 19px; line-height: 1.25; }
.cr-branch-first { margin: 3px 0 8px; color: var(--ink-soft); font-size: 13px; }
.cr-causes { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; }
.cr-cause { background: #fff; border: 1px solid var(--sand); border-top: 2px solid var(--c, var(--teal)); padding: 9px 11px; font-size: 12.5px; line-height: 1.45; display: flex; flex-direction: column; }
.cr-cause p { margin: 0 0 3px; }
.cr-cause-n { font-weight: 600; font-size: 13.5px; }
.cr-cause-t { color: var(--teal-deep); font-weight: 600; }
.cr-then { color: var(--ink-soft); }
.cr-cause .cr-then:first-of-type { margin-top: auto; padding-top: 6px; border-top: 1px dotted var(--sand); }
.cr-unf { display: grid; gap: 7px; }
.cr-unf div { display: grid; gap: 1px; border-inline-start: 1px dashed var(--sand-dark); padding-inline-start: 11px; font-size: 13px; }
.cr-unf em { color: var(--ink-soft); }
.cr-tbl { border: 1px solid var(--sand); font-size: 12.5px; background: #fff; }
.cr-tbl > div { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 8px; padding: 6px 10px; border-top: 1px solid var(--sand); }
.cr-tbl > div:first-child { border-top: 0; }
.cr-tbl-h { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); background: var(--cream-light); }
.cr-companion { margin: 12px 0 0; font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; color: var(--sand-dark); }
.cr-test { border-top: 1px solid var(--sand); padding: 12px 0 4px; font-size: 13.5px; }
.cr-test p { margin: 0 0 5px; }
.cr-test-n { font-family: var(--font-display); font-size: 18px; line-height: 1.25; }
.cr-test-n b { font-family: var(--font-mono); font-weight: 500; font-size: 12px; color: var(--teal); margin-right: 8px; }
.cr-codes { display: flex; flex-wrap: wrap; gap: 4px 14px; font-family: var(--font-mono); font-size: 11.5px; font-weight: 600; color: var(--teal-deep); }
.cr-codes span.icd { color: var(--ink); }
.cr-push { margin: 8px 0 4px; display: grid; gap: 4px; }
.cr-push .they { color: var(--ink-soft); }
.cr-push .you { font-family: var(--font-display); font-style: italic; font-size: 16px; line-height: 1.4; color: var(--teal-deep); border-inline-start: 2px solid var(--teal); padding-inline-start: 12px; }
.cr-push .you i { font-style: normal; display: block; }
.cr-pre { font-family: var(--font-mono); font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; background: #fff; border: 1px solid var(--sand); padding: 16px 18px; margin: 0; }
.cr-tl { list-style: none; margin: 0; padding: 0 0 0 18px; border-inline-start: 1px solid var(--sand); display: grid; gap: 10px; }
.cr-tl li { position: relative; display: grid; font-size: 13.5px; }
.cr-tl li::before { content: ''; position: absolute; left: -22px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px #FFFEFB; }
.cr-tl-w { font-family: var(--font-mono); font-size: 11px; color: var(--ink); }
.cr-tl-k { font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); margin-left: 6px; }
.cr-tl-a { color: var(--ink-soft); font-size: 13px; }
.cr-five { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin: 0 0 6px; }
.cr-five p { margin: 0; border-top: 2px solid var(--c); padding: 6px 2px 0; display: grid; font-size: 12px; }
.cr-five span { color: var(--ink-soft); }
.cr-gaps { display: grid; gap: 9px; }
.cr-gaps div { display: grid; gap: 1px; border-inline-start: 2px solid var(--c); padding: 2px 0 2px 11px; font-size: 13px; }
.cr-gap-s { font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: var(--sand-dark); }
.cr-gaps div span:last-child { color: var(--ink-soft); }
.cr-map { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 8px; }
.cr-map > div { background: #fff; border: 1px solid var(--sand); padding: 10px 12px; display: grid; gap: 4px; align-content: start; font-size: 13px; }
.cr-map > div > span { color: var(--ink-soft); }
.cr-map-top { display: flex; justify-content: space-between; align-items: center; margin: 0; }
.cr-chip { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .1em; text-transform: uppercase; padding: 1px 6px; color: var(--sand-dark); border: 1px solid var(--sand); }
.cr-step { font-family: var(--font-mono); font-size: 10px; color: var(--sand-dark); }
.cr-v-now .cr-chip { color: #fff; background: var(--teal); border-color: var(--teal); }
.cr-v-if .cr-chip { color: var(--teal); border-color: var(--teal); }
.cr-v-no .cr-chip { color: var(--signal); border-color: var(--signal); }
.cr-who, .cr-follow { display: grid; gap: 0; }
.cr-who div, .cr-follow div { display: grid; grid-template-columns: minmax(120px, .8fr) 1.6fr; gap: 2px 14px; padding: 9px 0; border-top: 1px solid var(--sand); font-size: 13.5px; }
.cr-who b { font-family: var(--font-display); font-weight: 400; font-size: 17px; line-height: 1.2; }
.cr-who span { color: var(--ink-soft); }
.cr-who em { grid-column: 2; font-style: normal; font-family: var(--font-mono); font-size: 11px; color: var(--teal); }
.cr-follow b { font-family: var(--font-mono); font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--teal); font-weight: 500; }
.cr-treesvg, .cr-tlsvg { display: block; width: 100%; height: auto; margin: 0 0 14px; overflow: visible; }
.cr-ts-trunk { fill: var(--ink); }
.cr-ts-tt { fill: #FFFEFB; font-family: var(--font-mono); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; }
.cr-ts-line { fill: none; stroke: var(--ink); stroke-width: 1; }
.cr-ts-line.thin { stroke: var(--sand-dark); }
.cr-ts-branch { fill: #fff; stroke: var(--ink); stroke-width: 1; }
.cr-ts-bt { fill: var(--ink); font-family: var(--font-display); font-size: 14px; }
.cr-ts-dot { fill: var(--teal); }
.cr-ts-ct { fill: var(--ink); font-family: var(--font-body); font-size: 12px; font-weight: 600; }
.cr-ts-ct2 { fill: var(--sand-dark); font-family: var(--font-mono); font-size: 8.5px; letter-spacing: .1em; text-transform: uppercase; }
.cr-tls-line { fill: none; stroke: var(--ink); stroke-width: 1; }
.cr-tls-t { font-family: var(--font-mono); font-size: 9px; fill: var(--ink-soft); }
@media (prefers-reduced-motion: no-preference) {
  .cr-ts-line, .cr-tls-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: crDraw .9s cubic-bezier(.4,0,.2,1) forwards; animation-delay: var(--d, 150ms); }
  .cr-ts-fade { opacity: 0; animation: crFadeIn .5s ease forwards; animation-delay: var(--d, 0ms); }
}
@keyframes crDraw { to { stroke-dashoffset: 0; } }
@keyframes crFadeIn { to { opacity: 1; } }
@media (max-width: 560px) {
  .cr-sheet { padding: 20px 16px 16px; }
  .cr-sh-t { font-size: 28px; }
  .cr-who div, .cr-follow div { grid-template-columns: 1fr; }
  .cr-who em { grid-column: 1; }
  .cr-tbl > div { grid-template-columns: 1fr 1fr; }
  .cr-tbl > div span:first-child { grid-column: 1 / -1; font-weight: 600; }
  .cr-tbl-h span:first-child { display: none; }
}

/* thumbnails: one flat page each, hairline and a single offset shadow (same as the Synthesis order slip) */
.cr-thumbs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 36px 22px; }
.cr-thumb { text-decoration: none; color: var(--ink); display: block; }
.cr-thumb-paper { position: relative; aspect-ratio: 8.5 / 11; container-type: inline-size; overflow: hidden; background: #FFFEFB; border: 1px solid var(--sand); box-shadow: 6px 6px 0 var(--cream-soft); transition: border-color .25s; }
.cr-thumb-paper::after { content: ''; position: absolute; inset: auto 0 0 0; height: 26%; background: linear-gradient(to bottom, rgba(255,254,251,0), #FFFEFB 85%); }
.cr-thumb-inner { width: calc(100cqw / .34); transform: scale(.34); transform-origin: top left; pointer-events: none; }
.cr-thumb-inner .cr-sheet { border: 0; }
.cr-thumb:hover .cr-thumb-paper, .cr-thumb:focus-visible .cr-thumb-paper { border-color: var(--teal); }
.cr-thumb-t { font-family: var(--font-display); font-size: 21px; line-height: 1.15; margin: 16px 0 4px; display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
.cr-thumb-t span { font-family: var(--font-mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); white-space: nowrap; }
.cr-thumb:hover .cr-thumb-t { color: var(--teal); }
.cr-thumb-d { font-size: 14px; line-height: 1.5; color: var(--ink-soft); margin: 0; }
@media (prefers-reduced-motion: no-preference) { .cr-thumb { animation: crFadeIn .7s ease both; animation-delay: var(--d, 0ms); } }
@keyframes crRise { to { opacity: 1; transform: none; } }
@media (max-width: 1080px) { .cr-thumbs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 640px) { .cr-thumbs { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 14px; } .cr-thumb-t { font-size: 18px; flex-direction: column; gap: 2px; } .cr-thumb-d { font-size: 13px; } }
@media (prefers-reduced-motion: reduce) { .cr-thumb, .cr-cmp-row { animation: none; opacity: 1; transform: none; } }

/* compare */
.cr-cmp { border-top: 1px solid var(--ink); }
.cr-cmp-head, .cr-cmp-row { display: grid; grid-template-columns: minmax(130px, .7fr) 1fr 1.5fr; gap: 0 22px; }
.cr-cmp-head { grid-template-columns: minmax(130px, .7fr) 1fr 1.5fr; }
.cr-cmp-head::before { content: ''; }
.cr-cmp-col { padding: 26px 0 18px; }
.cr-cmp-col.on { background: linear-gradient(to bottom, var(--cream-light), transparent); padding-inline: 16px; margin-inline: -16px 0; }
.cr-cmp-name { font-family: var(--font-display); font-size: clamp(22px, 2.6vw, 30px); line-height: 1.1; margin: 14px 0 4px; }
.cr-cmp-col:not(.on) .cr-cmp-name { color: var(--ink-soft); }
.cr-cmp-tag { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); margin: 0; }
.cr-cmp-col.on .cr-cmp-tag { color: var(--teal); }
.cr-stack { position: relative; height: 70px; width: 120px; }
.cr-stack i { position: absolute; bottom: 0; left: 0; width: 46px; height: 60px; background: #fff; border: 1px solid var(--teal); }
.cr-stack i:nth-child(2) { left: 6px; } .cr-stack i:nth-child(3) { left: 12px; } .cr-stack i:nth-child(4) { left: 18px; } .cr-stack i:nth-child(5) { left: 24px; } .cr-stack i:nth-child(6) { left: 30px; } .cr-stack i:nth-child(7) { left: 36px; } .cr-stack i:nth-child(8) { left: 42px; } .cr-stack i:nth-child(9) { left: 48px; } .cr-stack i:nth-child(10) { left: 54px; }
.cr-stack-1 i { border-color: var(--sand-dark); }
.cr-cmp-row { border-top: 1px solid var(--rule); padding: 14px 0; opacity: 0; animation: crRise .6s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); transform: translateY(8px); }
.cr-cmp-row p { margin: 0; font-size: var(--t-body); line-height: 1.5; }
.cr-cmp-k { font-family: var(--font-mono); font-size: var(--t-label) !important; letter-spacing: .14em; text-transform: uppercase; color: var(--sand-dark); padding-top: 3px; }
.cr-cmp-a { color: var(--ink-soft); }
.cr-cmp-a.none { color: var(--sand-dark); font-style: italic; }
.cr-cmp-b { color: var(--ink); padding-inline-start: 22px; position: relative; }
.cr-cmp-b::before { content: ''; position: absolute; left: 0; top: .5em; width: 10px; height: 10px; border-radius: 50%; background: var(--teal); }
@media (max-width: 720px) {
  .cr-cmp-head { grid-template-columns: 1fr 1fr; gap: 0 14px; }
  .cr-cmp-head::before { display: none; }
  .cr-cmp-col.on { margin: 0; padding-inline: 10px; }
  .cr-cmp-row { grid-template-columns: 1fr 1fr; gap: 6px 14px; }
  .cr-cmp-k { grid-column: 1 / -1; }
  .cr-cmp-row p { font-size: 15px; }
  .cr-cmp-b { padding-inline-start: 16px; }
  .cr-cmp-b::before { width: 8px; height: 8px; }
}
`
