// The Field Guide's drawn figures: one per chapter, in the site's plate style
// (graph paper, ink line, teal + signal red). Every label is a fact from the
// guides they sit beside. Lines with .fg-draw ink themselves in on reveal.

function Paper({ id, w, h }: { id: string; w: number; h: number }) {
  return (
    <>
      <defs>
        <pattern id={id} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="var(--sand-light)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </>
  )
}

// Fig. 01: onset. PANS can arrive overnight, or creep in and flare with each illness.
export function OnsetFigure() {
  return (
    <svg viewBox="0 0 400 230" role="img" aria-label="Two ways PANS can start. One line jumps overnight. The other creeps up slowly, stepping higher after each illness.">
      <Paper id="fg-p1" w={400} h={230} />
      <line x1="30" y1="190" x2="388" y2="190" stroke="var(--sand-dark)" strokeWidth="1" />
      <line x1="30" y1="20" x2="30" y2="190" stroke="var(--sand-dark)" strokeWidth="1" />
      <text x="22" y="105" className="fg-tag" textAnchor="middle" transform="rotate(-90 22 105)">symptoms</text>
      <text x="388" y="210" className="fg-tag" textAnchor="end">time</text>
      {[118, 218, 312].map((x) => (
        <g key={x}>
          <path d={`M${x - 6} 198 L${x} 190 L${x + 6} 198 Z`} fill="var(--signal)" />
          <line x1={x} y1="190" x2={x} y2="40" stroke="var(--signal)" strokeWidth="0.8" strokeDasharray="2 5" opacity=".55" />
        </g>
      ))}
      <text x="118" y="218" className="fg-tag" textAnchor="middle" style={{ fill: 'var(--signal)' }}>illness</text>
      <path className="fg-draw" d="M32 176 L112 174 L126 60 L170 56 L220 62 L270 54 L320 60 L384 56" stroke="var(--ink)" />
      <path className="fg-draw fg-draw-2" d="M32 182 L100 178 L118 176 C124 150 132 150 140 168 L200 164 L218 160 C224 128 234 126 244 142 L300 138 L312 132 C318 100 330 98 340 112 L384 106" stroke="var(--teal)" />
      <text x="174" y="46" className="fg-lab">Overnight</text>
      <text x="384" y="162" className="fg-lab" textAnchor="end" style={{ fill: 'var(--teal)' }}>Creeps in, flares</text>
      <text x="384" y="178" className="fg-tag" textAnchor="end" style={{ fill: 'var(--teal)' }}>with each illness</text>
    </svg>
  )
}

// Fig. 02: the engine. Three parts, one connected system.
export function EngineFigure() {
  const parts: [number, number, string, string, string][] = [
    [112, 92, 'Methylation', 'maintenance', 'crew'],
    [308, 92, 'Detox', 'the drains', ''],
    [210, 206, 'Mitochondria', 'the batteries', ''],
  ]
  return (
    <svg viewBox="0 0 420 300" role="img" aria-label="The engine: methylation, the maintenance crew; detox, the drains; and mitochondria, the batteries; drawn as three linked circles, one connected system.">
      <Paper id="fg-p2" w={420} h={300} />
      <path className="fg-draw" d="M112 92 L308 92 L210 206 Z" stroke="var(--teal)" style={{ strokeWidth: 1.4 }} />
      {parts.map(([x, y, t, s1, s2]) => (
        <g key={t}>
          <circle cx={x} cy={y} r="64" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle className="fg-ring" cx={x} cy={y} r="71" fill="none" stroke="var(--teal)" strokeWidth="1" strokeDasharray="2 6" />
          <text x={x} y={y - 4} textAnchor="middle" className="fg-name">{t}</text>
          <text x={x} y={y + 16} textAnchor="middle" className="fg-tag" style={{ fontSize: 10.5 }}>{s1}</text>
          {s2 && <text x={x} y={y + 30} textAnchor="middle" className="fg-tag" style={{ fontSize: 10.5 }}>{s2}</text>}
        </g>
      ))}
      <text x="210" y="294" textAnchor="middle" className="fg-tag" style={{ fill: 'var(--teal)' }}>one connected system</text>
    </svg>
  )
}

// Fig. 03: the daily foundation runs under everything, alongside, never instead.
export function RailsFigure() {
  const stops: [number, string][] = [[60, 'Protocol'], [200, 'Drivers'], [340, 'Immune']]
  return (
    <svg viewBox="0 0 400 190" role="img" aria-label="Two parallel tracks. On top, the medical work: protocol, drivers, immune. Underneath, along the whole length, the daily foundation: food, the nervous system, meltdowns and screens.">
      <Paper id="fg-p3" w={400} h={190} />
      <text x="20" y="34" className="fg-tag">The medical work</text>
      <path className="fg-draw" d="M20 62 L380 62" stroke="var(--ink)" />
      {stops.map(([x, t]) => (
        <g key={t}>
          <circle cx={x} cy="62" r="6" fill="var(--ink)" />
          <text x={x} y="88" textAnchor="middle" className="fg-lab" style={{ fontSize: 15 }}>{t}</text>
          <line x1={x} y1="98" x2={x} y2="124" stroke="var(--teal)" strokeWidth="1" strokeDasharray="2 4" />
        </g>
      ))}
      <rect className="fg-band" x="20" y="126" width="360" height="26" fill="var(--teal)" opacity=".16" />
      <path className="fg-draw fg-draw-2" d="M20 126 L380 126 M20 152 L380 152" stroke="var(--teal)" />
      <text x="200" y="144" textAnchor="middle" className="fg-tag" style={{ fill: 'var(--teal-deep)', fontSize: 10 }}>food · nervous system · meltdowns · screens</text>
      <text x="20" y="176" className="fg-tag" style={{ fill: 'var(--teal)' }}>Daily foundation: alongside, never instead</text>
    </svg>
  )
}

// Fig. 04: the drivers. Several at once is the rule, not the exception.
export function DriversFigure() {
  const nodes: [number, number, string, string][] = [
    [200, 74, 'Infections', 'strep · Lyme · parasites'],
    [74, 196, 'Environment', 'mold'],
    [326, 196, 'Gut & mast cell', 'yeast · histamine'],
  ]
  return (
    <svg viewBox="0 0 400 320" role="img" aria-label="Your child at the center, with three kinds of drivers around them: infections, environment such as mold, and gut and mast cell. Underneath, in a dashed box, the low-risk therapies some families run in the background: biomagnetism, homeopathy, muscle testing.">
      <Paper id="fg-p4" w={400} h={320} />
      {nodes.map(([x, y, t, s]) => (
        <g key={t}>
          <path className="fg-draw" d={`M200 150 L${x} ${y}`} stroke="var(--ink)" style={{ strokeWidth: 1.4 }} />
          <circle cx={x} cy={y} r="8" fill="var(--teal)" />
          <circle className="fg-ring" cx={x} cy={y} r="15" fill="none" stroke="var(--teal)" strokeWidth="1" />
          <text x={x} y={y < 100 ? y - 44 : y + 38} textAnchor="middle" className="fg-lab">{t}</text>
          <text x={x} y={y < 100 ? y - 26 : y + 55} textAnchor="middle" className="fg-tag" style={{ fontSize: 10.5 }}>{s}</text>
        </g>
      ))}
      <circle cx="200" cy="150" r="42" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.6" />
      <text x="200" y="146" textAnchor="middle" className="fg-name" style={{ fontSize: 16 }}>Your</text>
      <text x="200" y="164" textAnchor="middle" className="fg-name" style={{ fontSize: 16 }}>child</text>
      <rect className="fg-draw fg-draw-2" x="12" y="270" width="376" height="42" stroke="var(--sand-dark)" strokeDasharray="4 5" style={{ strokeWidth: 1.2 }} />
      <text x="24" y="287" className="fg-tag" style={{ fill: 'var(--teal)', fontSize: 10.5 }}>Run in the background</text>
      <text x="24" y="304" className="fg-lab" style={{ fontSize: 14 }}>biomagnetism, homeopathy, muscle testing</text>
    </svg>
  )
}

// Fig. 05: immune treatment sorted by route, a plain fact about each.
export function RoutesFigure() {
  const cols: [number, string, string[], string][] = [
    [70, 'By mouth', ['LDN', 'Oral IgG (SBI)'], 'M52 40 C60 52 80 52 88 40'],
    [200, 'By nose', ['Intranasal', 'immunoglobulins'], 'M196 26 L188 48 L200 50'],
    [330, 'By vein', ['IVIG'], 'M330 22 C322 36 322 44 330 48 C338 44 338 36 330 22 Z'],
  ]
  return (
    <svg viewBox="0 0 400 222" role="img" aria-label="Immune treatments sorted by route. By mouth: LDN and oral IgG, SBI. By nose: intranasal immunoglobulins. By vein: IVIG.">
      <Paper id="fg-p5" w={400} h={222} />
      {cols.map(([x, t, items, glyph]) => (
        <g key={t}>
          <circle cx={x} cy="38" r="26" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.4" />
          <path className="fg-draw" d={glyph} stroke="var(--teal)" style={{ strokeWidth: 2 }} />
          <text x={x} y="92" textAnchor="middle" className="fg-tag" style={{ fill: 'var(--teal)' }}>{t}</text>
          <line x1={x} y1="102" x2={x} y2="118" stroke="var(--sand-dark)" strokeWidth="1" />
          {items.map((it, i) => (
            <text key={it} x={x} y={140 + i * 20} textAnchor="middle" className="fg-lab" style={{ fontSize: 15 }}>{it}</text>
          ))}
        </g>
      ))}
      <path className="fg-draw fg-draw-2" d="M20 190 L380 190" stroke="var(--ink)" />
      <text x="20" y="212" className="fg-tag">lighter touch</text>
      <text x="380" y="212" className="fg-tag" textAnchor="end">most involved</text>
    </svg>
  )
}

// Fig. 06: the deep menu as a depth gauge. Most families never go past the top line.
export function DepthFigure({ groups }: { groups: { label: string; n: number; caution?: boolean }[] }) {
  const top = 54
  const step = 52
  const end = top + step * groups.length + 6
  return (
    <svg viewBox={`0 0 360 ${end + 24}`} role="img" aria-label={`A depth gauge. At the top, the standard path ends; most families never need past here. Below it: ${groups.map((g) => `${g.label}, ${g.n} guides`).join('; ')}. The deepest band, in red, is real risks: expert supervision only.`}>
      <Paper id="fg-p6" w={360} h={end + 24} />
      <line x1="10" y1="30" x2="350" y2="30" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="6 4" />
      <text x="10" y="20" className="fg-tag" style={{ fill: 'var(--ink)' }}>The standard path ends here</text>
      <path className="fg-draw" d={`M40 30 L40 ${top + step * (groups.length - 1)}`} stroke="var(--teal)" />
      <path className="fg-draw fg-draw-2" d={`M40 ${top + step * (groups.length - 1)} L40 ${end}`} stroke="var(--signal)" style={{ strokeWidth: 3 }} />
      {groups.map((g, i) => {
        const y = top + step * i + 18
        const c = g.caution ? 'var(--signal)' : 'var(--teal)'
        return (
          <g key={g.label}>
            {g.caution && <rect x="52" y={y - 26} width="298" height="46" fill="url(#fg-hatch)" />}
            <line x1="32" y1={y} x2="48" y2={y} stroke={c} strokeWidth="1.6" />
            <text x="60" y={y + 5} className="fg-lab" style={{ fontSize: 16, fill: g.caution ? 'var(--signal)' : 'var(--ink)' }}>{g.label}</text>
            <text x="350" y={y + 5} className="fg-tag" textAnchor="end" style={{ fill: c }}>{g.n}</text>
          </g>
        )
      })}
      <defs>
        <pattern id="fg-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--signal)" strokeWidth="1" opacity=".18" />
        </pattern>
      </defs>
      <text x="10" y={end + 18} className="fg-tag">deeper = less studied, more involved</text>
    </svg>
  )
}

// Fig. 07: thirty questions from real cases, one square each, by topic.
export function TallyFigure({ groups }: { groups: { label: string; n: number }[] }) {
  const total = groups.reduce((s, g) => s + g.n, 0)
  const w = Math.max(400, 176 + Math.max(...groups.map((g) => g.n)) * 22)
  return (
    <svg viewBox={`0 0 ${w} ${groups.length * 30 + 34}`} role="img" aria-label={`${total} questions from real cases, by topic: ${groups.map((g) => `${g.label}, ${g.n}`).join('; ')}.`}>
      {groups.map((g, i) => (
        <g key={g.label}>
          <text x="0" y={i * 30 + 20} className="fg-tag" style={{ fill: 'var(--ink)' }}>{g.label}</text>
          {Array.from({ length: g.n }).map((_, j) => (
            <rect key={j} className="fg-sq" x={176 + j * 22} y={i * 30 + 6} width="16" height="16" fill={i % 2 ? 'var(--teal-light)' : 'var(--teal)'} stroke="var(--teal)" strokeWidth="1.3" style={{ ['--i' as string]: i * 3 + j }} />
          ))}
        </g>
      ))}
      <line x1="0" y1={groups.length * 30 + 10} x2={w} y2={groups.length * 30 + 10} stroke="var(--ink)" strokeWidth="1" />
      <text x="0" y={groups.length * 30 + 28} className="fg-tag">questions answered</text>
      <text x={w} y={groups.length * 30 + 28} className="fg-name" textAnchor="end" style={{ fontSize: 18 }}>{total}</text>
    </svg>
  )
}

// Fig. 00, the cover: the Field Guide as an open book, the six parts as stops on
// one drawn route, in the order a family meets them.
export function CoverFigure({ parts }: { parts: string[] }) {
  const stops: [number, number, 'start' | 'end'][] = [[104, 128, 'start'], [196, 196, 'start'], [112, 270, 'start'], [338, 118, 'start'], [424, 198, 'end'], [350, 280, 'start']]
  const lines = [96, 112, 296, 312]
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label={`The Field Guide drawn as an open book. A route runs across both pages through six numbered stops: ${parts.map((p, i) => `${i + 1}, ${p}`).join('; ')}.`}>
      <defs>
        <pattern id="fg-p0" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0 H0 V16" fill="none" stroke="var(--sand-light)" strokeWidth="1" />
        </pattern>
      </defs>
      <path d="M36 352 Q150 330 260 358 Q370 330 484 352" fill="none" stroke="var(--sand-dark)" strokeWidth="1" />
      <path d="M38 344 Q150 322 260 350 Q370 322 482 344" fill="none" stroke="var(--sand-dark)" strokeWidth="1" />
      <path d="M40 60 Q150 38 260 68 V340 Q150 312 40 334 Z" fill="url(#fg-p0)" stroke="var(--ink)" strokeWidth="1.6" />
      <path d="M260 68 Q370 38 480 60 V334 Q370 312 260 340 Z" fill="url(#fg-p0)" stroke="var(--ink)" strokeWidth="1.6" />
      <path d="M40 60 Q150 38 260 68 V340 Q150 312 40 334 Z M260 68 Q370 38 480 60 V334 Q370 312 260 340 Z" fill="var(--cream)" opacity=".55" />
      {lines.map((y) => (
        <g key={y} stroke="var(--sand)" strokeWidth="1.2">
          <path d={`M${y < 200 ? 300 : 64} ${y - 8} H${y < 200 ? 452 : 232}`} />
        </g>
      ))}
      <text x="64" y="84" className="fg-tag" style={{ fill: 'var(--teal)' }}>The Parent Field Guide</text>
      <text x="456" y="324" className="fg-tag" textAnchor="end">Fig. 00</text>
      <path className="fg-draw" d="M104 128 C140 150 176 166 196 196 C216 236 156 252 112 270 C176 304 246 158 338 118 C386 104 424 156 424 198 C424 240 384 270 350 280" stroke="var(--teal)" strokeDasharray="1 7" style={{ strokeWidth: 2.6 }} />
      <path className="fg-draw fg-draw-2" d="M104 128 C140 150 176 166 196 196 C216 236 156 252 112 270 C176 304 246 158 338 118 C386 104 424 156 424 198 C424 240 384 270 350 280" stroke="var(--ink)" style={{ strokeWidth: 1, opacity: 0.35 }} />
      {stops.map(([x, y, a], i) => (
        <g key={i} className="fg-ring" style={{ animationDelay: `${1.2 + i * 0.18}s` }}>
          <circle cx={x} cy={y} r="13" fill="var(--cream)" stroke={i === 0 ? 'var(--signal)' : 'var(--ink)'} strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" className="fg-tag" style={{ fill: 'var(--ink)', fontSize: 11, letterSpacing: 0 }}>{i + 1}</text>
          <text x={a === 'start' ? x + 20 : x - 20} y={y + 5} textAnchor={a} className="fg-lab" style={{ fontSize: 15 }}>{parts[i]}</text>
        </g>
      ))}
      <path d="M440 300 L470 258 L476 262 L446 304 L438 307 Z M466 263 L472 267" fill="var(--cream)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}
