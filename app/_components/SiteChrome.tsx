import Link from 'next/link'
import HeaderLang from './HeaderLang'
import { CONDITION_LINKS, conditionHref } from './conditions'
import { TRACKER_START } from '@/lib/plan-b-order'

// The site header, medical disclaimer and footer. Moved out of app/layout.tsx
// (2026-11-26) so the translated pages (app/[locale]) can render the same
// chrome in their own language; the layout shows this on every English page.
//
// 2026-11-30 clean pass (Rachel: "Nothing that isn't deliberate and on task"):
// five links + one button in the header; "Start free" starts at step 1, the
// tracker. "Together we get out." stays tied to the logo (Rachel: it lands
// hard there); the footer no longer repeats it. Everything else moved into
// the slim three-column footer.

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-in">
        <Link href="/" className="site-logo-link" style={{ textDecoration: 'none', display: 'block' }}>
          <p className="site-logo">
            Plan B{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--teal)' }}>for PANS</span>
          </p>
          <span className="tagline site-logo-tag">Together we get out.</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          <Link href="/method">Method</Link>
          <Link href="/learn">Field Guide</Link>
          <a href="https://app.planbforpans.com/community" rel="noopener">Community</a>
          <Link href="/podcast">Podcast</Link>
          <Link href="/about">About</Link>
          {/* "More" (2026-11-30): what we're learning, the weekly updates, field notes. */}
          <details className="nav-more">
            <summary>More</summary>
            <div className="nav-more-panel">
              <a href="/together">What we&rsquo;re learning</a>
              <a href="/together/updates">Weekly updates</a>
              <a href="/learning">Field notes</a>
            </div>
          </details>
          <HeaderLang />
        </nav>
        <a href={`${TRACKER_START}&from=header`} rel="noopener" className="nav-cta">Start free</a>
      </div>
    </header>
  )
}

const COLS: { h: string; links: { t: string; href: string; ext?: boolean }[] }[] = [
  {
    h: 'Plan B',
    links: [
      { t: 'About', href: '/about' },
      { t: 'The Plan B Method', href: '/method' },
      { t: 'Field Guide', href: '/learn' },
      { t: 'Research', href: '/research' },
      { t: 'Donate', href: '/donate' },
    ],
  },
  {
    h: 'Get help',
    links: [
      { t: 'Start free', href: `${TRACKER_START}&from=footer`, ext: true },
      { t: 'Minta', href: '/minta' },
      { t: 'Practitioner directory', href: '/directory' },
      { t: 'Community', href: 'https://app.planbforpans.com/community', ext: true },
      { t: 'Podcast', href: '/podcast' },
      { t: 'Case Review', href: '/case-review' },
      { t: 'Sign in', href: 'https://app.planbforpans.com/sign-in', ext: true },
    ],
  },
  {
    h: 'Follow',
    links: [
      { t: 'Facebook Page', href: 'https://www.facebook.com/planbforpans', ext: true },
      { t: 'Instagram', href: 'https://www.instagram.com/planbforpans/', ext: true },
      { t: 'Newsletter', href: '/stay-in-touch' },
      { t: 'Contact', href: '/contact' },
    ],
  },
]

// PANS & PANDAS basics + the condition pages: sitewide internal links to the pillar articles (SEO 2026-11-14;
// Search Console showed them crawled-but-not-indexed with almost no internal links). Kept in the DOM, folded.
const TOPICS: { t: string; href: string }[] = [
  { t: 'What is PANDAS?', href: '/understanding-pans.html' },
  { t: 'PANDAS & PANS symptoms', href: '/pans-symptoms-children.html' },
  { t: 'PANS vs PANDAS', href: '/pans-vs-pandas.html' },
  { t: 'PANDAS and strep', href: '/pans-and-strep.html' },
  { t: 'Getting a diagnosis', href: '/how-to-get-pans-diagnosis.html' },
  { t: 'Treatment options', href: '/pans-treatment-options.html' },
  { t: 'Autism or PANS?', href: '/is-it-autism-or-pans.html' },
  { t: 'Why Plan B for PANS', href: '/why-plan-b.html' },
  { t: 'What we’re learning', href: '/learning' },
  { t: 'Why tracking gets us out', href: '/why-track' },
  { t: 'How to use it', href: '/how-to-use' },
  { t: 'Practitioners', href: '/practitioners' },
  { t: 'Share Plan B', href: '/share' },
  { t: 'Volunteer', href: 'https://app.planbforpans.com/volunteer' },
  { t: 'Plan B for Autism', href: '/for-autism' },
  { t: 'Interventions for non-speakers', href: '/for-autism/non-speakers' },
]

const FOOT_CSS = `
.sf{border-top:1px solid var(--ink);background:var(--cream-light);color:var(--ink-soft);padding:clamp(40px,5vw,56px) 24px 28px;font-size:13px;line-height:1.6}
.sf-in{max-width:1100px;margin:0 auto}
.sf-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px clamp(24px,4vw,56px)}
.sf h2{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);font-weight:600;margin:0 0 6px}
.sf ul{list-style:none;margin:0;padding:0}
.sf-cols a{display:inline-flex;align-items:center;min-height:32px;color:var(--ink);text-decoration:none;font-size:14px}
.sf-cols a:hover{color:var(--teal)}
.sf-legal{margin:28px 0 0;padding-top:18px;border-top:1px solid var(--sand);display:grid;gap:8px;font-size:12px;color:var(--sand-dark)}
.sf-legal p{margin:0;max-width:110ch}
.sf-legal a{color:var(--sand-dark);text-decoration:underline;text-underline-offset:3px}
.sf-legal b{color:var(--ink)}
.sf details{font-size:12px}
.sf summary{cursor:pointer;color:var(--sand-dark);min-height:44px;display:flex;align-items:center;list-style:none}
.sf summary::-webkit-details-marker{display:none}
.sf summary::after{content:'+';margin-left:8px;font-family:var(--font-mono);color:var(--teal)}
.sf details[open] summary::after{content:'−'}
.sf-topics{display:flex;flex-wrap:wrap;gap:4px 18px;padding-bottom:10px}
.sf-topics a{text-decoration:none;color:var(--teal)}
.sf-disc{background:var(--cream-light);border-top:1px solid var(--ink);padding:16px 24px}
.sf-disc p{max-width:900px;margin:0 auto;font-size:13px;line-height:1.55;color:var(--ink);text-align:center}
.sf-disc a{color:var(--teal);text-decoration:underline}
@media (max-width:640px){
.sf{padding:32px 16px 24px}
.sf-cols{grid-template-columns:1fr 1fr;gap:18px 16px}
.sf-cols>div:last-child{grid-column:1/-1}
.sf-cols>div:last-child ul{display:flex;flex-wrap:wrap;gap:0 18px}
.sf-cols a{min-height:44px;font-size:14px}
.sf-disc{padding:14px 16px}
.sf-legal a,.sf-topics a{display:inline-flex;align-items:center;min-height:44px}
.sf-disc p{text-align:left;font-size:12.5px}
}
`

export function SiteFooter() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FOOT_CSS }} />
      {/* Site-wide medical disclaimer (Rachel, 2026-10-14: "cover my ass"). */}
      <div className="sf-disc">
        <p>
          <strong>Important:</strong> Plan B for PANS, Rachel Johnson and Minta are <strong>not doctors</strong>. Everything here, including Minta, the Synthesis and Case Reviews, is <strong>education, not medical advice, diagnosis or treatment</strong>. Always talk with your child&rsquo;s licensed clinicians before changing anything. You use Plan B for PANS and Minta at your own risk. <strong>In an emergency, call 911, or 988 for a mental-health crisis.</strong>{' '}
          <a href="/disclaimer">Full disclaimer</a>
        </p>
      </div>
      <footer className="sf">
        <div className="sf-in">
          <div className="sf-cols">
            {COLS.map((c) => (
              <div key={c.h}>
                <h2>{c.h}</h2>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.t}>
                      <a href={l.href} {...(l.ext ? { rel: 'noopener', ...(l.href.includes('facebook') || l.href.includes('instagram') ? { target: '_blank' } : {}) } : {})}>{l.t}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="sf-legal">
            {/* Legal identity (2026-10-06): Google for Nonprofits, donors, grant reviewers and Ad Grants look for this. */}
            <p>
              <b>Plan B for PANS is a registered 501(c)(3) nonprofit public charity</b>, EIN 42-2258077, incorporated in Colorado April 30, 2026 (entity ID 20261532334). Donations are tax-deductible to the extent allowed by law. planbforpans.com is our official and only domain.
            </p>
            <p>
              4845 Pearl East Circle, Ste 118, Boulder, CO 80301 &middot; <a href="mailto:rachel@planbforpans.com">rachel@planbforpans.com</a> &middot; <a href="https://app.planbforpans.com/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/disclaimer">Disclaimer</a> &middot; &copy; {new Date().getFullYear()}
            </p>
            <details>
              <summary>PANS &amp; PANDAS basics, conditions and more</summary>
              <nav className="sf-topics" aria-label="PANS and PANDAS basics">
                {TOPICS.map((l) => <a key={l.href} href={l.href}>{l.t}</a>)}
                {CONDITION_LINKS.map((l) => <a key={l.k} href={conditionHref(l.k)}>{l.name}</a>)}
              </nav>
              <p style={{ margin: '4px 0 10px' }}>
                Plan B for PANS integrates and interprets published frameworks, including those of Walsh, Yasko, Shoemaker, O&rsquo;Hara, Crista, Nathan and others, for educational purposes. It is not affiliated with, endorsed by, or reviewed by any named practitioner; names are used only to attribute the ideas described.
              </p>
            </details>
          </div>
        </div>
      </footer>
    </>
  )
}
