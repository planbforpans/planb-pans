// The Case Review packet, drawn as paper. The same sheets render as small
// thumbnails on /case-review and full size on /case-review/sample.
// Every sheet is the invented child "Wren" (see packet-data.ts) and says so.

import {
  ACTION_SECTIONS, CALL_DATE, DOCS, FOLLOW, GAPS, GAP_STATES, KID, KINDS, LETTER, MAP, ORDER_TESTS, RECORDS_EMAIL,
  STORY, TREE_BRANCHES, TREE_TABLE, TREE_TRUNK, UNFINISHED, VERDICTS, WHO, EXTRA_DOCS, type DocId, type ExtraId,
} from './packet-data'

const SAMPLE = 'Sample — fictional child'

export type AnyId = DocId | ExtraId
export type DocMeta = { id: AnyId; title: string; pages: string; what: string }
const ALL_DOCS: DocMeta[] = [...DOCS, ...EXTRA_DOCS]

// Rachel's margin note, in her hand. Floats so it never covers the text.
export function Note({ children, left }: { children: React.ReactNode; left?: boolean }) {
  return <aside className={`cr-note${left ? ' l' : ''}`}><span aria-hidden="true">{left ? '↙' : '↘'}</span> {children}</aside>
}
export function Stamp({ children, tone }: { children: React.ReactNode; tone?: 'teal' }) {
  return <span className={`cr-stamp${tone ? ' ' + tone : ''}`}>{children}</span>
}
const chips = (s: string) => s.split(' · ').map((c) => <span key={c}>{c}</span>)

function TreeSvg() {
  const B = [
    { x: 100, l: 'Rage after illness', c: [['40', 'Carrier'], ['100', 'Myco'], ['160', 'Antibody']] },
    { x: 300, l: 'Evening meltdowns', c: [['265', 'Sugar dips'], ['335', 'Iron']] },
    { x: 500, l: 'Slow creep', c: [['465', 'Tonsils'], ['535', 'Zinc']] },
  ]
  let k = 0
  return (
    <svg className="cr-treesvg" viewBox="0 0 600 196" role="img" aria-label="Decision tree: what you see, three branches, and the causes each one decides between">
      <rect x="215" y="4" width="170" height="30" className="cr-ts-trunk" />
      <text x="300" y="24" textAnchor="middle" className="cr-ts-tt">What you see</text>
      {B.map((b, bi) => (
        <g key={b.l}>
          <path d={`M300 34 C300 52 ${b.x} 44 ${b.x} 66`} pathLength={1} className="cr-ts-line" style={{ ['--d' as string]: `${200 + bi * 180}ms` }} />
          <rect x={b.x - 78} y="66" width="156" height="28" className="cr-ts-branch cr-ts-pop" style={{ ['--d' as string]: `${600 + bi * 180}ms` }} />
          <text x={b.x} y="85" textAnchor="middle" className="cr-ts-bt cr-ts-pop" style={{ ['--d' as string]: `${600 + bi * 180}ms` }}>{b.l}</text>
          {b.c.map(([cx, cl]) => {
            const d = 1100 + k++ * 120
            return (
              <g key={cl}>
                <path d={`M${b.x} 94 C${b.x} 112 ${cx} 108 ${cx} 128`} pathLength={1} className="cr-ts-line thin" style={{ ['--d' as string]: `${d - 200}ms` }} />
                <circle cx={cx} cy="136" r="8" className="cr-ts-dot cr-ts-pop" style={{ ['--d' as string]: `${d}ms` }} />
                <text x={cx} y="162" textAnchor="middle" className="cr-ts-ct cr-ts-pop" style={{ ['--d' as string]: `${d}ms` }}>{cl}</text>
                <text x={cx} y="178" textAnchor="middle" className="cr-ts-ct2 cr-ts-pop" style={{ ['--d' as string]: `${d + 80}ms` }}>yes / no</text>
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
    <svg className="cr-tlsvg" viewBox="0 0 600 120" role="img" aria-label="Wren's timeline from pregnancy to now, as a drawn line with events">
      <path d="M8 60 C120 56 220 64 320 59 S500 57 592 60" pathLength={1} className="cr-tls-line" />
      {STORY.map((e, i) => {
        const up = i % 2 === 0
        const key = e.what.startsWith('Croup')
        return (
          <g key={e.when + e.what} className="cr-ts-pop" style={{ ['--d' as string]: `${400 + i * 90}ms` }}>
            <line x1={x(i)} x2={x(i)} y1={up ? 44 : 60} y2={up ? 60 : 76} stroke={KINDS[e.kind].color} strokeWidth="1" />
            <circle cx={x(i)} cy="60" r={key ? 7 : 5} fill={KINDS[e.kind].color} stroke="#fff" strokeWidth="2" />
            {key && <circle cx={x(i)} cy="60" r="13" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeDasharray="3 2" />}
            <text x={x(i)} y={up ? 36 : 92} textAnchor="middle" className="cr-tls-t">{e.when.replace('Pregnancy', 'Preg.')}</text>
          </g>
        )
      })}
    </svg>
  )
}

export function Sheet({ id, title, sub, children }: { id: AnyId; title: string; sub?: string; children: React.ReactNode }) {
  const doc = ALL_DOCS.find((d) => d.id === id)!
  return (
    <article className="cr-sheet" data-doc={id}>
      <header className="cr-sh-top">
        <span>Plan B · Case Review</span>
        <span className="cr-sh-sample">{SAMPLE}</span>
      </header>
      <p className="cr-sh-k">{KID.name}, {KID.age} · {doc.pages}</p>
      <h3 className="cr-sh-t">{title}</h3>
      {sub && <p className="cr-sh-sub">{sub}</p>}
      {children}
    </article>
  )
}

function Actions() {
  return (
    <Sheet id="actions" title="Action Items" sub={`From the call with Rachel · ${CALL_DATE} · one thing at a time; items 1–4 are this week`}>
      <div className="cr-act">
        {ACTION_SECTIONS.map((s) => (
          <section key={s.n} className="cr-act-s">
            {s.n === '01' && <Stamp>Start here</Stamp>}
            {s.n === '04' && <Note>One stick, not four. Ask for child life.</Note>}
            <p className="cr-act-h"><b>{s.n}</b> {s.h}</p>
            <ul>{s.items.map((i) => <li key={i}><span aria-hidden="true">☐</span> {i}</li>)}</ul>
            {s.red && <p className="cr-red">{s.red}</p>}
          </section>
        ))}
      </div>
    </Sheet>
  )
}

function Tree() {
  return (
    <Sheet id="tree" title="The Decision Tree" sub="Starts from what you see at home. Each branch: the one deciding test, and what you do if it’s yes and if it’s no.">
      <TreeSvg />
      <Note>Say this sentence first. It opens every other door.</Note>
      <div className="cr-trunk"><p className="cr-mini">The trunk — the sentence that opens the door</p><p>{TREE_TRUNK}</p></div>
      {TREE_BRANCHES.map((b, bi) => (
        <section key={b.see} className="cr-branch">
          <p className="cr-branch-see"><span>Branch {bi + 1} · what you see</span>{b.see}</p>
          {bi === 0 && <Note left>Film it. A doctor believes ten seconds of video.</Note>}
          <p className="cr-branch-first">First: <mark className="cr-hl">{b.first}</mark></p>
          <div className="cr-causes">
            {b.causes.map((c) => (
              <div key={c.name} className="cr-cause">
                <p className="cr-cause-n">{c.name}</p>
                <p><i>Looks like</i> {c.looks}</p>
                <p className="cr-cause-t"><i>Deciding test</i> {c.test}</p>
                <p className="cr-yes"><i>If yes</i> {c.yes}</p>
                <p className="cr-no"><i>If no</i> {c.no}</p>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="cr-branch">
        <p className="cr-branch-see"><span>The unfinished experiments</span>Things that helped once and were dropped without a recorded outcome</p>
        <div className="cr-unf">
          {UNFINISHED.map((u) => (
            <div key={u.what}><b>{u.what}</b><span>{u.result}</span><em>{u.gap}</em></div>
          ))}
        </div>
      </section>
      <div className="cr-tbl cr-tbl3">
        <div className="cr-tbl-h"><span>Test</span><span>Decides</span><span>If abnormal</span></div>
        {TREE_TABLE.map((r) => <div key={r[0]}>{r.map((c) => <span key={c}>{c}</span>)}</div>)}
      </div>
    </Sheet>
  )
}

function Tests() {
  return (
    <Sheet id="tests" title="Tests to Order" sub="One draw. Codes for the requisition, the finding in her own record that justifies each one, and what to say when a doctor pushes back.">
      <p className="cr-red">Specimen handling: zinc in a royal-blue trace-element tube, spun promptly. Morning draw, water only since bedtime.</p>
      {ORDER_TESTS.map((t, i) => (
        <section key={t.name} className="cr-test">
          {i === 0 && <Stamp>Order this first</Stamp>}
          {i === 3 && <Note>Chase it. Don’t re-order!</Note>}
          <p className="cr-test-n"><b>{i + 1}</b> {t.name}</p>
          <p className="cr-codes">{chips(t.cpt)}<span className="icd">ICD-10 {t.icd}</span></p>
          <p><i>Why her</i> {t.why}</p>
          <p><i>What it changes</i> {t.changes}</p>
          <div className="cr-push">
            <p><i>If they say</i> {t.ifTheySay}</p>
            <p><i>You say</i> <mark className="cr-hl">{t.youSay}</mark></p>
          </div>
        </section>
      ))}
    </Sheet>
  )
}

function Letter() {
  return (
    <Sheet id="letter" title="Letter to the Doctor" sub="Copy and paste into the portal. Gentle and curious on purpose: doctors lean in when they’re asked for advice.">
      <Note>Asking for advice opens doors. Prodding closes them.</Note>
      <pre className="cr-pre">{LETTER}</pre>
    </Sheet>
  )
}

function Timeline() {
  return (
    <Sheet id="timeline" title="Birth to Now" sub="One story, in order. Dated where the record dates it; ≈ where it came from your memory.">
      <TimelineSvg />
      <Note>The steroid, then her worst stretch. Tell every prescriber.</Note>
      <ol className="cr-tl">
        {STORY.map((e) => (
          <li key={e.when + e.what} style={{ ['--c' as string]: KINDS[e.kind].color }}>
            <span className="cr-tl-w">{e.approx ? '≈ ' : ''}{e.when}</span>
            <span className="cr-tl-k">{KINDS[e.kind].label}</span>
            <b>{e.what.startsWith('Croup') ? <mark className="cr-hl">{e.what}</mark> : e.what}</b>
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
      <Note>Only ONE of these means order it!</Note>
      <div className="cr-five">
        {Object.entries(GAP_STATES).map(([k, s]) => (
          <p key={k} style={{ ['--c' as string]: s.color }}><b>{s.label}</b><span>{s.verb}</span></p>
        ))}
      </div>
      <div className="cr-gaps">
        {GAPS.map((g) => (
          <div key={g.what} style={{ ['--c' as string]: GAP_STATES[g.state].color }}>
            <b>{g.what}</b><span className="cr-gap-s">{GAP_STATES[g.state].label} → {GAP_STATES[g.state].verb}</span><span>{g.detail}</span>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

function WholeMap() {
  return (
    <Sheet id="map" title="The Whole Map" sub="Beyond the standard, for this child: what’s worth it, what waits, and the order. Sequence is the point.">
      <Stamp tone="teal">Sequence matters</Stamp>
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
          <a key={d.id} href={`/case-review/sample#${d.id}`} className="cr-thumb" style={{ ['--d' as string]: `${i * 70}ms` }}>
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
  ['Talking it through', 'Minta, any time', '90 minutes to 3 hours with Rachel, follow-up in writing afterward, and Minta with the whole review loaded'],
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
          <p className="cr-cmp-tag">Research + a 90 min – 3 hr session · $400</p>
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
.cr-sheet { position: relative; overflow: hidden; background: #fff; color: var(--ink); border: 1px solid var(--sand); padding: 30px 32px 34px; font-size: 14px; line-height: 1.5; box-sizing: border-box; }
.cr-sheet i { font-style: normal; font-family: var(--font-mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); margin-right: 6px; }
.cr-sh-top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 10px; letter-spacing: .18em; text-transform: uppercase; color: var(--sand-dark); padding-bottom: 10px; border-bottom: 1px solid var(--ink); }
.cr-sh-sample { color: var(--signal); }
.cr-sh-k { font-family: var(--font-mono); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; color: var(--teal); margin: 16px 0 4px; }
.cr-sh-t { font-family: var(--font-display); font-weight: 400; font-size: 34px; line-height: 1.05; margin: 0 0 8px; }
.cr-sh-sub { color: var(--ink-soft); margin: 0 0 18px; font-size: 14px; }
.cr-mini { font-family: var(--font-mono); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--teal); margin: 0 0 4px; }
.cr-red { border: 1.5px solid var(--signal); color: var(--signal); padding: 8px 10px; margin: 8px 0 14px; font-size: 13px; font-weight: 600; }
.cr-act { columns: 2 260px; column-gap: 26px; }
.cr-act-s { break-inside: avoid; margin: 0 0 14px; }
.cr-act-h { margin: 0 0 4px; font-weight: 700; color: var(--teal); font-size: 14px; }
.cr-act-h b { font-family: var(--font-mono); font-size: 11px; color: var(--ink); margin-right: 4px; }
.cr-act ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 3px; font-size: 13px; color: var(--ink-soft); }
.cr-trunk { display: flow-root; background: var(--cream-light); border-inline-start: 3px solid var(--teal); padding: 12px 14px; margin: 0 0 16px; }
.cr-trunk p:last-child { margin: 0; font-family: var(--font-display); font-size: 17px; line-height: 1.4; }
.cr-branch { margin: 0 0 16px; }
.cr-branch-see { margin: 0; font-weight: 700; font-size: 15px; }
.cr-branch-see span { display: block; font-family: var(--font-mono); font-weight: 500; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: #6B46C1; }
.cr-branch-first { margin: 2px 0 8px; color: var(--ink-soft); font-size: 13px; }
.cr-causes { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; }
.cr-cause { border: 1px solid var(--sand); padding: 9px 10px; font-size: 12.5px; line-height: 1.4; }
.cr-cause p { margin: 0 0 3px; }
.cr-cause-n { font-weight: 700; font-size: 13.5px; }
.cr-cause-t { color: var(--teal); font-weight: 600; }
.cr-yes i { color: var(--teal); } .cr-no i { color: var(--signal); }
.cr-unf { display: grid; gap: 6px; margin-top: 8px; }
.cr-unf div { display: grid; gap: 1px; border-inline-start: 2px dashed #B7791F; padding-inline-start: 10px; font-size: 13px; }
.cr-unf em { color: var(--ink-soft); }
.cr-tbl { border: 1px solid var(--sand); font-size: 12.5px; margin-top: 10px; }
.cr-tbl > div { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 8px; padding: 6px 10px; border-top: 1px solid var(--sand); }
.cr-tbl > div:first-child { border-top: 0; }
.cr-tbl-h { font-family: var(--font-mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); background: var(--cream-light); }
.cr-test { border-top: 1px solid var(--sand); padding: 12px 0 4px; font-size: 13.5px; }
.cr-test p { margin: 0 0 5px; }
.cr-test-n { font-weight: 700; font-size: 15px; }
.cr-test-n b { font-family: var(--font-mono); color: var(--teal); margin-right: 6px; }
.cr-codes { display: flex; flex-wrap: wrap; gap: 6px; }
.cr-codes span { font-family: var(--font-mono); font-size: 11px; background: var(--cream-soft); padding: 2px 7px; }
.cr-push { background: var(--cream-light); padding: 8px 10px; margin-top: 6px; }
.cr-push p:last-child { color: var(--teal); font-weight: 500; margin: 0; }
.cr-pre { font-family: var(--font-mono); font-size: 12px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; background: var(--cream-light); border: 1px solid var(--sand); padding: 16px; margin: 0; }
.cr-tl { list-style: none; margin: 0; padding: 0 0 0 18px; border-inline-start: 1px solid var(--sand); display: grid; gap: 11px; }
.cr-tl li { position: relative; display: grid; font-size: 13.5px; }
.cr-tl li::before { content: ''; position: absolute; left: -24px; top: 4px; width: 11px; height: 11px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 3px #fff; }
.cr-tl-w { font-family: var(--font-mono); font-size: 11px; color: var(--ink); }
.cr-tl-k { font-family: var(--font-mono); font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--c); }
.cr-tl-a { color: var(--ink-soft); font-size: 13px; }
.cr-five { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 6px; margin: 0 0 14px; }
.cr-five p { margin: 0; border-top: 3px solid var(--c); padding: 6px 2px 0; display: grid; font-size: 12px; }
.cr-five span { color: var(--c); }
.cr-gaps { display: grid; gap: 8px; }
.cr-gaps div { display: grid; gap: 1px; border-inline-start: 3px solid var(--c); padding: 2px 0 2px 10px; font-size: 13px; }
.cr-gap-s { font-family: var(--font-mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--c); }
.cr-gaps div span:last-child { color: var(--ink-soft); }
.cr-map { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 8px; }
.cr-map > div { border: 1px solid var(--sand); padding: 10px 12px; display: grid; gap: 4px; align-content: start; font-size: 13px; }
.cr-map > div > span { color: var(--ink-soft); }
.cr-map-top { display: flex; justify-content: space-between; align-items: center; margin: 0; }
.cr-chip { font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; padding: 2px 7px; color: #fff; background: var(--sand-dark); }
.cr-step { font-family: var(--font-mono); font-size: 10px; color: var(--sand-dark); }
.cr-v-now .cr-chip { background: var(--teal); } .cr-v-now { box-shadow: inset 3px 0 0 var(--teal); }
.cr-v-if .cr-chip { background: #B7791F; }
.cr-v-hold .cr-chip { background: var(--sand-dark); }
.cr-who, .cr-follow { display: grid; gap: 0; }
.cr-who div, .cr-follow div { display: grid; grid-template-columns: minmax(120px, .8fr) 1.6fr; gap: 2px 14px; padding: 9px 0; border-top: 1px solid var(--sand); font-size: 13.5px; }
.cr-who span { color: var(--ink-soft); }
.cr-who em { grid-column: 2; font-style: normal; font-family: var(--font-mono); font-size: 11px; color: var(--teal); }
.cr-follow b { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: .06em; text-transform: uppercase; color: var(--teal); font-weight: 500; }
.cr-note { float: right; clear: right; width: 36%; max-width: 230px; margin: 2px -6px 10px 14px; font-family: var(--f-hand), 'Comic Sans MS', cursive; font-size: 17px; line-height: 1.2; color: var(--ember); transform: rotate(-2.5deg); position: relative; z-index: 1; }
.cr-note.l { float: left; clear: left; margin: 2px 14px 10px -6px; transform: rotate(2deg); }
.cr-note span { font-family: var(--font-body); font-size: 15px; }
.cr-stamp { display: inline-block; font-family: var(--font-mono); font-weight: 600; font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--signal); border: 2px solid var(--signal); padding: 4px 9px 3px; transform: rotate(-5deg); margin: 0 0 8px; opacity: .88; box-shadow: inset 0 0 0 1px rgba(163,36,47,.25); mix-blend-mode: multiply; }
.cr-stamp.teal { color: var(--teal); border-color: var(--teal); box-shadow: none; }
.cr-hl { color: inherit; background: linear-gradient(104deg, rgba(255,214,64,0) 0.5%, rgba(255,214,64,.62) 2%, rgba(255,214,64,.5) 97%, rgba(255,214,64,0) 99%); background-repeat: no-repeat; background-size: 100% 78%; background-position: 0 70%; padding: 0 2px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.cr-codes span { border-radius: 3px; border: 1px solid rgba(46,110,112,.25); color: var(--teal-deep); background: rgba(46,110,112,.07) !important; }
.cr-codes span.icd { border-color: rgba(107,70,193,.28); color: #553C9A; background: rgba(107,70,193,.07) !important; }
.cr-treesvg, .cr-tlsvg { display: block; width: 100%; height: auto; margin: 0 0 14px; overflow: visible; }
.cr-ts-trunk { fill: var(--ink); }
.cr-ts-tt { fill: #fff; font-family: var(--font-mono); font-size: 12px; letter-spacing: .12em; text-transform: uppercase; }
.cr-ts-line { fill: none; stroke: var(--teal); stroke-width: 1.6; }
.cr-ts-line.thin { stroke-width: 1; stroke: var(--sand-dark); }
.cr-ts-branch { fill: #fff; stroke: #6B46C1; stroke-width: 1.2; }
.cr-ts-bt { fill: #6B46C1; font-family: var(--font-body); font-size: 12.5px; font-weight: 600; }
.cr-ts-dot { fill: var(--teal); }
.cr-ts-ct { fill: var(--ink); font-family: var(--font-body); font-size: 12px; font-weight: 600; }
.cr-ts-ct2 { fill: var(--sand-dark); font-family: var(--font-mono); font-size: 9px; letter-spacing: .08em; text-transform: uppercase; }
.cr-tls-line { fill: none; stroke: var(--ink); stroke-width: 1.4; stroke-linecap: round; }
.cr-tls-t { font-family: var(--font-mono); font-size: 9px; fill: var(--ink-soft); }
@media (prefers-reduced-motion: no-preference) {
  .cr-ts-line, .cr-tls-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: crDraw 1.1s cubic-bezier(.4,0,.2,1) forwards; animation-delay: var(--d, 150ms); }
  .cr-ts-pop { opacity: 0; animation: crPop .5s cubic-bezier(.3,1.4,.5,1) forwards; animation-delay: var(--d, 0ms); transform-box: fill-box; transform-origin: center; }
  .cr-hl { background-size: 0% 78%; animation: crHl .9s cubic-bezier(.4,0,.2,1) forwards; animation-delay: .9s; }
  .cr-stamp { animation: crStamp .45s cubic-bezier(.3,1.6,.5,1) both; animation-delay: .7s; }
}
@keyframes crDraw { to { stroke-dashoffset: 0; } }
@keyframes crPop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: none; } }
@keyframes crHl { to { background-size: 100% 78%; } }
@keyframes crStamp { from { opacity: 0; transform: rotate(-5deg) scale(1.8); } to { opacity: .88; transform: rotate(-5deg) scale(1); } }
@media (max-width: 560px) {
  .cr-note, .cr-note.l { float: none; width: auto; max-width: none; margin: 0 0 10px; font-size: 16px; transform: rotate(-1deg); }
  .cr-sheet { padding: 20px 16px 24px; }
  .cr-sh-t { font-size: 28px; }
  .cr-who div, .cr-follow div { grid-template-columns: 1fr; }
  .cr-who em { grid-column: 1; }
  .cr-tbl > div { grid-template-columns: 1fr 1fr; }
  .cr-tbl > div span:first-child { grid-column: 1 / -1; font-weight: 600; }
  .cr-tbl-h span:first-child { display: none; }
}

/* thumbnails */
.cr-thumbs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 34px 22px; }
.cr-thumb { text-decoration: none; color: var(--ink); display: block; opacity: 0; transform: translateY(16px); animation: crRise .8s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
.cr-thumb-paper { position: relative; aspect-ratio: 8.5 / 11; container-type: inline-size; overflow: hidden; background: #fff; border: 1px solid var(--sand); box-shadow: 5px 5px 0 -1px #fff, 5px 5px 0 0 var(--sand), 10px 10px 0 -1px #fff, 10px 10px 0 0 var(--sand), 0 18px 30px -18px rgba(31,36,36,.35); transition: transform .35s cubic-bezier(.2,.7,.2,1), box-shadow .35s; margin-right: 10px; }
.cr-thumb-paper::after { content: ''; position: absolute; inset: auto 0 0 0; height: 28%; background: linear-gradient(to bottom, rgba(255,255,255,0), #fff 85%); }
.cr-thumb-inner { width: calc(100cqw / .34); transform: scale(.34); transform-origin: top left; pointer-events: none; }
.cr-thumb-inner .cr-sheet { border: 0; }
.cr-thumb:hover .cr-thumb-paper { transform: translateY(-4px) rotate(-.6deg); }
.cr-thumb-t { font-family: var(--font-display); font-size: 21px; line-height: 1.15; margin: 16px 0 4px; display: flex; justify-content: space-between; gap: 8px; align-items: baseline; }
.cr-thumb-t span { font-family: var(--font-mono); font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); white-space: nowrap; }
.cr-thumb:hover .cr-thumb-t { color: var(--teal); }
.cr-thumb-d { font-size: 14px; line-height: 1.5; color: var(--ink-soft); margin: 0; }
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
.cr-stack i:nth-child(1) { transform: translate(0,0); } .cr-stack i:nth-child(2) { transform: translate(7px,-1px) rotate(2deg); } .cr-stack i:nth-child(3) { transform: translate(14px,-2px) rotate(4deg); } .cr-stack i:nth-child(4) { transform: translate(21px,-3px) rotate(6deg); } .cr-stack i:nth-child(5) { transform: translate(28px,-4px) rotate(8deg); } .cr-stack i:nth-child(6) { transform: translate(35px,-5px) rotate(10deg); } .cr-stack i:nth-child(7) { transform: translate(42px,-6px) rotate(12deg); } .cr-stack i:nth-child(8) { transform: translate(49px,-7px) rotate(14deg); } .cr-stack i:nth-child(9) { transform: translate(56px,-8px) rotate(16deg); } .cr-stack i:nth-child(10) { transform: translate(63px,-9px) rotate(18deg); background: var(--teal); }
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
  .cr-stack { transform: scale(.8); transform-origin: left bottom; }
  .cr-cmp-row { grid-template-columns: 1fr 1fr; gap: 6px 14px; }
  .cr-cmp-k { grid-column: 1 / -1; }
  .cr-cmp-row p { font-size: 15px; }
  .cr-cmp-b { padding-inline-start: 16px; }
  .cr-cmp-b::before { width: 8px; height: 8px; }
}
`
