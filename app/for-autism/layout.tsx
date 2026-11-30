import type { Metadata } from 'next'
import { CONDITION_LINKS, conditionHref } from '../_components/conditions'
import { APP, NAV, SIGNUP, TOPICS, autismBase, hrefFor } from './_site'

// Plan B for Autism's own header and footer (Rachel, 2026-11-29: "Treat this as a separate site").
// The Plan B for PANS header and footer from the root layout step aside on every /for-autism page.
export const metadata: Metadata = {
  title: { default: 'Plan B for Autism', template: '%s · Plan B for Autism' },
  openGraph: { siteName: 'Plan B for Autism', type: 'website', locale: 'en_US' },
}

const css = `
body:has(.pab-site) > .site-header, body:has(.pab-site) > footer, body:has(.pab-site) > div:has(+ footer){ display:none !important }
.pab-site{ --dusk:#2E6E70; --ink:#1F2424; --rule:#E1E5E4; background:var(--cream); color:var(--ink) }
.pab-hd{ background:var(--cream); border-bottom:1px solid var(--rule); position:sticky; top:0; z-index:40 }
.pab-hd .in{ max-width:1080px; margin:0 auto; padding:10px 20px 0; display:flex; align-items:center; justify-content:space-between; gap:12px }
.pab-mark{ font-family: var(--f-bodoni), 'Bodoni Moda', Georgia, serif; font-size:clamp(22px,3vw,28px); text-decoration:none; color:var(--ink); min-height:44px; display:inline-flex; align-items:center; white-space:nowrap }
.pab-mark em{ color:var(--dusk) }
.pab-act{ display:flex; gap:8px; align-items:center }
.pab-act a{ min-height:44px; display:inline-flex; align-items:center; text-decoration:none; font-family: var(--f-instrument), sans-serif; font-weight:600; font-size:15px }
.pab-act .si{ color:var(--ink); padding:0 8px }
.pab-act .jo{ background:var(--dusk); color:#fff; padding:0 18px; border-radius:2px }
.pab-nav{ max-width:1080px; margin:0 auto; padding:0 20px; display:flex; gap:22px; overflow-x:auto; scrollbar-width:none; -webkit-overflow-scrolling:touch }
.pab-nav::-webkit-scrollbar{ display:none }
.pab-nav a{ font-family: var(--f-plex), 'IBM Plex Mono', monospace; font-size:12px; letter-spacing:.14em; text-transform:uppercase; text-decoration:none; color:var(--ink); white-space:nowrap; min-height:44px; display:inline-flex; align-items:center; border-bottom:2px solid transparent }
.pab-nav a:hover{ color:var(--dusk); border-bottom-color:var(--dusk) }
.pab-nav .t{ color:var(--dusk) }
.pab-ft{ background:var(--cream-light); border-top:1px solid var(--rule); color:var(--ink-soft); font-size:15px; padding:56px 0 80px }
.pab-ft .in{ max-width:1080px; margin:0 auto; padding:0 20px }
.pab-ft .cols{ display:grid; grid-template-columns:1.2fr 1fr 1fr; gap:28px }
.pab-ft h2{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:26px; color:var(--ink); margin:0 0 8px }
.pab-ft h2 em{ color:var(--dusk) }
.pab-ft h3{ font-family: var(--f-plex), monospace; font-size:12px; letter-spacing:.16em; text-transform:uppercase; color:var(--dusk); font-weight:500; margin:0 0 6px }
.pab-ft ul{ list-style:none; margin:0; padding:0 }
.pab-ft li a{ color:var(--ink); text-decoration:none; min-height:40px; display:inline-flex; align-items:center }
.pab-ft li a:hover{ color:var(--dusk); text-decoration:underline }
.pab-ft .fam{ border-top:1px solid var(--rule); margin-top:30px; padding-top:20px; font-size:14px }
.pab-ft .fam a{ color:var(--dusk); margin-inline-end:14px; display:inline-block; min-height:32px }
.pab-ft .legal{ font-size:13px; line-height:1.6; margin:16px 0 0; max-width:860px }
@media (min-width:900px){ .pab-nav{ flex-wrap:wrap; column-gap:22px; row-gap:0; overflow-x:visible } .pab-nav a{ min-height:36px } }
@media (max-width:760px){ .pab-ft .cols{ grid-template-columns:1fr } .pab-act .si{ display:none } }
`

export default async function AutismSiteLayout({ children }: { children: React.ReactNode }) {
  const base = await autismBase()
  return (
    <div className="pab-site">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="pab-hd">
        <div className="in">
          <div>
            <a className="pab-mark" href={hrefFor(base)}>Plan B&nbsp;<em>for Autism</em></a>
            <span style={{ display: 'block', fontFamily: "var(--f-bodoni), 'Bodoni Moda', Georgia, serif", fontStyle: 'italic', fontSize: 13, lineHeight: 1, color: 'var(--teal)', marginTop: 2 }}>Together we get out.</span>
          </div>
          <div className="pab-act">
            <a className="si" href={`${APP}/sign-in`}>Sign in</a>
            <a className="jo" href={SIGNUP}>Join free</a>
          </div>
        </div>
        <nav className="pab-nav" aria-label="Plan B for Autism">
          {NAV.slice(1).map(([s, label]) => <a key={s} href={hrefFor(base, s)}>{label}</a>)}
          {TOPICS.map(([s, label]) => <a key={s} className="t" href={hrefFor(base, s)}>{label}</a>)}
        </nav>
      </header>
      {children}
      <footer className="pab-ft">
        <div className="in">
          <div className="cols">
            <div>
              <h2>Plan B <em>for Autism</em></h2>
              <p style={{ margin: 0 }}>A nonprofit following autistic children night by night: infections, the immune system, food, sleep and treatments. Free for families.</p>
            </div>
            <div>
              <h3>The site</h3>
              <ul>{NAV.map(([s, label]) => <li key={s || 'home'}><a href={hrefFor(base, s)}>{label}</a></li>)}</ul>
            </div>
            <div>
              <h3>What you’re seeing</h3>
              <ul>{TOPICS.map(([s, label]) => <li key={s}><a href={hrefFor(base, s)}>{label}</a></li>)}</ul>
            </div>
          </div>
          <p className="fam">Part of the Plan B family:{' '}
            <a href="https://planbforpans.com">Plan B for PANS</a>
            {CONDITION_LINKS.map((l) => <a key={l.k} href={conditionHref(l.k)}>{l.name}</a>)}
            <a href="https://askminta.org">Ask Minta</a>
            <a href="https://planbforpans.com/directory">Find a doctor</a>
            <a href="https://planbforpans.com/donate">Donate</a>
          </p>
          <p className="legal"><b>Important:</b> Plan B, Rachel Johnson and Minta are not doctors. Everything here, including Minta, the Synthesis and Case Reviews, is education, not medical advice, diagnosis or treatment. Always talk with your child’s licensed clinicians before changing anything. In an emergency, call 911, or 988 for a mental-health crisis. <a href="https://planbforpans.com/disclaimer" style={{ color: 'var(--dusk)' }}>Full disclaimer</a></p>
        </div>
      </footer>
    </div>
  )
}
