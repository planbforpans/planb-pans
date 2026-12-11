// The drawings for the five step pages, from the site's line-art set (the same plates as the homepage's steps).
// Illustrations only: never a real child.

export function PhoneFig() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <p className="ph-date">Tonight &middot; Tue</p>
        <p className="ph-title">How was today?</p>
        {[
          { k: 'Rage', v: 3, w: 30 },
          { k: 'OCD', v: 4, w: 40 },
          { k: 'Food', v: 6, w: 60 },
          { k: 'Sleep', v: 7, w: 70 },
        ].map((r, i) => (
          <div key={r.k} className="ph-row">
            <span>{r.k}</span><b>{r.v}</b>
            <div className="ph-track"><i style={{ ['--w' as string]: `${r.w}%`, animationDelay: `${0.3 + i * 0.25}s` }} /></div>
          </div>
        ))}
        <p className="ph-note">+ Sister home with a sore throat</p>
        <div className="ph-spark">{[5, 7, 4, 8, 6, 7, 5].map((h, i) => <span key={i} style={{ height: `${h * 10}%`, animationDelay: `${1.4 + i * 0.08}s` }} />)}</div>
        <p className="ph-saved">Saved ✓ &nbsp;7 nights &middot; full analytics</p>
      </div>
    </div>
  )
}

export function DotsFig() {
  return (
    <svg className="fig-svg" viewBox="0 0 300 150" aria-hidden="true">
      {[[40, 36], [80, 104], [120, 56], [170, 116], [210, 46], [250, 92], [60, 76], [150, 28], [230, 128], [100, 132], [190, 84], [270, 36]].map(([x, y], i) => <circle key={i} className="dot" cx={x} cy={y} r="3.2" style={{ animationDelay: `${i * 0.07}s` }} />)}
      <path className="draw link" d="M120 56 L150 28 L210 46 L190 84 L120 56" />
      {[[120, 56], [150, 28], [210, 46], [190, 84]].map(([x, y], i) => <circle key={i} className="hit" cx={x} cy={y} r="5.5" style={{ animationDelay: `${1.5 + i * 0.15}s` }} />)}
    </svg>
  )
}

export function TubesFig() {
  return (
    <svg className="fig-svg tubes" viewBox="0 0 300 150" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 34 + i * 44
        const missing = i === 2 || i === 4
        return (
          <g key={i}>
            <rect x={x} y="20" width="22" height="104" rx="11" className="tube" />
            <rect x={x - 3} y="14" width="28" height="10" rx="2" className={missing ? 'cap cap-miss' : 'cap'} />
            {!missing && <rect x={x + 2} y="44" width="18" height="78" rx="9" className="liquid" style={{ animationDelay: `${0.2 + i * 0.15}s` }} />}
            {missing && <text x={x + 11} y="140" textAnchor="middle" className="miss">to run</text>}
          </g>
        )
      })}
    </svg>
  )
}

export function BirthToNowFig() {
  return (
    <svg className="fig-svg cr-fig" viewBox="0 0 300 120" aria-hidden="true">
      <line className="yr" x1="16" y1="84" x2="284" y2="84" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <line key={i} className="tick" x1={16 + i * 33.5} y1="80" x2={16 + i * 33.5} y2="88" style={{ animationDelay: `${i * 0.06}s` }} />)}
      {[[30, 50], [74, 40], [118, 56], [160, 36], [204, 48], [246, 42]].map(([x, y], i) => <rect key={i} className="doc" x={x} y={y} width="18" height="24" rx="1" />)}
      <circle className="lens" cx="170" cy="50" r="26" />
      <line className="lens" x1="189" y1="69" x2="206" y2="86" />
      <text x="16" y="108">Birth</text>
      <text x="284" y="108" textAnchor="end">Now</text>
    </svg>
  )
}

// Minta's star mark (the same drawing as the app's).
const STAR = 'M0,-27 C2,-27 3,-26 4,-24 L9.8,-10.4 L24.5,-9 C27.6,-8.7 28.4,-5.6 26.2,-3.6 L15,6.2 L18.4,20.6 C19.1,23.6 16.4,25.4 13.8,23.9 L0,15.8 L-13.8,23.9 C-16.4,25.4 -19.1,23.6 -18.4,20.6 L-15,6.2 L-26.2,-3.6 C-28.4,-5.6 -27.6,-8.7 -24.5,-9 L-9.8,-10.4 L-4,-24 C-3,-26 -2,-27 0,-27 Z'

export function MintaStar({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true" style={{ flex: '0 0 auto', display: 'block' }}>
      <circle r="50" fill="#2E6E70" />
      <path d={STAR} fill="#FFFFFF" transform="translate(0 2) scale(1.05)" />
    </svg>
  )
}

// A short troubleshooting exchange, with a made-up child.
export function MintaChatFig() {
  return (
    <div className="mchat" aria-label="An example conversation with Minta, with a made-up child">
      <style dangerouslySetInnerHTML={{ __html: MCHAT_CSS }} />
      <p className="me">Three bad nights in a row. She was doing so well. What changed?</p>
      <div className="her">
        <MintaStar size={28} />
        <div>
          <p>Looking at Maya&rsquo;s nights: her rage scores were falling until Tuesday. On Sunday you logged her sister home with a sore throat.</p>
          <p>That pattern is worth a question for her doctor: a strep swab for Maya <em>and</em> her sister.</p>
          <p className="fine">I&rsquo;m not a doctor. Want me to write this up as a note for the visit?</p>
        </div>
      </div>
    </div>
  )
}

const MCHAT_CSS = `
.mchat{display:flex;flex-direction:column;gap:14px;font-size:15px;line-height:1.55}
.mchat p{margin:0}
.mchat .me{align-self:flex-end;max-width:86%;background:var(--teal);color:#fff;padding:12px 15px;border-radius:16px 16px 4px 16px}
.mchat .her{display:flex;align-items:flex-end;gap:10px;max-width:96%}
.mchat .her>div{background:#fff;border:1px solid var(--sand);padding:14px 16px;border-radius:16px 16px 16px 4px;display:grid;gap:8px;color:var(--ink)}
.mchat .fine{font-size:13.5px;color:var(--ink-soft)}
`

// One night, told to Minta (/daily-tracker, 2026-12-11: tracking IS talking to Minta). A made-up child, never a real family's.
export function TrackerChatFig() {
  return (
    <div className="phone tchat" aria-label="A real conversation with Minta during a flare, shared by a Plan B parent">
      <style dangerouslySetInnerHTML={{ __html: TCHAT_CSS }} />
      <div className="phone-screen">
        <p className="ph-date">Day 4 of a flare &middot; 9:06 PM &middot; Minta</p>
        <div className="tc-msgs">
          <p className="tc-me" style={{ animationDelay: '.3s' }}>Two days ago he seemed 80% better. Why is he so bad now?</p>
          <p className="tc-her" style={{ animationDelay: '1s' }}>I went back through his log. His supplements have been off for six days for the blood draw, and every time they&rsquo;ve stopped, he&rsquo;s gotten worse. And a new sore throat started Sunday, the same day the intrusive thoughts jumped. Tomorrow: restart the supplements with breakfast.</p>
          <p className="tc-tags" style={{ animationDelay: '1.7s' }}><span>Supplements off &middot; 6 days</span><span>Sore throat &middot; Sun</span></p>
          <p className="tc-sep" style={{ animationDelay: '2.2s' }}>Two days later &middot; blood results</p>
          <p className="tc-her" style={{ animationDelay: '2.8s' }}>The blood is back: it&rsquo;s strep. His strep antibody went from 553 to 675. The antibiotic is aimed at the right target. Next: throat swabs for everyone in the house, to find where it keeps coming from.</p>
        </div>
        <p className="ph-saved">Saved ✓ &nbsp;sleep &middot; food &middot; meds &middot; who&rsquo;s sick</p>
      </div>
    </div>
  )
}

const TCHAT_CSS = `
.tchat .tc-msgs{display:flex;flex-direction:column;gap:9px;margin:14px 0 auto}
.tchat .tc-msgs p{margin:0;font-size:12.5px;line-height:1.45;padding:8px 11px;max-width:90%;opacity:0;animation:tcMsg .5s ease forwards}
.tchat .tc-her{align-self:flex-start;background:#fff;border:1px solid var(--sand);color:var(--ink);border-radius:12px 12px 12px 3px}
.tchat .tc-me{align-self:flex-end;background:var(--teal);color:#fff;border-radius:12px 12px 3px 12px}
.tchat .tc-sep{align-self:center;font-family:var(--font-mono);font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--teal);margin:6px 0 2px;padding:0!important;background:none;border:0}
.tchat .tc-tags{align-self:flex-end;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px;padding:0!important;background:none;border:0}
.tchat .tc-tags span{font-family:var(--font-mono);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal);border:1px solid var(--teal-light,#9cc);border-radius:3px;padding:2px 5px;background:#fff}
@keyframes tcMsg{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tchat .tc-msgs p{animation:none;opacity:1}}
`
