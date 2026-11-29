import type { Metadata } from 'next'
import ShareLadder, { SHARE_SIGN_IN, SHARE_SIGNUP } from '../_components/ShareLadder'

// /share — the referral ladder, explained (Rachel, 2026-11-29: "We need to
// incentivize people to share and help us grow"). Static: the personal link and
// the count live in the app at app.planbforpans.com/share, behind sign-in.
// No outcome promises, no urgency, never another family's details.

export const metadata: Metadata = {
  title: 'Share Plan B | Plan B for PANS',
  description:
    'Share Plan B for PANS with another family. One family brings 1,000 free Minta credits for you both; five bring your own Case Review free; every five more, a Case Review to give; fifteen makes you an Ambassador.',
}

const POST = 'When our child’s PANS flared, I didn’t know where to start. Plan B for PANS helped me track it, read the labs, and get a plan. It’s a nonprofit, and tracking is free. If you’re in it too, start here:'

const FINE: [string, string][] = [
  ['What counts', 'For the first rung, a family signs up with your link, or names you or your code at signup, and logs a real night of tracking. For the Case Review rungs, their child’s Synthesis has to be released, and that needs their labs.'],
  ['The first person to invite a family gets the credit', 'And it never changes. If two parents send the same family, the first one counts.'],
  ['When rewards arrive', 'Minta credits land right after their first real night of tracking. Case Reviews are checked by Rachel first, then she emails you to book.'],
  ['A few free Case Reviews each month', 'Rachel schedules a few free ones each month. Past that, you are first on the wait-list for next month.'],
  ['Minta credits', 'Free credits don’t expire for 12 months. They have no cash value.'],
  ['What doesn’t count', 'Your own family, a second account, a shared household, or a test account. Anything that looks like the same person is held for Rachel to check.'],
  ['You see a number, never a name', 'You only see how many families joined. Never who signed up. And we don’t tell them it was you.'],
  ['Mistakes', 'If we get a count wrong, in either direction, Plan B may correct it.'],
]

const css = `
.sh-more{padding:0 24px clamp(64px,8vw,112px);background:var(--cream,#fff);color:var(--ink)}
.sh-in{max-width:1200px;margin:0 auto}
.sh-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:clamp(28px,5vw,64px);align-items:start;border-top:1px solid var(--ink);padding-top:20px}
.sh-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 14px}
.sh-fine{list-style:none;margin:0;padding:0}
.sh-fine li{padding:14px 0;border-top:1px solid var(--sand)}
.sh-fine li:last-child{border-bottom:1px solid var(--sand)}
.sh-more .sh-fine h3{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.16;margin:0 0 4px;color:var(--ink)}
.sh-fine p{font-size:var(--t-body);line-height:1.55;color:var(--ink-soft);margin:0}
.sh-post{margin:0;border:1px solid var(--sand);background:var(--cream-light);padding:18px 20px}
.sh-post-h{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 12px;padding-bottom:10px;border-bottom:1px solid var(--sand)}
.sh-post blockquote{font-family:var(--font-display);font-style:italic;font-size:var(--t-h3);line-height:1.4;color:var(--ink);margin:0}
.sh-post blockquote span{font-family:var(--font-mono);font-style:normal;font-size:var(--t-small);color:var(--teal);border-bottom:1px dashed var(--teal);white-space:nowrap}
.sh-post figcaption{font-size:var(--t-small);line-height:1.55;color:var(--sand-dark);font-style:italic;margin:12px 0 0}
.sh-code{margin-top:clamp(36px,5vw,56px);border-top:1px solid var(--ink);padding-top:20px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:4px clamp(28px,5vw,64px);align-items:baseline}
.sh-code .sh-h{grid-column:1/-1}
.sh-code-big{font-family:var(--font-mono);font-weight:500;font-size:clamp(34px,5vw,60px);letter-spacing:.08em;color:var(--teal);margin:0;line-height:1.1}
.sh-code-t{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0}
.sh-cta{margin-top:clamp(36px,5vw,56px);border-top:1px solid var(--ink);padding-top:22px;display:flex;flex-wrap:wrap;gap:12px 26px;align-items:center}
.sh-cta p{flex-basis:100%;font-family:var(--font-display);font-size:var(--t-h3);line-height:1.35;color:var(--ink-soft);margin:0 0 6px;max-width:720px}
.sh-more a.cta-teal{color:#fff}
.sh-more a.sh-alt{color:var(--ink);font-size:var(--t-small)}
@media (max-width:860px){.sh-grid,.sh-code{grid-template-columns:1fr}}
@media (max-width:760px){.sh-more{padding-left:16px;padding-right:16px}.sh-cta .cta-teal{width:100%;text-align:center}.sh-cta{justify-content:center}}
`

export default function Page() {
  return (
    <main style={{ background: 'var(--cream)' }}>
      <ShareLadder fig="Fig. 01" as="h1" long cta={false} />
      <section className="sh-more" aria-label="How sharing works">
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div className="sh-in">
          <div className="sh-grid">
            <div>
              <p className="sh-h">Fig. 02 — The fine print</p>
              <ul className="sh-fine">
                {FINE.map(([k, v]) => (
                  <li key={k}><h3>{k}</h3><p>{v}</p></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="sh-h">Fig. 03 — Ready to paste</p>
              <figure className="sh-post">
                <p className="sh-post-h"><span>A post for a parents&rsquo; group</span><span>Example</span></p>
                <blockquote>&ldquo;{POST} <span>{'{your link}'}</span>&rdquo;</blockquote>
                <figcaption>Swap in your own link from the app. Change any word you like, or write your own.</figcaption>
              </figure>
            </div>
          </div>

          <div className="sh-code">
            <p className="sh-h">Fig. 04 — No link? Say your code.</p>
            <p className="sh-code-big" aria-label="Example code: RACHEL-7K2">RACHEL-7K2</p>
            <p className="sh-code-t">Besides your link, every family has a short code you can say out loud, at pickup or on the phone. A new family types it, or your name or email, in the &ldquo;Who told you about Plan B?&rdquo; box when they sign up. Yours is in the app. This one is an example.</p>
          </div>

          <div className="sh-cta">
            <p>Your link is waiting in the app. Share it where it feels right, and only there.</p>
            <a href={SHARE_SIGN_IN} rel="noopener" className="cta-teal">Sign in to get your link</a>
            <a href={SHARE_SIGNUP} rel="noopener" className="link-sweep sh-alt">New here? Start free &rarr;</a>
          </div>
        </div>
      </section>
    </main>
  )
}
