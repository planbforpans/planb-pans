import type { Metadata } from 'next'
import { CASE_REVIEW_APPLY, CASE_REVIEW_PRICE, SIGNUP_FREE, SYNTHESIS_PRICE } from '@/lib/plan-b-order'

// /pricing (Rachel, 2026-12-14): one screen, said plainly and quietly. The tests sheet and the tracker are always
// free; Minta is free to start (a free allowance, then credits); a written Synthesis is $20 (Rachel reviews every one; it covers what it costs to run); a Case Review with
// Rachel is $600 (by application, 14-day refund). /packages redirects here. No hard sell: the free row leads and
// carries the only button.

export const metadata: Metadata = {
  title: 'Pricing | Plan B for PANS',
  description:
    'Minta is free to start; the tests your child still needs and the nightly tracker are always free. A written Synthesis is $20, reviewed by Rachel. A Case Review with Rachel is $600, by application.',
  alternates: { canonical: '/pricing' },
}

const ROWS: { price: string; name: string; what: string; link: { t: string; href: string } }[] = [
  {
    price: 'Free',
    name: 'The tests sheet, the tracker, and Minta to start',
    what: 'Add any labs and Minta gives you the tests your child still needs: what, where and why, printable for your doctor. Always free. Track one minute a night, also free. Talking with Minta is free to start; after the free messages you can buy credits if you want more.',
    link: { t: 'Sign up free', href: `${SIGNUP_FREE}&from=pricing` },
  },
  {
    price: SYNTHESIS_PRICE,
    name: 'A written Synthesis',
    what: 'Your child’s whole picture in writing: the timeline, what we think is driving it, every lab in order, and every test still missing. Rachel reviews every one before you see it. The price covers what it costs to run.',
    link: { t: 'About the Synthesis', href: '/synthesis' },
  },
  {
    price: CASE_REVIEW_PRICE,
    name: 'A Case Review with Rachel',
    what: 'About 6 hours of Rachel’s own work on your child’s whole case, birth to now, with the findings in writing. By application, with a 14-day refund.',
    link: { t: 'About the Case Review', href: '/case-review' },
  },
]

const CSS = `
.pr{background:var(--cream);color:var(--ink);padding:clamp(56px,9vw,112px) 24px;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:28px 28px}
.pr-in{max-width:900px;margin:0 auto}
.pr-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px}
.pr h1{font-family:var(--font-display);font-weight:400;font-size:var(--t-display);line-height:1;letter-spacing:-.025em;margin:0 0 clamp(36px,5vw,56px);max-width:16ch}
.pr h1 em{color:var(--teal)}
.pr ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--ink)}
.pr li{display:grid;grid-template-columns:minmax(110px,.3fr) minmax(0,1fr);gap:clamp(16px,3vw,40px);padding:clamp(22px,3vw,32px) 0;border-bottom:1px solid var(--sand)}
.pr-p{font-family:var(--font-display);font-weight:300;font-size:clamp(40px,5.4vw,64px);line-height:.9;color:var(--teal);margin:0}
.pr li:not(:first-child) .pr-p{color:var(--ink-soft)}
.pr h2{font-family:var(--font-display);font-weight:500;font-size:var(--t-h3);line-height:1.2;margin:0 0 8px}
.pr li p.pr-w{margin:0 0 12px;font-size:var(--t-body);line-height:1.65;color:var(--ink-soft);max-width:60ch}
.pr li a{display:inline-flex;align-items:center;min-height:44px;font-size:var(--t-small);font-weight:600;color:var(--teal);text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:4px}
.pr li:first-child a{color:#fff}
.pr-fine{margin:28px 0 0;font-size:var(--t-small);line-height:1.6;color:var(--sand-dark);max-width:66ch}
@media (max-width:640px){.pr{padding-left:16px;padding-right:16px}.pr li{grid-template-columns:1fr}}
`

export default function Page() {
  return (
    <main className="pr">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="pr-in">
        <p className="pr-k">Pricing</p>
        <h1>Free to start. <em>Two quiet extras.</em></h1>
        <ol>
          {ROWS.map((r, i) => (
            <li key={r.name}>
              <p className="pr-p">{r.price}</p>
              <div>
                <h2>{r.name}</h2>
                <p className="pr-w">{r.what}</p>
                <a href={r.link.href} className={i === 0 ? 'cta-teal' : undefined} rel={r.link.href.startsWith('http') ? 'noopener' : undefined}>{r.link.t}{i === 0 ? '' : ' →'}</a>
              </div>
            </li>
          ))}
        </ol>
        <p className="pr-fine">Plan B for PANS is a 501(c)(3) nonprofit. The Synthesis and the Case Review help pay for everything that is free. Nobody takes a dividend. Want to apply for a Case Review now? <a href={CASE_REVIEW_APPLY} style={{ color: 'var(--teal)' }}>One short form.</a></p>
      </div>
    </main>
  )
}
