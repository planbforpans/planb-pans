// "Everything in Plan B" (Rachel, 2026-11-30: "We are more than a tracker. We have a physician
// directory, a field map, Minta, and more. We need to really sell this."). The sell, right after
// the hero: tiles 1-8 are the free tools. The Case Review is NOT free, so it sits apart, below the
// grid, as one quiet line (CORE: no hard sell). The podcast's weekly one is labeled as such.
// `compact` is the /start version.

import { FREE_EXCEPT_ONE } from '@/lib/plan-b-order'

type Tile = { n: string; title: string; line: string; href?: string; cta: string; soon?: boolean; tag?: string; also?: { href: string; cta: string }; icon: JSX.Element }

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const TILES: Tile[] = [
  {
    n: '01', title: 'The daily tracker', line: 'Behaviors are symptoms. One minute a night shows what moves.', href: '/why-track', cta: 'Why we track',
    icon: <svg viewBox="0 0 64 40" {...S}><path d="M2 30 L14 30 L18 30 L22 10 L27 36 L31 22 L35 30 L62 30" /><circle cx="22" cy="10" r="2.2" fill="var(--signal)" stroke="none" /></svg>,
  },
  {
    n: '02', title: 'Your free Synthesis', line: 'Every lab read together: what’s missing, and what to ask for.', href: '/sample-synthesis', cta: 'See a sample',
    icon: <svg viewBox="0 0 64 40" {...S}><rect x="14" y="3" width="26" height="34" rx="1.5" /><path d="M19 11 H35 M19 17 H35 M19 23 H29" /><circle cx="44" cy="26" r="7" /><path d="M49 31 L56 38" /></svg>,
  },
  {
    n: '03', title: 'Minta', line: 'Your 24/7 PANS guide. Troubleshoot together, every day.', href: '/minta', cta: 'Meet Minta', tag: 'Free to try',
    icon: <svg viewBox="0 0 64 40" {...S}><path d="M10 6 H46 a4 4 0 0 1 4 4 V24 a4 4 0 0 1 -4 4 H26 L17 35 V28 H10 a4 4 0 0 1 -4 -4 V10 a4 4 0 0 1 4 -4 Z" /><circle cx="19" cy="17" r="1.4" fill="currentColor" /><circle cx="28" cy="17" r="1.4" fill="currentColor" /><circle cx="37" cy="17" r="1.4" fill="currentColor" /><path d="M54 8 L58 4 M56 14 H61" /></svg>,
  },
  {
    n: '04', title: 'Practitioner directory', line: 'PANS-literate doctors, with parent reviews: insurance? Did they help?', href: '/directory', cta: 'Find a doctor',
    icon: <svg viewBox="0 0 64 40" {...S}><path d="M32 37 C32 37 18 24 18 15 a14 14 0 0 1 28 0 C46 24 32 37 32 37 Z" /><path d="M32 9 V20 M26.5 14.5 H37.5" /></svg>,
  },
  {
    n: '05', title: 'The Field Guide', line: 'The map of infections, labs and treatments, and how to get each one.', href: '/learn', cta: 'Open the map',
    icon: <svg viewBox="0 0 64 40" {...S}><path d="M6 8 L22 3 L42 9 L58 4 V32 L42 37 L22 31 L6 36 Z" /><path d="M22 3 V31 M42 9 V37" /><path d="M28 20 l4 4 l8 -9" stroke="var(--teal-light)" /></svg>,
  },
  {
    n: '06', title: 'Research hub', line: 'New research in plain language, including interventions for non-speakers.', href: '/research', cta: 'Read the research',
    also: { href: '/for-autism/non-speakers', cta: 'Non-speakers' },
    icon: <svg viewBox="0 0 64 40" {...S}><path d="M26 3 V15 L14 34 a2.5 2.5 0 0 0 2 4 H48 a2.5 2.5 0 0 0 2 -4 L38 15 V3" /><path d="M22 3 H42 M19 27 H45" /><circle cx="29" cy="32" r="1.3" fill="currentColor" /><circle cx="36" cy="30" r="1.8" fill="currentColor" /></svg>,
  },
  {
    n: '07', title: 'Uncensored parent community', href: 'https://app.planbforpans.com/community', line: 'Included with your free Synthesis: you’re automatically in, with a group of families like yours to chat with in the app. Talk about anything.', cta: 'Visit the community', soon: true,
    icon: <svg viewBox="0 0 64 40" {...S}><circle cx="20" cy="13" r="5.5" /><circle cx="44" cy="13" r="5.5" /><circle cx="32" cy="17" r="6.5" /><path d="M10 36 a10 10 0 0 1 16 -8 M54 36 a10 10 0 0 0 -16 -8 M20 38 a12 12 0 0 1 24 0" /></svg>,
  },
  {
    n: '08', title: 'Podcast', line: 'Plan B for PANS, the podcast: new research made usable, and Case Files, one free Case Review a week.', href: '/podcast', cta: 'Listen',
    icon: <svg viewBox="0 0 64 40" {...S}><rect x="26" y="3" width="12" height="21" rx="6" /><path d="M20 17 a12 12 0 0 0 24 0 M32 29 V36 M25 37 H39" /><path d="M12 12 a22 22 0 0 0 0 14 M52 12 a22 22 0 0 1 0 14" stroke="var(--teal-light)" /></svg>,
  },
]

const CSS = `
.eip{position:relative;overflow:hidden;background:var(--ink);color:#F3F1EA;padding:clamp(64px,9vw,120px) 24px clamp(56px,8vw,104px);border-top:1px solid #000}
.eip::before{content:"";position:absolute;inset:0;pointer-events:none;background:
  radial-gradient(900px 420px at 85% -10%,rgba(46,110,112,.38),transparent 60%),
  radial-gradient(700px 380px at -10% 110%,rgba(163,36,47,.16),transparent 60%),
  linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px) 0 0/100% 32px,
  linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px) 0 0/32px 100%}
.eip-in{position:relative;max-width:1180px;margin:0 auto}
.eip-top{display:flex;justify-content:space-between;align-items:baseline;gap:16px;flex-wrap:wrap;border-bottom:1px solid rgba(243,241,234,.22);padding-bottom:14px;margin-bottom:clamp(26px,4vw,44px);font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:rgba(243,241,234,.62)}
.eip h2{font-family:var(--font-display);font-weight:400;font-size:clamp(46px,8.4vw,112px);line-height:.92;letter-spacing:-.03em;margin:0 0 clamp(14px,2vw,22px);color:#F3F1EA}
.eip h2 em{font-style:italic;color:var(--teal-light)}
.eip-dek{font-size:clamp(17px,1.5vw,21px);line-height:1.55;color:#F3F1EA;max-width:620px;margin:0 0 clamp(34px,5vw,56px)}
.eip-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid rgba(243,241,234,.22);border-left:1px solid rgba(243,241,234,.22)}
.eip-t{position:relative;display:flex;flex-direction:column;border-right:1px solid rgba(243,241,234,.22);border-bottom:1px solid rgba(243,241,234,.22);transition:background .35s ease;opacity:0;transform:translateY(14px);animation:eipIn .7s cubic-bezier(.2,.7,.2,1) forwards}
.eip-t:hover{background:rgba(156,199,195,.07)}
.eip-a{display:flex;flex-direction:column;flex:1;padding:clamp(20px,2.4vw,28px) clamp(18px,2vw,24px) 22px;color:inherit;text-decoration:none}
.eip-row{display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.18em;text-transform:uppercase;color:rgba(243,241,234,.55)}
.eip-free{color:var(--ink);background:var(--teal-light);padding:3px 7px 2px;letter-spacing:.16em;font-weight:600}
.eip-soon{color:#F3F1EA;border:1px solid rgba(243,241,234,.5);padding:2px 7px 1px;letter-spacing:.16em}
.eip-ic{display:block;width:74px;height:46px;margin:22px 0 18px;color:#F3F1EA;transition:transform .45s cubic-bezier(.2,.7,.2,1),color .3s}
.eip-ic svg{width:100%;height:100%;display:block}
.eip-t:hover .eip-ic{transform:translateX(4px);color:var(--teal-light)}
.eip-h{font-family:var(--font-display);font-weight:400;font-size:clamp(24px,2.2vw,30px);line-height:1.08;margin:0 0 10px;color:#F3F1EA}
.eip-l{font-size:var(--t-small);line-height:1.6;color:rgba(243,241,234,.74);margin:0 0 18px;flex:1}
.eip-go{font-size:var(--t-small);font-weight:600;color:var(--teal-light)}
.eip-go i{display:inline-block;font-style:normal;transition:transform .3s}
.eip-t:hover .eip-go i{transform:translateX(5px)}
.eip-also{display:block;padding:0 clamp(18px,2vw,24px) 22px;margin-top:-10px;font-size:12px;color:rgba(243,241,234,.62);text-decoration:underline;text-underline-offset:3px}
.eip-foot{display:flex;justify-content:space-between;align-items:baseline;gap:18px 32px;flex-wrap:wrap;margin-top:clamp(26px,4vw,40px)}
.eip-tag{font-family:var(--font-display);font-size:clamp(20px,2vw,26px);line-height:1.3;margin:0;color:#F3F1EA}
.eip-tag em{color:var(--teal-light)}
.eip-cr{font-size:var(--t-small);color:rgba(243,241,234,.7);margin:0}
.eip-cr a{color:#F3F1EA;text-decoration:underline;text-underline-offset:3px}
.eip-re{position:relative;margin-top:clamp(28px,4vw,44px);border:1px solid rgba(243,241,234,.22);padding:clamp(22px,3vw,36px) clamp(18px,3vw,36px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(18px,3vw,40px);align-items:center;background:rgba(46,110,112,.12)}
.eip-re-g{width:100%;height:110px;fill:none;stroke:rgba(243,241,234,.55);stroke-width:1.4;vector-effect:non-scaling-stroke}
.eip-re-g .eip-re-out{stroke:var(--teal-light);stroke-width:2.4}
.eip-re-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal-light);margin:0 0 10px}
.eip-re-h{font-family:var(--font-display);font-size:clamp(22px,2.4vw,32px);line-height:1.22;margin:0 0 14px;color:#F3F1EA}
.eip-re-h em{color:rgba(243,241,234,.8)}
.eip-re-l{display:flex;gap:22px;flex-wrap:wrap;margin:0;font-size:var(--t-small);font-weight:600}
.eip-re-l a{color:var(--teal-light);text-decoration:none}
@media (max-width:760px){.eip-re{grid-template-columns:1fr}.eip-re-g{height:80px}}
@keyframes eipIn{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.eip-t{animation:none;opacity:1;transform:none}}
@media (max-width:980px){.eip-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:540px){.eip{padding-left:16px;padding-right:16px}.eip-grid{grid-template-columns:1fr}.eip-ic{margin:16px 0 12px}}
.eip.cmp{padding:clamp(48px,7vw,80px) 16px}
.eip.cmp h2{font-size:clamp(36px,5.6vw,64px)}
.eip.cmp .eip-ic{width:56px;height:35px;margin:14px 0 12px}
.eip.cmp .eip-l{margin-bottom:12px}
`

export default function EverythingInPlanB({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`eip${compact ? ' cmp' : ''}`} id="everything" aria-labelledby="eip-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="eip-in">
        {!compact && (
          <div className="eip-top" aria-hidden="true">
            <span>Inside this issue</span>
            <span>Eight tools · One research engine</span>
          </div>
        )}
        <h2 id="eip-title">Everything in <em>Plan B.</em></h2>
        <p className="eip-dek"><strong>{FREE_EXCEPT_ONE}</strong></p>
        <ul className="eip-grid">
          {TILES.map((t, i) => {
            const body = (
              <>
                <span className="eip-row"><span>Fig. {t.n}</span>{t.soon ? <span className="eip-soon">Coming soon</span> : <span className="eip-free">{t.tag || 'Free'}</span>}</span>
                <span className="eip-ic" aria-hidden="true">{t.icon}</span>
                <h3 className="eip-h">{t.title}</h3>
                <p className="eip-l">{t.line}</p>
                {t.href && <span className="eip-go">{t.cta} <i>&rarr;</i></span>}
              </>
            )
            return (
              <li key={t.n} className="eip-t" style={{ animationDelay: `${120 + i * 70}ms` }}>
                {t.href ? <a className="eip-a" href={t.href}>{body}</a> : <div className="eip-a">{body}</div>}
                {t.also && <a className="eip-also" href={t.also.href} {...(t.also.href.startsWith('http') ? { rel: 'noopener', target: '_blank' } : {})}>{t.also.cta} &rarr;</a>}
              </li>
            )
          })}
        </ul>
        <div className="eip-re">
          <svg className="eip-re-g" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 30 L300 30 L330 30 L345 4 L360 52 L372 22 L385 30 L620 30 L1200 30" />
            <path d="M0 62 L420 62 L440 62 L452 42 L464 80 L476 62 L760 62 L1200 62" />
            <path d="M0 94 L540 94 L560 94 L572 70 L584 110 L596 94 L1200 94" />
            <path className="eip-re-out" d="M760 62 C900 62 960 60 1200 60" />
          </svg>
          <div className="eip-re-t">
            <p className="eip-re-k">Fig. 09 &middot; The research engine</p>
            <p className="eip-re-h">Plan B is also a research engine. <em>Every family who tracks, with no names attached, helps us learn why kids get stuck and how they get out.</em></p>
            <p className="eip-re-l"><a href="/why-track">Why we track &rarr;</a><a href="/research">The research hub &rarr;</a></p>
          </div>
        </div>
        <div className="eip-foot">
          <p className="eip-tag">The tools are free. A parent-built 501(c)(3) nonprofit. <em className="tagline">Together we get out.</em></p>
          <p className="eip-cr">Want Rachel to work your case? <a href="/case-review">Case Review &rarr;</a></p>
        </div>
      </div>
    </section>
  )
}

// "Also free" (2026-11-30 clean pass, "say each thing once"): the homepage's four steps already explain the
// tracker, the Synthesis and Minta, so the homepage shows only the tools the steps don't: one slim strip,
// the same drawings, one line each.
const ALSO = ['04', '05', '06', '07', '08']

const ALSO_CSS = `
.af{padding:clamp(56px,7vw,96px) 24px;background:var(--cream-light);border-bottom:1px solid var(--sand)}
.af-in{max-width:1200px;margin:0 auto}
.af-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px;border-top:1px solid var(--ink);padding-top:16px}
.af-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(14px,2vw,28px)}
.af-list a{display:flex;flex-direction:column;gap:6px;min-height:44px;color:var(--ink);text-decoration:none}
.af-ic{width:52px;height:32px;color:var(--teal);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.af-ic svg{width:100%;height:100%;display:block}
.af-list a:hover .af-ic{transform:translateX(4px)}
.af-h{display:inline;font-family:var(--font-display);font-size:var(--t-h3);line-height:1.1;margin:4px 0 0}
.af-list a:hover .af-h{color:var(--teal)}
.af-l{font-size:var(--t-small);line-height:1.5;color:var(--ink-soft);margin:0}
.af-soon{font-family:var(--font-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin-left:6px;vertical-align:middle}
@media (max-width:980px){.af-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:540px){.af{padding-left:16px;padding-right:16px}.af-list{grid-template-columns:1fr}.af-list a{display:grid;grid-template-columns:52px minmax(0,1fr);gap:0 14px}.af-ic{grid-row:span 2}.af-h{margin:0}}
`

const ALSO_LINE: Record<string, string> = {
  '04': 'PANS-literate doctors, with parent reviews.',
  '05': 'Infections, labs and treatments, and how to get each.',
  '06': 'New research in plain language.',
  '07': 'Families like yours, in the app. Included with your Synthesis.',
  '08': 'Case Files: one free Case Review a week.',
}

export function AlsoFree() {
  return (
    <section className="af" aria-labelledby="af-title">
      <style dangerouslySetInnerHTML={{ __html: ALSO_CSS }} />
      <div className="af-in">
        <p className="af-k" id="af-title">Also free in Plan B</p>
        <ul className="af-list">
          {TILES.filter((t) => ALSO.includes(t.n)).map((t) => (
            <li key={t.n}>
              <a href={t.href} {...(t.href?.startsWith('http') ? { rel: 'noopener' } : {})}>
                <span className="af-ic" aria-hidden="true">{t.icon}</span>
                <span>
                  <span className="af-h">{t.title}</span>{t.soon && <span className="af-soon">Soon</span>}
                  <p className="af-l">{ALSO_LINE[t.n]}</p>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
