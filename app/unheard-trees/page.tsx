import type { Metadata } from 'next'

// The Unheard Trees (Rachel, 2026-11-19; screening program added 2026-12-02).
// Served at unheardtrees.org / .com / theunheardtreesproject.com via middleware.ts.
//
// Design (Rachel, 2026-12-02): "Have it look similar to Plan B for PANS but with more greens."
// So this page is a sibling of planbforpans.com, not a separate brand: same editorial system
// (white ground, Bodoni Moda headings with one italic accent, Instrument Sans body, IBM Plex Mono
// labels at 11px tracked, hairline rules, square buttons). No Plan B child logo here.
//
// Rachel, later the same day, on the live page: "I hate that weird picture of the solvent front.
// Use warmer greens and no graph paper." And: "Maybe have some actual pictures of redwoods."
// So: the chromatography plate is gone (no lab glassware anywhere on this page), the graph-paper
// grid is gone, the cool forest green is now warm olive and moss, and the page opens on a real
// photograph of a redwood grove. Photographs are stored in public/unheard-trees/ (never hotlinked);
// both are public domain / CC0 and credited in the footer. Sources and licenses:
//   redwood-grove.jpg  - Shawn Miller / Library of Congress, "Grove of redwood trees in Redwood
//     National and State Parks," 2024-06-24. CC0 1.0. commons.wikimedia.org/wiki/File:Grove_of_
//     redwood_trees_in_Redwood_National_and_State_Parks,_June_24,_2024.jpg
//   giant-sequoias.jpg - National Park Service (NPGallery), "A group of five large sequoias near
//     Sunset Rock in the Giant Forest sequoia grove," Sequoia National Park. Public domain (work of
//     the U.S. federal government).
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

// Warm green palette (Rachel, 2026-12-02: "warmer greens and no graph paper"). Olive and moss with a
// warm undertone rather than the cool forest green this page started with. Contrast on white, measured:
// olive 7.8:1, soft text 7.9:1, mute 4.9:1, terracotta 5.9:1; moss and sage are fills and rules only.
const C = {
  paper: '#FFFFFF',
  tint: '#F7F6EF',
  sage: '#C9D3A8',
  sageSoft: '#E8EDD6',
  ink: '#20231E',
  soft: '#4E5349',
  mute: '#6F7369',
  rule: '#E2E2D8',
  olive: '#3E5A2B',
  deep: '#2B3F1D',
  moss: '#7A8B3A',
  terracotta: '#A8482E',
}

function rng(seed: number) {
  let x = seed >>> 0
  return () => {
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    return ((x >>> 0) % 100000) / 100000
  }
}

// Fig. 1: the whole forest as one tree. 580 leaves, each one 100 tree species; 64 are filled, which is
// the 6,417 species with any compound on record. The pale leaves are the 51,598 nobody has read.
// Replaced the chromatography plate that used to sit here (Rachel, 2026-12-02: "I hate that weird
// picture of the solvent front"). Nothing on this page is lab glassware now.
const LEAF_TOTAL = 580
const LEAF_LIT = 64

function Canopy() {
  const r = rng(58015)
  const W = 760, H = 560
  const cx = W / 2, cy = 232
  // Rejection-sample a crown: a wide, slightly flattened cloud, denser toward the middle.
  const pts: { x: number; y: number; a: number; s: number }[] = []
  let guard = 0
  while (pts.length < LEAF_TOTAL && guard < 200000) {
    guard++
    const x = r() * W, y = r() * (H - 160)
    const dx = (x - cx) / 300, dy = (y - cy) / 196
    const d = Math.sqrt(dx * dx + dy * dy)
    if (d > 1) continue
    // Thin the very edge so the crown reads as foliage rather than a disc.
    if (r() > 1 - d * 0.55) continue
    pts.push({ x, y, a: r() * 360, s: 0.78 + r() * 0.5 })
  }
  // Light the "read" leaves, spread through the crown rather than clumped.
  const lit = new Set<number>()
  while (lit.size < LEAF_LIT) lit.add(Math.floor(r() * pts.length))

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="fig canopy"
      role="img"
      aria-label={`A tree whose canopy is made of ${LEAF_TOTAL} leaves, each one standing for 100 tree species. ${LEAF_LIT} leaves are filled in: the species that have any chemistry on record. The rest are pale.`}
    >
      <defs>
        <radialGradient id="warmth" cx="50%" cy="40%" r="62%">
          <stop offset="0" stopColor={C.sageSoft} stopOpacity=".55" />
          <stop offset="1" stopColor={C.sageSoft} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx="312" ry="206" fill="url(#warmth)" />
      {/* Trunk and limbs, drawn once, warm and simple. */}
      <g fill="none" stroke={C.olive} strokeLinecap="round" opacity=".9">
        <path d={`M${cx} ${H - 26} L${cx} 300`} strokeWidth="13" />
        <path d={`M${cx} 352 C ${cx - 26} 318, ${cx - 70} 300, ${cx - 104} 268`} strokeWidth="7" />
        <path d={`M${cx} 336 C ${cx + 24} 304, ${cx + 68} 288, ${cx + 100} 258`} strokeWidth="7" />
        <path d={`M${cx} 306 C ${cx - 14} 276, ${cx - 40} 254, ${cx - 58} 226`} strokeWidth="5" />
        <path d={`M${cx} 300 C ${cx + 14} 272, ${cx + 38} 250, ${cx + 56} 222`} strokeWidth="5" />
        <path d={`M${cx} 292 L${cx} 244`} strokeWidth="5" />
      </g>
      <line x1="120" y1={H - 26} x2={W - 120} y2={H - 26} stroke={C.rule} strokeWidth="1.5" />
      {pts.map((p, i) => {
        const on = lit.has(i)
        return (
          <g
            key={i}
            transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.a.toFixed(0)}) scale(${p.s.toFixed(2)})`}
            className="leaf"
            style={{ animationDelay: `${(0.25 + (p.y / H) * 0.9 + r() * 0.5).toFixed(2)}s` }}
          >
            {/* One leaf: two arcs meeting at a point. */}
            <path
              d="M0 -7 C 5.2 -2.6, 5.2 2.6, 0 7 C -5.2 2.6, -5.2 -2.6, 0 -7 Z"
              fill={on ? C.olive : C.sageSoft}
              stroke={on ? C.olive : C.sage}
              strokeWidth={on ? 0 : 0.9}
            />
          </g>
        )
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
      viewBox="0 0 700 430"
      className="fig"
      role="img"
      aria-label="Fourteen of the largest tree genera; bar length is species count, the filled part is species with any compound on record."
    >
      {rows.map((g, i) => {
        const y = 14 + i * 29, L = (g.n / max) * 420, S = (g.h / g.n) * L
        return (
          <g key={g.g}>
            <text x="150" y={y + 12} textAnchor="end" className="gname">{g.g}</text>
            <rect x="160" y={y} width={L} height="16" fill={C.sage} stroke={C.moss} strokeWidth=".9" />
            <rect x="160" y={y} width={S} height="16" fill={C.olive} opacity=".92" className="bar" style={{ animationDelay: `${0.1 + i * 0.05}s` }} />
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
                  stroke={i === n - 1 ? C.olive : C.ink}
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
  --rule:${C.rule}; --olive:${C.olive}; --deep:${C.deep}; --moss:${C.moss}; --terracotta:${C.terracotta};
  --sagesoft:${C.sageSoft};
  color:var(--ink); background:var(--paper); font-family:var(--font-body); font-size:var(--t-body); line-height:1.7;
  color-scheme:light }
.ht *{ box-sizing:border-box }
.ht a{ color:inherit }
.ht a:focus-visible, .ht .btn:focus-visible{ outline:2px solid var(--olive); outline-offset:3px }
.ht .wrap{ max-width:1200px; margin:0 auto; padding:0 24px }
.ht .kicker{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.2em; text-transform:uppercase; color:var(--olive); margin:0 }
.ht .mast{ display:flex; justify-content:space-between; align-items:baseline; gap:16px; flex-wrap:wrap;
  padding:20px 0 14px; border-bottom:1px solid var(--rule) }
.ht .mast b{ font-family:var(--font-display); font-weight:500; font-size:25px; letter-spacing:-.02em }
.ht .mast span{ font-size:var(--t-small); color:var(--soft) }
.ht .mast span em{ font-family:var(--font-display); font-style:italic; color:var(--olive) }
.ht h1{ font-family:var(--font-display); font-weight:400; font-size:var(--t-display); line-height:1.04;
  letter-spacing:-.025em; margin:clamp(34px,5vw,60px) 0 20px; max-width:19ch }
.ht h1 em{ font-style:italic; color:var(--olive) }
.ht .lede{ font-size:clamp(17px,1.5vw,19px); line-height:1.7; color:var(--soft); max-width:62ch; margin:0 0 28px }
.ht .lede b{ color:var(--ink); font-weight:600 }
.ht .btns{ display:flex; gap:16px 26px; flex-wrap:wrap; align-items:center; margin-bottom:clamp(34px,5vw,54px) }
.ht .btn{ display:inline-block; background:var(--olive); color:#fff; padding:17px 30px; text-decoration:none;
  font-family:var(--font-body); font-size:var(--t-label); font-weight:600; letter-spacing:.24em; text-transform:uppercase;
  transition:background .25s ease }
.ht .btn:hover{ background:var(--deep); color:#fff }
.ht .btn.ghost{ background:transparent; color:var(--ink); border:1px solid var(--ink) }
.ht .btn.ghost:hover{ background:var(--ink); color:#fff }
.ht .tl{ color:var(--olive); text-decoration:underline; text-underline-offset:4px; font-size:var(--t-small);
  letter-spacing:.02em; padding:10px 0; display:inline-block }
.ht figure.fr{ margin:0; border:1px solid var(--rule); background:var(--paper); padding:clamp(14px,2.4vw,26px) }
.ht .fr-h{ display:flex; justify-content:space-between; gap:10px; font-family:var(--font-mono); font-size:var(--t-label);
  letter-spacing:.16em; text-transform:uppercase; color:var(--mute); margin:0 0 12px }
.ht .fr-h span:first-child{ color:var(--olive) }
.ht figcaption.cap{ margin-top:14px; font-size:var(--t-small); line-height:1.6; color:var(--soft); max-width:64ch }
.ht .tlc{ width:100%; height:auto; display:block }
.ht .tlab{ font-family:var(--font-mono); font-size:11px; fill:${C.mute} }
.ht .tcmp{ font-family:var(--font-display); font-style:italic; font-size:14px; fill:${C.olive} }
.ht .tsp{ font-family:var(--font-display); font-style:italic; font-size:13px; fill:${C.ink} }
.ht .tsp.un{ fill:${C.mute} }
.ht .tq{ font-family:var(--font-display); font-size:30px; fill:${C.moss} }
.ht .tzero{ font-family:var(--font-mono); font-size:11px; fill:${C.terracotta} }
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
.ht h2 em{ font-style:italic; color:var(--olive) }
.ht .deck{ font-size:var(--t-body); line-height:1.7; color:var(--soft); max-width:64ch; margin:0 0 18px }
.ht .deck b{ color:var(--ink); font-weight:600 }
.ht .cols{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.2fr); gap:clamp(32px,6vw,80px); align-items:start }
.ht .num{ font-variant-numeric:lining-nums tabular-nums; color:var(--ink); font-weight:600 }
.ht .gname{ font-family:var(--font-display); font-style:italic; font-size:14px; fill:${C.ink} }
.ht .gnum{ font-family:var(--font-mono); font-size:11px; fill:${C.soft} }
.ht .fig{ width:100%; height:auto; display:block }
.ht .bignum{ background:var(--olive); border-bottom:1px solid var(--deep) }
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
.ht .record dt{ font-family:var(--font-mono); font-size:var(--t-small); color:var(--olive); padding:16px 0 0;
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
  text-transform:uppercase; padding:3px 8px; border:1px solid var(--moss); color:var(--olive); background:var(--sagebg) }
.ht .state.none{ border-color:#E6CFC6; color:var(--terracotta); background:#FBF3F1 }
.ht ol.method{ list-style:none; counter-reset:m; padding:0; margin:28px 0 0 }
.ht ol.method li{ counter-increment:m; display:grid; grid-template-columns:52px 1fr; gap:20px; padding:20px 0;
  border-top:1px solid var(--rule); max-width:900px }
.ht ol.method li:before{ content:'0' counter(m); font-family:var(--font-mono); font-size:var(--t-small);
  color:var(--olive); padding-top:4px }
.ht ol.method b{ font-weight:600; display:block; color:var(--ink) }
.ht ol.method div{ color:var(--soft) }
.ht .facts{ list-style:none; padding:0; margin:0; max-width:64ch }
.ht .facts li{ position:relative; padding:14px 0 14px 26px; border-top:1px solid var(--rule); color:var(--soft) }
.ht .facts li:last-child{ border-bottom:1px solid var(--rule) }
.ht .facts li:before{ content:'+'; position:absolute; left:2px; top:13px; font-family:var(--font-mono); color:var(--olive) }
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
  border-inline-start:3px solid var(--terracotta); padding-inline-start:18px; margin:4px 0 0 }
.ht .honest b{ color:var(--ink); font-weight:600 }
.ht .refs{ list-style:none; padding:0; margin:26px 0 0; max-width:88ch; font-size:var(--t-small); line-height:1.65;
  color:var(--soft) }
.ht .refs li{ padding:10px 0; border-top:1px solid var(--rule) }
.ht .refs a{ color:var(--olive); text-decoration:underline; text-underline-offset:3px }
.ht .foot{ padding:36px 24px 56px; font-size:var(--t-small); color:var(--soft) }
.ht .foot b{ font-family:var(--font-display); font-weight:500; font-size:19px; color:var(--ink) }
.ht .foot nav{ display:flex; gap:8px 24px; flex-wrap:wrap; margin:12px 0 16px }
.ht .foot nav a{ color:var(--olive); text-decoration:underline; text-underline-offset:3px }
.ht .foot .fine{ display:block; max-width:84ch; color:var(--mute); font-size:13px; line-height:1.6 }
/* Documentary photography. Full-bleed, text beside the busy part of the frame, never on it,
   with a scrim so white type stays readable; field-report credit beneath or inside the frame. */
.ht .hero{ position:relative; display:flex; align-items:flex-end; min-height:clamp(540px,76vh,820px);
  overflow:hidden; background:#181C14; margin:0 0 clamp(8px,1vw,16px) }
.ht .hero-img{ position:absolute; inset:0; width:100%; height:100%; object-fit:cover; object-position:58% 46% }
.ht .hero::after{ content:''; position:absolute; inset:0; pointer-events:none; background:
  linear-gradient(100deg, rgba(18,22,14,.94) 0%, rgba(18,22,14,.86) 30%, rgba(18,22,14,.5) 56%, rgba(18,22,14,.16) 82%),
  linear-gradient(to top, rgba(18,22,14,.7), rgba(18,22,14,0) 42%) }
.ht .hero-copy{ position:relative; z-index:2; width:100%; max-width:1200px; margin:0 auto;
  padding:clamp(60px,9vw,130px) 24px clamp(76px,8vw,108px) }
.ht .hero-copy > *{ max-width:60ch }
.ht .hero h1{ color:#fff; margin:16px 0 20px; max-width:17ch }
.ht .hero h1 em{ color:var(--sagebg) }
.ht .hero .lede{ color:#E6E9DC; max-width:58ch }
.ht .hero .lede b{ color:#fff; font-weight:600 }
.ht .kicker.light{ color:var(--sagebg) }
.ht .tl.light{ color:#DEE5C8 }
.ht .hero .btn{ background:var(--sagebg); color:#1B2016; border:1px solid var(--sagebg) }
.ht .hero .btn:hover{ background:#fff; border-color:#fff; color:#1B2016 }
.ht .hero .btn.ghost{ background:transparent; color:#fff; border:1px solid rgba(255,255,255,.72) }
.ht .hero .btn.ghost:hover{ background:#fff; color:#1B2016 }
.ht .credit{ position:absolute; z-index:2; inset-inline-end:24px; bottom:14px; margin:0; max-width:60ch;
  text-align:end; font-family:var(--font-mono); font-size:10.5px; letter-spacing:.14em; text-transform:uppercase;
  color:rgba(255,255,255,.62) }
.ht figure.band{ margin:0 0 clamp(28px,3.5vw,44px) }
.ht figure.band img{ display:block; width:100%; height:clamp(300px,42vw,540px); object-fit:cover; object-position:50% 58% }
.ht figure.band figcaption{ max-width:1200px; margin:0 auto; padding:14px 24px 0; display:flex; gap:6px 32px;
  flex-wrap:wrap; justify-content:space-between; align-items:baseline; font-size:var(--t-small); line-height:1.6;
  color:var(--soft) }
.ht figure.band figcaption p{ margin:0; max-width:72ch }
.ht figure.band .src{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.14em;
  text-transform:uppercase; color:var(--mute); white-space:normal }
.ht .in.bandtext{ padding:clamp(44px,5.5vw,76px) 24px 0 }
/* The figures, set as a field table: thin rules, lining numerals, the source stated plainly. */
.ht .figset{ margin:26px 0 0; max-width:52ch; border-top:1px solid var(--ink) }
.ht .figset > div{ display:grid; grid-template-columns:minmax(0,auto) 1fr; gap:4px 20px; align-items:baseline;
  padding:14px 0; border-bottom:1px solid var(--rule) }
.ht .figset dt{ font-family:var(--font-display); font-weight:400; font-size:clamp(30px,3.4vw,40px); line-height:1;
  letter-spacing:-.025em; font-variant-numeric:lining-nums tabular-nums; color:var(--ink) }
.ht .figset dd{ margin:0; font-size:var(--t-small); line-height:1.5; color:var(--soft) }
.ht .figset .lead dt{ color:var(--olive) }
.ht .figset .lead dd{ color:var(--ink) }
.ht .srcline{ margin:16px 0 0; max-width:52ch; font-size:13px; line-height:1.6; color:var(--mute) }
.ht .leaf{ opacity:0; animation:ht-leaf .8s ease-out forwards }
/* Opacity only: a CSS transform here would override each leaf's SVG transform attribute
   and stack every leaf at the origin. */
@keyframes ht-leaf{ from{ opacity:0 } to{ opacity:1 } }
@media (max-width:640px){
  .ht .hero{ min-height:0 }
  .ht .hero-img{ position:relative; height:52vw; min-height:260px }
  .ht .hero::after{ background:linear-gradient(to top, rgba(18,22,14,.92) 46%, rgba(18,22,14,.25)); inset:auto 0 0 0; height:100% }
  .ht .hero{ display:block; background:#181C14 }
  .ht .hero-copy{ padding:24px 16px 40px }
  .ht .credit{ position:static; text-align:start; padding:0 16px; color:rgba(255,255,255,.6); margin-top:-24px }
}
@media (prefers-reduced-motion:reduce){ .ht .leaf{ animation:none; opacity:1; transform:none } }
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

      <div className="wrap">
        <header className="mast">
          <b>The Unheard Trees</b>
          <span>
            A research program of <a href="https://planbforpans.com" className="tl" style={{ fontSize: 'inherit', padding: 0 }}>Plan B for PANS</a>, <em>a nonprofit</em>
          </span>
        </header>
      </div>

      <div className="hero">
        <img
          className="hero-img"
          src="/unheard-trees/redwood-grove.jpg"
          width={1600}
          height={1066}
          alt="Morning light falling in shafts through a grove of coast redwoods in Redwood National and State Parks, California."
          fetchPriority="high"
        />
        <div className="hero-copy">
          <p className="kicker light">Natural products &middot; lab stage &middot; designed 2026</p>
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
            <a className="tl light" href={`${APP}/join?src=trees`}>Follow the research</a>
          </div>
        </div>
        <p className="credit">
          Coast redwoods, Redwood National and State Parks. Photograph by Shawn Miller, Library of Congress &middot; CC0
        </p>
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
            <dl className="figset">
              <div><dt>58,015</dt><dd>tree species on Earth</dd></div>
              <div><dt>6,417</dt><dd>with any compound on record</dd></div>
              <div><dt>525</dt><dd>with fifty or more</dd></div>
              <div className="lead"><dt>51,598</dt><dd>never chemically examined</dd></div>
            </dl>
            <p className="srcline">
              Source: BGCI GlobalTreeSearch v1.10 matched against LOTUS natural products via Wikidata, queried
              19 November 2026. Exact-name matching undercounts synonyms, so the examined share is, if anything,
              slightly higher.
            </p>
          </div>
          <figure className="fr">
            <p className="fr-h"><span>Fig. 1</span><span>580 leaves &middot; 100 species each</span></p>
            <Canopy />
            <figcaption className="cap">
              One tree standing for all of them. Each leaf is 100 tree species; the {LEAF_LIT} filled leaves are the
              species with any chemistry on record. The pale ones are the rest.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="tint">
        <div className="in cols">
          <figure className="fr">
            <p className="fr-h"><span>Fig. 2</span><span>Largest tree genera</span></p>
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

      <section className="hasband" style={{ paddingTop: 0, paddingInline: 0 }}>
        <figure className="band">
          <img
            src="/unheard-trees/giant-sequoias.jpg"
            width={1400}
            height={787}
            alt="Five giant sequoias standing in a row in the Giant Forest grove, Sequoia National Park, their fibrous trunks darkened at the base by old fire."
            loading="lazy"
          />
          <figcaption>
            <p>
              Giant sequoias near Sunset Rock, Giant Forest grove, Sequoia National Park. Fire scars at the base;
              the trees go on. Forty-five compounds from this species appear in the open chemistry record.
            </p>
            <span className="src">National Park Service &middot; Public domain</span>
          </figcaption>
        </figure>
        <div className="in bandtext">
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
        <span className="fine" style={{ marginTop: 10 }}>
          Photographs. Coast redwoods, Redwood National and State Parks: Shawn Miller, Library of Congress, 2024,{' '}
          <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a>, via Wikimedia
          Commons. Giant sequoias, Giant Forest grove, Sequoia National Park: National Park Service (NPGallery),
          public domain as a work of the U.S. federal government.
        </span>
      </footer>
    </div>
  )
}
