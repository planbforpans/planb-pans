import type { Metadata } from 'next'

// The Unheard Trees (Rachel, 2026-11-19; screening program added 2026-12-02).
// Served at unheardtrees.org / .com / theunheardtreesproject.com via middleware.ts.
//
// Design (Rachel, 2026-12-02): "Have it look similar to Plan B for PANS but with more greens."
// So this page is a sibling of planbforpans.com, not a separate brand: same editorial system
// (white ground, ink #1F2424, Bodoni Moda headings with one italic accent, Instrument Sans body,
// IBM Plex Mono labels at 11px tracked, faint graph-paper grid, hairline rules, square buttons),
// with Plan B's teal swapped for a forest/leaf/sage green family. No Plan B child logo here.
//
// Fig. 1 is a thin-layer chromatography (TLC) plate: the first test a lab runs on a plant extract.
// Studied trees show lanes of compound spots; unheard trees are blank lanes.
//
// Data: BGCI GlobalTreeSearch v1.10 x LOTUS/Wikidata, queried 2026-11-19 (compound counts per species).
// Honesty rules on this page: lab stage only, no cure or outcome claims, no named scientist or
// institution as a partner (nobody has agreed), citations are published work only.
export const metadata: Metadata = {
  title: 'The Unheard Trees',
  description:
    'Nine in ten of the world’s 58,015 tree species have never been chemically examined. A nonprofit research program, designed and seeking lab partners, to screen tree chemistry against the infections that drive chronic childhood illness: Lyme and its co-infections, Group A strep, Mycoplasma and Epstein-Barr virus.',
  alternates: { canonical: 'https://unheardtrees.org' },
  openGraph: {
    title: 'The Unheard Trees',
    description: '58,015 tree species. 6,417 with any chemistry on record.',
    url: 'https://unheardtrees.org',
  },
}

const APP = 'https://app.planbforpans.com'

// Green palette: forest for type accents and buttons, leaf/moss for fills and charts, sage for bands.
const C = {
  paper: '#FFFFFF',
  tint: '#F4F7F2',
  sage: '#E7EFE3',
  ink: '#1F2424',
  soft: '#505858',
  mute: '#7C8585',
  rule: '#E1E5E4',
  forest: '#234D33',
  deep: '#163322',
  leaf: '#5A8A4E',
  moss: '#8FAE7A',
  rust: '#A3242F',
}

// Lane pairs: a studied tree and an unexamined sibling. n = compounds on record (LOTUS, Nov 2026).
const LANES = [
  { sp: 'Taxus brevifolia', n: 67, lead: 'paclitaxel', rf: 0.46 },
  { sp: 'Taxus contorta', n: 0 },
  { sp: 'Cinchona calisaya', n: 70, lead: 'quinine', rf: 0.58 },
  { sp: 'Cinchona barbacoensis', n: 0 },
  { sp: 'Salix alba', n: 24, lead: 'salicin', rf: 0.32 },
  { sp: 'Salix aegyptiaca', n: 0 },
  { sp: 'Juglans mandshurica', n: 74, lead: 'juglone', rf: 0.66 },
  { sp: 'Juglans californica', n: 0 },
  { sp: 'Ceratonia siliqua', n: 31, lead: 'polyphenols', rf: 0.24 },
  { sp: 'Ceratonia oreothauma', n: 0 },
] as const

// Vanillin-stain hues, pulled into the green family with ochre and rust as the sharp accents.
const VAN = ['#2F6B43', '#5A8A4E', '#8FAE7A', '#A98B3C', '#3E7A6A', '#7A5C2E', '#A3242F']

function rng(seed: number) {
  let x = seed >>> 0
  return () => {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    return ((x >>> 0) % 100000) / 100000
  }
}

function Plate() {
  const W = 760, H = 470, top = 46, origin = 372, laneW = 62, x0 = 96
  const r = rng(1921)
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="tlc"
      role="img"
      aria-label="A thin-layer chromatography plate with ten lanes. Five studied trees show columns of compound spots; their five unexamined sibling species show blank lanes."
    >
      <defs>
        <filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <linearGradient id="wet" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={C.leaf} stopOpacity=".18" />
          <stop offset="1" stopColor={C.leaf} stopOpacity=".05" />
        </linearGradient>
        <clipPath id="plateclip"><rect x="60" y="20" width={W - 120} height={H - 70} rx="2" /></clipPath>
      </defs>
      <rect x="60" y="20" width={W - 120} height={H - 70} rx="2" fill={C.paper} stroke={C.rule} />
      <g clipPath="url(#plateclip)">
        <rect className="wet" x="60" y={top} width={W - 120} height={origin - top + 40} fill="url(#wet)" />
      </g>
      <line x1="70" y1={top} x2={W - 70} y2={top} stroke={C.leaf} strokeDasharray="4 4" strokeWidth=".8" />
      <text x={W - 76} y={top - 7} className="tlab" textAnchor="end">solvent front</text>
      <line x1="70" y1={origin} x2={W - 70} y2={origin} stroke={C.ink} strokeWidth=".8" />
      <text x={W - 76} y={origin - 7} className="tlab" textAnchor="end">origin</text>
      {LANES.map((l, i) => {
        const cx = x0 + i * laneW + (i % 2 ? -8 : 8)
        const spots = l.n ? Math.min(11, 4 + Math.round(Math.log2(l.n))) : 0
        const studied = l.n > 0
        return (
          <g key={l.sp}>
            <circle cx={cx} cy={origin} r="2.6" fill={C.ink} />
            {studied && Array.from({ length: spots }).map((_, k) => {
              const rf = 0.08 + r() * 0.84
              const y = origin - rf * (origin - top)
              const w = 6 + r() * 6, h = 3 + r() * 3.5
              return (
                <ellipse
                  key={k}
                  cx={cx + (r() - 0.5) * 3}
                  cy={y}
                  rx={w}
                  ry={h}
                  fill={VAN[Math.floor(r() * VAN.length)]}
                  opacity={0.45 + r() * 0.45}
                  filter="url(#soft)"
                  className="spot"
                  style={{ animationDelay: `${0.4 + (1 - rf) * 2.2}s` }}
                />
              )
            })}
            {studied && 'lead' in l && (() => {
              const y = origin - l.rf * (origin - top)
              return (
                <g className="spot" style={{ animationDelay: `${0.4 + (1 - l.rf) * 2.2 + 0.2}s` }}>
                  <ellipse cx={cx} cy={y} rx="12" ry="6" fill={VAN[i % VAN.length]} opacity=".95" filter="url(#soft)" />
                  <text x={cx + 16} y={y + 4} className="tcmp">{l.lead}</text>
                </g>
              )
            })()}
            {!studied && <text x={cx} y={(origin + top) / 2} className="tq" textAnchor="middle">?</text>}
            <text
              x={cx}
              y={origin + 18}
              className={studied ? 'tsp' : 'tsp un'}
              textAnchor="end"
              transform={`rotate(-38 ${cx} ${origin + 18})`}
            >
              {l.sp}
            </text>
            {!studied && <text x={cx} y={origin - 6} className="tzero" textAnchor="middle">0</text>}
          </g>
        )
      })}
    </svg>
  )
}

function DotField() {
  const r = rng(6417)
  const cols = 50, rows = 20, total = cols * rows
  const lit = new Set<number>()
  while (lit.size < 111) lit.add(Math.floor(r() * total))
  return (
    <svg
      viewBox={`0 0 ${cols * 14} ${rows * 14}`}
      className="fig"
      role="img"
      aria-label="1,000 marks, each about 58 tree species. 111 are filled: species with any compound on record."
    >
      {Array.from({ length: total }).map((_, i) => {
        const x = (i % cols) * 14 + 7, y = Math.floor(i / cols) * 14 + 7
        return lit.has(i)
          ? <circle key={i} cx={x} cy={y} r={3.8} fill={C.forest} opacity=".9" />
          : <circle key={i} cx={x} cy={y} r={3.2} fill="none" stroke={C.moss} strokeWidth=".9" opacity=".8" />
      })}
    </svg>
  )
}

const GENERA: { g: string; n: number; h: number }[] = [
  { g: 'Acacia', n: 435, h: 107 }, { g: 'Ardisia', n: 229, h: 11 }, { g: 'Beilschmiedia', n: 263, h: 16 }, { g: 'Calophyllum', n: 179, h: 41 }, { g: 'Casearia', n: 173, h: 18 }, { g: 'Cinnamomum', n: 241, h: 23 }, { g: 'Clusia', n: 253, h: 22 }, { g: 'Cordia', n: 189, h: 17 }, { g: 'Croton', n: 372, h: 59 }, { g: 'Cryptocarya', n: 353, h: 33 }, { g: 'Diospyros', n: 753, h: 105 }, { g: 'Drypetes', n: 196, h: 9 }, { g: 'Elaeocarpus', n: 454, h: 19 }, { g: 'Eucalyptus', n: 724, h: 159 }, { g: 'Eugenia', n: 822, h: 15 }, { g: 'Euphorbia', n: 181, h: 24 }, { g: 'Ficus', n: 697, h: 34 }, { g: 'Garcinia', n: 318, h: 86 }, { g: 'Glochidion', n: 195, h: 2 }, { g: 'Guatteria', n: 180, h: 24 }, { g: 'Heptapleurum', n: 203, h: 4 }, { g: 'Ilex', n: 426, h: 64 }, { g: 'Inga', n: 269, h: 12 }, { g: 'Ixora', n: 211, h: 4 }, { g: 'Lithocarpus', n: 346, h: 9 }, { g: 'Litsea', n: 347, h: 27 }, { g: 'Macaranga', n: 252, h: 16 }, { g: 'Magnolia', n: 365, h: 42 }, { g: 'Memecylon', n: 203, h: 1 }, { g: 'Miconia', n: 746, h: 13 }, { g: 'Myrcia', n: 519, h: 10 }, { g: 'Ocotea', n: 443, h: 37 }, { g: 'Palicourea', n: 249, h: 13 }, { g: 'Pandanus', n: 313, h: 6 }, { g: 'Phyllanthus', n: 178, h: 17 }, { g: 'Pouteria', n: 219, h: 3 }, { g: 'Prunus', n: 223, h: 41 }, { g: 'Psychotria', n: 457, h: 7 }, { g: 'Quercus', n: 424, h: 39 }, { g: 'Rhododendron', n: 240, h: 37 }, { g: 'Saurauia', n: 189, h: 1 }, { g: 'Shorea', n: 186, h: 18 }, { g: 'Solanum', n: 206, h: 27 }, { g: 'Sorbus', n: 266, h: 14 }, { g: 'Swartzia', n: 185, h: 9 }, { g: 'Symplocos', n: 279, h: 12 }, { g: 'Syzygium', n: 1090, h: 32 }, { g: 'Terminalia', n: 238, h: 33 },
]

function GenusBars() {
  const rows = [...GENERA].sort((a, b) => b.n - a.n).slice(0, 14), max = rows[0].n
  return (
    <svg
      viewBox="0 0 640 430"
      className="fig"
      role="img"
      aria-label="Fourteen of the largest tree genera; bar length is species count, the filled part is species with any compound on record."
    >
      {rows.map((g, i) => {
        const y = 14 + i * 29, L = (g.n / max) * 430, S = (g.h / g.n) * L
        return (
          <g key={g.g}>
            <text x="150" y={y + 12} textAnchor="end" className="gname">{g.g}</text>
            <rect x="160" y={y} width={L} height="16" fill={C.sage} stroke={C.moss} strokeWidth=".9" />
            <rect x="160" y={y} width={S} height="16" fill={C.forest} opacity=".92" className="bar" style={{ animationDelay: `${0.1 + i * 0.05}s` }} />
            <text x={160 + L + 8} y={y + 12} className="gnum">{g.h} of {g.n.toLocaleString()}</text>
          </g>
        )
      })}
    </svg>
  )
}

function AgeRings() {
  const trees = [
    { n: 'Pinus longaeva', c: 'Great Basin bristlecone pine', y: 4800, k: '13 compounds on record' },
    { n: 'Sequoiadendron giganteum', c: 'Giant sequoia', y: 3200, k: '45 compounds on record' },
    { n: 'Sequoia sempervirens', c: 'Coast redwood', y: 2200, k: '45 compounds on record' },
    { n: 'Taxus brevifolia', c: 'Pacific yew', y: 2000, k: '67 compounds, including paclitaxel' },
  ]
  return (
    <div className="ages">
      {trees.map((t) => {
        const R = 30 + 78 * Math.sqrt(t.y / 4800), n = Math.round(t.y / 300)
        return (
          <figure key={t.n} className="age">
            <svg viewBox="0 0 230 230" aria-hidden>
              {Array.from({ length: n }).map((_, i) => (
                <circle
                  key={i}
                  cx="115"
                  cy="115"
                  r={R * ((i + 1) / n)}
                  fill="none"
                  stroke={i === n - 1 ? C.forest : C.ink}
                  strokeOpacity={i === n - 1 ? 0.8 : 0.18}
                  strokeWidth={i === n - 1 ? 1.3 : 0.7}
                />
              ))}
            </svg>
            <figcaption>
              <i>{t.n}</i>
              <span>{t.c}, up to {t.y.toLocaleString()} years</span>
              <span className="dim">{t.k}</span>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}

const css = `
body:has(.ht) .site-header, body:has(.ht) > footer, body:has(.ht) .monitor { display:none !important }
.ht{ --paper:${C.paper}; --tint:${C.tint}; --sagebg:${C.sage}; --ink:${C.ink}; --soft:${C.soft}; --mute:${C.mute};
  --rule:${C.rule}; --forest:${C.forest}; --deep:${C.deep}; --leaf:${C.leaf}; --moss:${C.moss}; --rust:${C.rust};
  --grid:rgba(35,77,51,.055); --grid-major:rgba(35,77,51,.1);
  color:var(--ink); background:var(--paper); font-family:var(--font-body); font-size:var(--t-body); line-height:1.7;
  color-scheme:light }
.ht *{ box-sizing:border-box }
.ht .paper{ background-image:
    linear-gradient(var(--grid-major) 1px, transparent 1px), linear-gradient(90deg, var(--grid-major) 1px, transparent 1px),
    linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size:120px 120px,120px 120px,24px 24px,24px 24px; background-position:-1px -1px }
.ht a{ color:inherit }
.ht a:focus-visible, .ht .btn:focus-visible{ outline:2px solid var(--forest); outline-offset:3px }
.ht .wrap{ max-width:1200px; margin:0 auto; padding:0 24px }
.ht .kicker{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.2em; text-transform:uppercase; color:var(--forest); margin:0 }
.ht .mast{ display:flex; justify-content:space-between; align-items:baseline; gap:16px; flex-wrap:wrap;
  padding:20px 0 14px; border-bottom:1px solid var(--rule) }
.ht .mast b{ font-family:var(--font-display); font-weight:500; font-size:25px; letter-spacing:-.02em }
.ht .mast span{ font-size:var(--t-small); color:var(--soft) }
.ht .mast span em{ font-family:var(--font-display); font-style:italic; color:var(--forest) }
.ht h1{ font-family:var(--font-display); font-weight:400; font-size:var(--t-display); line-height:1.04;
  letter-spacing:-.025em; margin:clamp(34px,5vw,60px) 0 20px; max-width:19ch }
.ht h1 em{ font-style:italic; color:var(--forest) }
.ht .lede{ font-size:clamp(17px,1.5vw,19px); line-height:1.7; color:var(--soft); max-width:62ch; margin:0 0 28px }
.ht .lede b{ color:var(--ink); font-weight:600 }
.ht .btns{ display:flex; gap:16px 26px; flex-wrap:wrap; align-items:center; margin-bottom:clamp(34px,5vw,54px) }
.ht .btn{ display:inline-block; background:var(--forest); color:#fff; padding:17px 30px; text-decoration:none;
  font-family:var(--font-body); font-size:var(--t-label); font-weight:600; letter-spacing:.24em; text-transform:uppercase;
  transition:background .25s ease }
.ht .btn:hover{ background:var(--deep); color:#fff }
.ht .btn.ghost{ background:transparent; color:var(--ink); border:1px solid var(--ink) }
.ht .btn.ghost:hover{ background:var(--ink); color:#fff }
.ht .tl{ color:var(--forest); text-decoration:underline; text-underline-offset:4px; font-size:var(--t-small);
  letter-spacing:.02em; padding:10px 0; display:inline-block }
.ht figure.fr{ margin:0; border:1px solid var(--rule); background:var(--paper); padding:clamp(14px,2.4vw,26px) }
.ht .fr-h{ display:flex; justify-content:space-between; gap:10px; font-family:var(--font-mono); font-size:var(--t-label);
  letter-spacing:.16em; text-transform:uppercase; color:var(--mute); margin:0 0 12px }
.ht .fr-h span:first-child{ color:var(--forest) }
.ht figcaption.cap{ margin-top:14px; font-size:var(--t-small); line-height:1.6; color:var(--soft); max-width:64ch }
.ht .tlc{ width:100%; height:auto; display:block }
.ht .tlab{ font-family:var(--font-mono); font-size:11px; fill:${C.mute} }
.ht .tcmp{ font-family:var(--font-display); font-style:italic; font-size:14px; fill:${C.forest} }
.ht .tsp{ font-family:var(--font-display); font-style:italic; font-size:13px; fill:${C.ink} }
.ht .tsp.un{ fill:${C.mute} }
.ht .tq{ font-family:var(--font-display); font-size:30px; fill:${C.moss} }
.ht .tzero{ font-family:var(--font-mono); font-size:11px; fill:${C.rust} }
.ht .wet{ transform-box:fill-box; transform-origin:bottom; animation:ht-rise 2.8s cubic-bezier(.3,.6,.3,1) .2s both }
.ht .spot{ opacity:0; animation:ht-show .7s ease-out forwards }
@keyframes ht-rise{ from{ transform:scaleY(0) } to{ transform:scaleY(1) } }
@keyframes ht-show{ to{ opacity:1 } }
.ht .bar{ transform-box:fill-box; transform-origin:left; animation:ht-grow 1.2s ease-out both }
@keyframes ht-grow{ from{ transform:scaleX(0) } to{ transform:scaleX(1) } }
.ht section{ padding:clamp(60px,8vw,112px) 24px; border-bottom:1px solid var(--rule) }
.ht section.tint{ background:var(--tint) }
.ht section > .in{ max-width:1200px; margin:0 auto }
.ht h2{ font-family:var(--font-display); font-weight:400; font-size:var(--t-h2); line-height:1.04; letter-spacing:-.025em;
  margin:0 0 20px; max-width:26ch }
.ht h2 em{ font-style:italic; color:var(--forest) }
.ht .deck{ font-size:var(--t-body); line-height:1.7; color:var(--soft); max-width:64ch; margin:0 0 18px }
.ht .deck b{ color:var(--ink); font-weight:600 }
.ht .cols{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.2fr); gap:clamp(32px,6vw,80px); align-items:start }
.ht .num{ font-variant-numeric:lining-nums tabular-nums; color:var(--ink); font-weight:600 }
.ht .gname{ font-family:var(--font-display); font-style:italic; font-size:14px; fill:${C.ink} }
.ht .gnum{ font-family:var(--font-mono); font-size:11px; fill:${C.soft} }
.ht .fig{ width:100%; height:auto; display:block }
.ht .bignum{ background:var(--forest); border-bottom:1px solid var(--deep) }
.ht .huge{ font-family:var(--font-display); font-weight:300; font-size:clamp(84px,17vw,230px); line-height:.86;
  letter-spacing:-.04em; margin:0; color:#fff }
.ht .huge-sub{ font-family:var(--font-display); font-size:clamp(20px,2.4vw,30px); line-height:1.35; max-width:36ch;
  margin:18px 0 0; color:#D8E6D2 }
.ht .ages{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr)); gap:20px; margin-top:34px }
.ht .age{ margin:0 } .ht .age svg{ width:100%; max-width:200px; height:auto; display:block; margin:0 auto 10px }
.ht .age figcaption{ display:flex; flex-direction:column; font-size:var(--t-small); line-height:1.5; text-align:center }
.ht .age i{ font-family:var(--font-display); font-style:italic; font-size:18px; color:var(--ink) }
.ht .age span{ color:var(--soft) } .ht .dim{ color:var(--mute) }
.ht .record{ display:grid; grid-template-columns:86px 1fr; gap:0 26px; max-width:900px; margin:0 }
.ht .record dt{ font-family:var(--font-mono); font-size:var(--t-small); color:var(--forest); padding:16px 0 0;
  border-top:1px solid var(--rule) }
.ht .record dd{ margin:0; padding:16px 0; border-top:1px solid var(--rule); color:var(--soft); max-width:62ch }
.ht .record dd b{ color:var(--ink); font-weight:600 }
.ht .targets{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr)); gap:0;
  border-top:1px solid var(--ink); margin:34px 0 0 }
.ht .target{ padding:22px 26px 26px 0; border-bottom:1px solid var(--rule) }
.ht .target + .target{ border-inline-start:1px solid var(--rule); padding-inline-start:26px }
.ht .target h3{ font-family:var(--font-display); font-weight:500; font-size:21px; letter-spacing:-.01em; margin:10px 0 10px;
  color:var(--ink) }
.ht .target h3 i{ font-style:italic }
.ht .target p{ margin:0 0 12px; font-size:var(--t-small); line-height:1.65; color:var(--soft) }
.ht .target p b{ color:var(--ink); font-weight:600 }
.ht .target dl{ margin:14px 0 0; font-size:var(--t-small); line-height:1.6 }
.ht .target dt{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.14em; text-transform:uppercase;
  color:var(--mute); margin-top:10px }
.ht .target dd{ margin:2px 0 0; color:var(--soft) }
.ht .state{ display:inline-block; font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.16em;
  text-transform:uppercase; padding:3px 8px; border:1px solid var(--moss); color:var(--forest); background:var(--sagebg) }
.ht .state.none{ border-color:#E6CFC6; color:var(--rust); background:#FBF3F1 }
.ht ol.method{ list-style:none; counter-reset:m; padding:0; margin:28px 0 0 }
.ht ol.method li{ counter-increment:m; display:grid; grid-template-columns:52px 1fr; gap:20px; padding:20px 0;
  border-top:1px solid var(--rule); max-width:900px }
.ht ol.method li:before{ content:'0' counter(m); font-family:var(--font-mono); font-size:var(--t-small);
  color:var(--forest); padding-top:4px }
.ht ol.method b{ font-weight:600; display:block; color:var(--ink) }
.ht ol.method div{ color:var(--soft) }
.ht .facts{ list-style:none; padding:0; margin:0; max-width:64ch }
.ht .facts li{ position:relative; padding:14px 0 14px 26px; border-top:1px solid var(--rule); color:var(--soft) }
.ht .facts li:last-child{ border-bottom:1px solid var(--rule) }
.ht .facts li:before{ content:'+'; position:absolute; left:2px; top:13px; font-family:var(--font-mono); color:var(--forest) }
.ht .facts li b{ color:var(--ink); font-weight:600 }
.ht .tiers{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr)); gap:0;
  border:1px solid var(--rule); background:var(--paper); margin:30px 0 28px }
.ht .tier{ padding:26px; border-inline-end:1px solid var(--rule) }
.ht .tier:last-child{ border-inline-end:0; background:var(--sagebg) }
.ht .tier .amt{ font-family:var(--font-display); font-size:42px; font-weight:400; line-height:1; letter-spacing:-.025em;
  margin:10px 0 4px; color:var(--ink) }
.ht .tier > span{ font-size:var(--t-small); color:var(--soft) }
.ht .tier ul{ padding-inline-start:18px; margin:14px 0 0; font-size:var(--t-small); line-height:1.6; color:var(--soft) }
.ht .honest{ max-width:74ch; font-size:var(--t-small); line-height:1.7; color:var(--soft);
  border-inline-start:3px solid var(--rust); padding-inline-start:18px; margin:4px 0 0 }
.ht .honest b{ color:var(--ink); font-weight:600 }
.ht .refs{ list-style:none; padding:0; margin:26px 0 0; max-width:88ch; font-size:var(--t-small); line-height:1.65;
  color:var(--soft) }
.ht .refs li{ padding:10px 0; border-top:1px solid var(--rule) }
.ht .refs a{ color:var(--forest); text-decoration:underline; text-underline-offset:3px }
.ht .foot{ padding:36px 24px 56px; font-size:var(--t-small); color:var(--soft) }
.ht .foot b{ font-family:var(--font-display); font-weight:500; font-size:19px; color:var(--ink) }
.ht .foot nav{ display:flex; gap:8px 24px; flex-wrap:wrap; margin:12px 0 16px }
.ht .foot nav a{ color:var(--forest); text-decoration:underline; text-underline-offset:3px }
.ht .foot .fine{ display:block; max-width:84ch; color:var(--mute); font-size:13px; line-height:1.6 }
@media (max-width:900px){
  .ht .cols{ grid-template-columns:1fr }
  .ht .target + .target{ border-inline-start:0; padding-inline-start:0 }
  .ht .target{ padding-inline-end:0 }
  .ht .tier{ border-inline-end:0; border-bottom:1px solid var(--rule) }
  .ht section{ padding-left:16px; padding-right:16px }
  .ht .wrap{ padding:0 16px }
}
@media (prefers-reduced-motion:reduce){ .ht .wet,.ht .spot,.ht .bar{ animation:none; opacity:1; transform:none } }
`

// Screening targets. Status language is deliberate: nothing has been screened, no lab has agreed.
const TARGETS = [
  {
    tag: 'Target 01',
    name: <>Lyme and its co&#8209;infections</>,
    latin: <><i>Borrelia burgdorferi</i>, <i>Bartonella</i>, <i>Babesia</i></>,
    body: (
      <>
        <p>
          This is the one target where a botanical screen has already been run, and it is why we think the method is
          worth extending. A 2020 screen of fifteen natural and botanical medicines against <i>B. burgdorferi</i>{' '}
          reported that <b>seven extracts had better activity in the lab against the non-growing, stationary-phase
          form than the comparison antibiotics doxycycline and cefuroxime</b>{' '}&mdash; the form standard treatment
          leaves behind. The same paper is strict about the limit: on subculture, only one extract eradicated the
          culture. Several extracts tested had little or no activity at all.
        </p>
        <p>
          Follow-ups from the same group reported activity against stationary-phase <i>Bartonella henselae</i>{' '}and{' '}
          <i>Babesia duncani</i>. All of it is in a dish. And every one of those papers tested herbs, roots and
          vines: one tree, black walnut, was among the actives. <b>The trees were never in the library.</b>
        </p>
      </>
    ),
    assay: 'Stationary-phase and biofilm-like cultures, SYBR Green I / propidium iodide viability, then subculture to test eradication rather than suppression.',
    gap: 'The method is published and proven. What is missing is tree extracts in the library.',
    state: 'Published precedent',
    none: false,
  },
  {
    tag: 'Target 02',
    name: <>Group A strep</>,
    latin: <><i>Streptococcus pyogenes</i></>,
    body: (
      <>
        <p>
          The classic PANS trigger, and the one our families describe most: antibiotics help, then the child is lost
          again. The forms that would explain that &mdash; strep in <b>throat and adenoid biofilm</b>, strep{' '}
          <b>surviving inside epithelial cells</b>, and antibiotic-tolerant <b>persisters</b>{' '}&mdash; are all
          described in the literature.
        </p>
        <p>
          What does not exist is a botanical library screened against them. The plant papers that do exist test one
          species at a time, against free-swimming bacteria, in the easy form. <b>There is no Group A strep
          equivalent of the Lyme screen, and we would like to run the first one.</b>
        </p>
      </>
    ),
    assay: 'Standard MIC first, then biofilm biomass and eradication of established biofilm, a gentamicin-protection assay for strep surviving inside epithelial cells, and stationary-phase tolerance — each benchmarked against penicillin.',
    gap: 'No botanical library screen against any of the treatment-surviving forms. Tree extracts untested.',
    state: 'Nothing screened',
    none: true,
  },
  {
    tag: 'Target 03',
    name: <>Mycoplasma</>,
    latin: <><i>Mycoplasma pneumoniae</i></>,
    body: (
      <>
        <p>
          Mycoplasma shows up again and again in our families&rsquo; records, often alongside strep. Macrolide
          resistance is now common in much of the world, and the organism has no cell wall, so the antibiotics that
          work on strep do nothing here.
        </p>
        <p>
          It is also the emptiest field of the four. <i>M. pneumoniae</i>{' '}grows slowly in fastidious medium, and the
          usual color readout for &ldquo;is it alive&rdquo; does not work on it &mdash; which is probably why
          natural-product libraries skipped it. A veterinary group solved that years ago with an acid-production
          readout and used it to screen 21 plants against animal Mycoplasma species. <b>Nobody has pointed that
          method at the human one.</b>
        </p>
      </>
    ),
    assay: 'Broth microdilution in SP4 medium read as color-changing units — the pH-indicator method validated for plant extracts against slow-growing Mycoplasma — with subculture to separate killing from inhibition.',
    gap: 'No botanical screen against the human species. Tree extracts untested.',
    state: 'Nothing screened',
    none: true,
  },
  {
    tag: 'Target 04',
    name: <>Epstein&#8209;Barr virus</>,
    latin: <>Human herpesvirus 4</>,
    body: (
      <>
        <p>
          Most adults carry EBV for life. For a subset of children, a mono-like illness is the point the parents
          circle on the timeline. The virus persists latently in B cells and reactivates into lytic replication, and
          reactivation is what a screen can actually measure.
        </p>
        <p>
          This is the most developed field of the four: groups in Taiwan have screened dietary compounds and driven
          plant fractions down to single molecules using EBV reactivation as the readout, and one dietary compound
          has reached a randomized trial. The assays work and the precedent is strong. <b>The trees, again, have
          never been in the library.</b>
        </p>
      </>
    ),
    assay: 'Latently infected B-cell and nasopharyngeal lines, induced reactivation, immediate-early and early lytic protein and transcript readouts plus viral DNA, with host-cell toxicity always run alongside.',
    gap: 'Dietary compounds and plant fractions screened; no tree has been.',
    state: 'Nothing screened',
    none: true,
  },
] as const

// Every citation below was checked against PubMed or Crossref. Nothing is cited that was not read.
const REFS = [
  {
    k: 'The precedent, cited precisely',
    body: (
      <>
        Feng J, Leone J, Schweig S, Zhang Y. Evaluation of natural and botanical medicines for activity against
        growing and non-growing forms of <i>B. burgdorferi</i>. <i>Frontiers in Medicine</i>{' '}2020;7:6. PMID 32154254
        &middot;{' '}
        <a href="https://doi.org/10.3389/fmed.2020.00006" rel="noopener">doi:10.3389/fmed.2020.00006</a>. Seven of
        fifteen extracts tested at 1% had good activity against stationary-phase <i>B. burgdorferi</i>{' '}compared with
        the control antibiotics doxycycline and cefuroxime; on 21-day subculture only one, <i>Cryptolepis
        sanguinolenta</i>, eradicated the culture. Six of the agents tested had little or no activity. In vitro
        only. Funded by the Bay Area Lyme Foundation and the Steven &amp; Alexandra Cohen Foundation. A
        concentration in a dish is not a dose, and nothing in that paper tells a parent what to give a child.
      </>
    ),
  },
  {
    k: 'The co-infection follow-ups',
    body: (
      <>
        Zhang Y, Alvarez-Manzo H, Leone J, Schweig S, Zhang Y. Botanical medicines demonstrate inhibitory activity
        against <i>Babesia duncani</i>. <i>Frontiers in Cellular and Infection Microbiology</i>{' '}2021;11:624745. PMID
        33763384 &middot; <a href="https://doi.org/10.3389/fcimb.2021.624745" rel="noopener">doi:10.3389/fcimb.2021.624745</a>.{' '}
        Ma X, Leone J, Schweig S, Zhang Y. Botanical medicines with activity against stationary phase{' '}
        <i>Bartonella henselae</i>. <i>Infectious Microbes &amp; Diseases</i>{' '}2021;3:158&ndash;167.{' '}
        <a href="https://doi.org/10.1097/IM9.0000000000000069" rel="noopener">doi:10.1097/IM9.0000000000000069</a>.
      </>
    ),
  },
  {
    k: 'Why the strep gap is a gap',
    body: (
      <>
        The forms are well described &mdash; stationary-phase survival in <i>S. pyogenes</i>{' '}(Wood DN et al.,{' '}
        <i>Journal of Bacteriology</i>{' '}2005;187:3319, PMID 15866916) and biofilm-grown strep persisting inside
        respiratory epithelium beyond 44 hours (Alamiri F et al., <i>Frontiers in Cellular and Infection
        Microbiology</i>{' '}2023;13:1146431, PMID 37234777). What we could not find, searching for it, is any botanical
        library screened against them. Single-plant work exists and some of it is good, but it is one species at a
        time.
      </>
    ),
  },
  {
    k: 'The Mycoplasma method already exists',
    body: (
      <>
        Muraina IA, Picard J, Eloff JN. Development of a reproducible method to determine minimum inhibitory
        concentration of plant extract against a slow-growing mycoplasmas organism. <i>Phytomedicine</i>{' '}
        2009;16:262&ndash;264. PMID 18835146. The same group then screened 21 plant species against animal
        Mycoplasma (<i>Pharmaceutical Biology</i>{' '}2010;48:1103, PMID 20819025). For the human organism, the
        standards and culture realities are set out in Waites KB et al., <i>Clinical Microbiology Reviews</i>{' '}
        2017;30:747, PMID 28539503.
      </>
    ),
  },
  {
    k: 'EBV: the screens that exist',
    body: (
      <>
        Wu CC et al., luteolin and the EBV immediate-early promoters, <i>Antiviral Research</i>{' '}2016;132:99, PMID
        27185626; Chang FR et al., inhibition of the EBV lytic cycle by moronic acid, <i>Antiviral Research</i>{' '}
        2010;85:490, PMID 19969023; Cui H et al., antiviral lignans from <i>Saururus chinensis</i>{' '}against EBV lytic
        replication, <i>Journal of Natural Products</i>{' '}2014;77:100, PMID 24359277. A randomized trial of a dietary
        compound in nasopharyngeal carcinoma remission has been reported (<i>European Journal of Cancer</i>{' '}
        2026;248:117445, PMID 42833136); we have not seen its outcome and make no claim about it.
      </>
    ),
  },
] as const

export default function UnheardTrees() {
  return (
    <div className="ht">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="paper">
        <div className="wrap">
          <header className="mast">
            <b>The Unheard Trees</b>
            <span>
              A research program of <a href="https://planbforpans.com" className="tl" style={{ fontSize: 'inherit', padding: 0 }}>Plan B for PANS</a>, <em>a nonprofit</em>
            </span>
          </header>

          <p className="kicker" style={{ marginTop: 28 }}>Natural products &middot; lab stage &middot; designed 2026</p>
          <h1>Nine in ten tree species have <em>never</em> been chemically examined.</h1>
          <p className="lede">
            Trees gave medicine aspirin, quinine and paclitaxel. Of the <b>58,015</b>{' '}tree species on Earth, only{' '}
            <b>6,417</b>{' '}have a single compound on record. We want to screen the rest against the infections that
            keep children sick &mdash; Lyme and its co-infections, Group A strep, Mycoplasma and Epstein-Barr virus
            &mdash; starting with the forms those infections take when antibiotics stop working.
          </p>
          <div className="btns">
            <a className="btn" href="#support">Fund the first screen</a>
            <a className="btn ghost" href="#partner">Partner with us</a>
            <a className="tl" href={`${APP}/join?src=trees`}>Follow the research</a>
          </div>

          <figure className="fr">
            <p className="fr-h"><span>Fig. 1</span><span>Thin-layer chromatography &middot; vanillin stain</span></p>
            <Plate />
            <figcaption className="cap">
              Run a plant extract on a chromatography plate and its compounds separate into spots. Each studied tree
              here sits beside a close relative that has never been examined. Same genus. No chemistry on record.
            </figcaption>
          </figure>
        </div>
      </div>

      <section className="bignum">
        <div className="in">
          <p className="huge">51,598</p>
          <p className="huge-sub">tree species with no chemistry on record. Not one compound. Not one test.</p>
        </div>
      </section>

      <section>
        <div className="in cols">
          <div>
            <p className="kicker">The gap, measured</p>
            <h2>Most of the forest has <em>never been read</em>.</h2>
            <p className="deck">
              We matched every species in Botanic Gardens Conservation International&rsquo;s GlobalTreeSearch against
              LOTUS, the open global database of natural-product chemistry.
            </p>
            <p className="deck">
              <span className="num">6,417</span> of <span className="num">58,015</span> tree species have at least one
              compound on record. Only <span className="num">525</span> have fifty or more. The other{' '}
              <span className="num">51,598</span> have none.
            </p>
          </div>
          <figure className="fr">
            <p className="fr-h"><span>Fig. 2</span><span>1,000 marks &middot; 58 species each</span></p>
            <DotField />
            <figcaption className="cap">Filled: species with any compound on record.</figcaption>
          </figure>
        </div>
      </section>

      <section className="tint">
        <div className="in cols">
          <figure className="fr">
            <p className="fr-h"><span>Fig. 3</span><span>Largest tree genera</span></p>
            <GenusBars />
            <figcaption className="cap">Outline: species in the genus. Filled: species with any compound on record.</figcaption>
          </figure>
          <div>
            <p className="kicker">Where to start</p>
            <h2>Even the great genera are <em>mostly unread</em>.</h2>
            <p className="deck">
              <i>Syzygium</i>, the genus of clove, has 1,090 tree species. Thirty-two have been studied.{' '}
              <i>Eugenia</i>{' '}has 822; fifteen have.
            </p>
            <p className="deck">
              Related species tend to make related compounds. A 2012 analysis of about 20,000 plants found that
              medicinal plants cluster on the same branches of the plant family tree, in cultures that never met. The
              unstudied relatives of trees that already gave us medicine are where we start.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="in">
          <p className="kicker">What we would screen first</p>
          <h2>Four infections that keep <em>driving</em> these children.</h2>
          <p className="deck">
            Plan B&rsquo;s registry is what makes this list specific rather than hypothetical: we can see which
            infections keep coming up in which children, and in what order. Every target below is screened at the
            lab bench only. <b>Nothing here has been screened yet, and no laboratory has agreed to run it.</b>{' '}The
            Lyme precedent is published work we are citing, not a collaboration.
          </p>
          <div className="targets">
            {TARGETS.map((t) => (
              <div className="target" key={t.tag}>
                <p className="kicker">{t.tag}</p>
                <h3>{t.name}</h3>
                <p style={{ marginTop: -6 }}>{t.latin}</p>
                {t.body}
                <dl>
                  <dt>Assay it needs</dt>
                  <dd>{t.assay}</dd>
                  <dt>The gap</dt>
                  <dd>{t.gap}</dd>
                </dl>
                <p style={{ marginTop: 16 }}>
                  <span className={t.none ? 'state none' : 'state'}>{t.state}</span>
                </p>
              </div>
            ))}
          </div>
          <ul className="refs">
            {REFS.map((r) => (
              <li key={r.k}><b>{r.k}.</b>{' '}{r.body}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tint">
        <div className="in">
          <p className="kicker">The historical record</p>
          <h2>When trees were tested, they <em>gave us medicine</em>.</h2>
          <dl className="record">
            <dt>1763</dt>
            <dd>
              <b>Willow.</b>{' '}Edward Stone notices willow growing where fevers are common, tests the bark on about
              fifty patients, and reports it to the Royal Society. Salicin is isolated in 1828; aspirin follows in
              1899.
            </dd>
            <dt>1820</dt>
            <dd><b>Cinchona.</b>{' '}Quinine is isolated from the bark Andean healers used for fever. It treats malaria for the next century.</dd>
            <dt>1962</dt>
            <dd>
              <b>Pacific yew.</b>{' '}A government botanist collects yew bark for the National Cancer Institute&rsquo;s
              screen of thousands of plants. It becomes paclitaxel, approved in 1992.
            </dd>
            <dt>2020</dt>
            <dd>
              <b>Lyme persisters.</b>{' '}A funded botanical screen reports seven plant extracts with better lab
              activity than the comparison antibiotics against the non-growing form of the Lyme bacterium &mdash;
              and is equally clear that only one of them eradicated it on subculture.
            </dd>
            <dt>2023</dt>
            <dd><b>Birch bark.</b>{' '}A gel made from birch bark extract is approved by the FDA for a rare blistering skin disease, from six months of age.</dd>
          </dl>
        </div>
      </section>

      <section>
        <div className="in">
          <p className="kicker">The oldest living things</p>
          <h2>Thousands of years of <em>chemistry</em>, almost unread.</h2>
          <p className="deck">
            A tree that stands for thousands of years survives every fungus, insect and drought by chemistry, much of
            it stored in heartwood, bark and resin. The Pacific yew, once studied, gave us paclitaxel. No tree is
            ever harmed for this work: material comes from fallen wood, garden-grown specimens and herbarium
            collections.
          </p>
          <AgeRings />
        </div>
      </section>

      <section className="tint" id="partner">
        <div className="in cols">
          <div>
            <p className="kicker">Why Plan B can run this</p>
            <h2>Most screens look for a disease. We <em>start from the children</em>.</h2>
            <p className="deck">
              We are a nonprofit, not a laboratory. What we bring is the thing natural-product programs usually
              lack: a defined population, already measured.
            </p>
            <a className="btn" href="mailto:rachel@planbforpans.com?subject=The%20Unheard%20Trees%20%E2%80%94%20lab%20partnership">
              Talk with Rachel
            </a>
          </div>
          <ul className="facts">
            <li>
              <b>A registry to aim the screen.</b>{' '}Plan B holds the records of more than 250 children with chronic
              inflammatory illness: labs, birth-to-now timelines and nightly symptom tracking. That tells us which
              infections drive which children, so a screen can be pointed at the organisms and the forms that
              actually matter.
            </li>
            <li>
              <b>The gap is already mapped.</b>{' '}The figures on this page are our own analysis of every tree species
              on Earth against the open chemistry record, published openly with the query behind it.
            </li>
            <li>
              <b>Sourcing through botanical gardens.</b>{' '}Vouchered, legally sourced material from living collections
              and herbaria, with permits and benefit-sharing agreements, and traditional knowledge used only with
              consent.
            </li>
            <li>
              <b>What we are looking for: a laboratory to lead.</b>{' '}We are seeking a natural-products or
              infectious-disease laboratory to run the assays and serve as principal investigator, a botanical
              garden to advise on selection and sourcing, and the funding to pay for both. None of these is in place
              yet.
            </li>
          </ul>
        </div>
      </section>

      <section>
        <div className="in">
          <p className="kicker">The program</p>
          <h2>How it would <em>work</em>.</h2>
          <ol className="method">
            <li><div><b>Select the trees.</b>{' '}Unstudied relatives of medicine-rich genera, the longest-lived species, and trees that stay healthy where pathogens and contamination are heavy.</div></li>
            <li><div><b>Source them legally.</b>{' '}Vouchered material from botanical-garden living collections and herbaria, under permits and benefit-sharing agreements. No tree is harmed and nothing is wild-collected by us.</div></li>
            <li><div><b>Extract and screen.</b>{' '}Standardized extracts against the four targets above, in the forms that survive treatment: biofilm, intracellular, stationary-phase and latent.</div></li>
            <li><div><b>Confirm or discard.</b>{' '}Every hit goes to subculture and a second assay, with host-cell toxicity run alongside, before anyone calls it active.</div></li>
            <li><div><b>Identify and publish.</b>{' '}Active compounds are isolated from confirmed hits, and every result, positive or negative, is published openly with the extracts documented.</div></li>
            <li><div><b>Match against the registry.</b>{' '}Separately and in parallel, we study which infections and immune gaps drive which children, so that a future hit has a population to test it in. That study is observational, and it is where any path toward patients would begin &mdash; years from a screen, under ethics review, with clinicians.</div></li>
          </ol>
        </div>
      </section>

      <section className="tint" id="support">
        <div className="in">
          <p className="kicker">Status: designed &middot; seeking lab partners and funding</p>
          <h2>Fund the <em>first screen</em>.</h2>
          <p className="deck">
            Planning estimates. Final budgets are set with whichever laboratory agrees to run the assays, and every
            tier below starts with the lab partner, not the trees.
          </p>
          <div className="tiers">
            <div className="tier">
              <p className="kicker">Pilot</p>
              <div className="amt">$150,000</div>
              <span>100 species, one target, 12 months</span>
              <ul>
                <li>Selection, legal sourcing and extraction</li>
                <li>One organism, screened in its treatment-surviving form</li>
                <li>Confirmed hits re-run; all results published</li>
              </ul>
            </div>
            <div className="tier">
              <p className="kicker">Program</p>
              <div className="amt">$750,000</div>
              <span>1,000 species, four targets, 2 years</span>
              <ul>
                <li>Lyme and co-infections, strep, Mycoplasma, EBV</li>
                <li>Includes redwood, sequoia and bristlecone material</li>
                <li>Active compounds identified from every confirmed hit</li>
              </ul>
            </div>
            <div className="tier">
              <p className="kicker">Founding partner</p>
              <div className="amt">$2M+</div>
              <span>A standing program, 5 years</span>
              <ul>
                <li>A continuing screen with gardens and laboratories</li>
                <li>A permanent open atlas of tree chemistry</li>
                <li>Founding recognition</li>
              </ul>
            </div>
          </div>
          <div className="btns">
            <a className="btn" href="mailto:rachel@planbforpans.com?subject=The%20Unheard%20Trees">Talk with Rachel</a>
            <a className="btn ghost" href="https://planbforpans.com/donate">Give now</a>
          </div>
          <p className="honest">
            <b>Where this actually stands.</b>{' '}Nothing has been screened. No laboratory has agreed to run it, and no
            scientist or institution named or cited on this page is a partner or has endorsed this program; we cite
            published work only. We promise rigor and open results, and we promise them whether the answer is yes or
            no. We do not promise a treatment. Several tree products are dangerous, especially for children
            (camphor, eucalyptus and tea tree oils by mouth, willow bark, wild cherry bark, ginkgo seeds), which is
            why this work belongs in laboratories and not in a kitchen.
          </p>
        </div>
      </section>

      <footer className="wrap foot">
        <b>The Unheard Trees</b>
        <span style={{ display: 'block', marginTop: 4 }}>
          A research program of <a href="https://planbforpans.com">Plan B for PANS</a>, a Colorado nonprofit.
        </span>
        <nav>
          <a href="https://planbforpans.com">Plan B for PANS</a>
          <a href="https://askminta.org">Ask Minta</a>
          <a href={`${APP}/join?src=trees`}>Mailing list</a>
          <a href="https://planbforpans.com/donate">Donate</a>
          <a href="mailto:rachel@planbforpans.com?subject=The%20Unheard%20Trees">Contact</a>
        </nav>
        <span className="fine">
          Data: BGCI GlobalTreeSearch v1.10 and LOTUS natural products via Wikidata, queried November 19, 2026.
          Exact-name matching undercounts synonyms, so the number of examined species is, if anything, a little
          higher and the gap a little smaller. Educational information only; not medical advice, and nothing here is
          a treatment recommendation.
        </span>
      </footer>
    </div>
  )
}
