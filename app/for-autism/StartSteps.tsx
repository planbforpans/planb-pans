import { SIGNUP } from './_site'
import { POSITIONING, POSITIONING_LINE, PLAN_B_ORDER, PAID_QUIET, absolute } from '@/lib/plan-b-order'

const GET_APP = 'https://planbforpans.com/get-app'

// Start here: the thesis and the same four stops as planbforpans.com (lib/plan-b-order.ts).
// Used on the autism home and on /free-tracker.
const css = `
.ss{ --dusk2:#2E6E70 }
.ss.start{ padding:clamp(50px,7vw,90px) 0 20px }
.ss .steps{ list-style:none; padding:0; margin:26px 0 0; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr)); gap:16px; counter-reset:st }
.ss .lede-thesis{ font-size:var(--t-h3); line-height:1.45; color:var(--ink-soft); margin:14px 0 0; max-width:760px }
.ss .lede-thesis-line{ font-size:var(--t-body); line-height:1.65; color:var(--ink-soft); margin:10px 0 0; max-width:660px }
.ss .step .go{ display:block; margin-top:12px; color:var(--teal); font-weight:600; font-size:var(--t-small) }
.ss .step .go.also{ font-weight:400; color:var(--ink-soft); margin-top:6px }
.ss .step{ background:#fff; border:1px solid var(--rule); border-radius:18px; padding:22px; opacity:0; animation:rise .9s cubic-bezier(.2,.7,.2,1) forwards }
.ss .step:nth-child(1){animation-delay:.75s} .ss .step:nth-child(2){animation-delay:.9s} .ss .step:nth-child(3){animation-delay:1.05s} .ss .step:nth-child(4){animation-delay:1.2s} .ss .step:nth-child(5){animation-delay:1.35s}
.ss .step svg{ width:64px; height:64px; display:block; margin-bottom:10px }
.ss .step h3{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3); margin:6px 0 6px }
.ss .step p{ margin:0; font-size:var(--t-body); color:#4A4E5E }
.ss .private{ font-size:var(--t-small); color:var(--ink-soft); margin:18px 0 22px; max-width:720px }
@media (max-width:760px){ .ss .steps{ grid-template-columns:1fr } }
@media (prefers-reduced-motion: reduce){ .ss .step{ animation:none; opacity:1 } }
`

export default function StartSteps({ h = 'h2' }: { h?: 'h1' | 'h2' }) {
  const H = h
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="start ss">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>How families use Plan B</p>
          <H className="serif">Start here: <em>one stop at a time.</em></H>
          <p className="lede-thesis">{POSITIONING}</p>
          <p className="lede-thesis-line">{POSITIONING_LINE}</p>
          <ol className="steps">
            {PLAN_B_ORDER.map((st, i) => (
              <li key={st.title} className="step">
                <span className="mono k" style={{ color: 'var(--dusk2)' }}>{String(i + 1).padStart(2, '0')} · {st.tag}</span>
                <h3>{st.title}</h3>
                <p>{st.line}</p>
                <a className="go" href={absolute(st.href)}>{st.cta} →</a>
                {st.also && <a className="go also" href={absolute(st.also.href)}>{st.also.cta} →</a>}
              </li>
            ))}
          </ol>
          <p className="private">{PAID_QUIET.synthesis.ask} <a href={absolute(PAID_QUIET.synthesis.href)} style={{ color: 'var(--teal)' }}>{PAID_QUIET.synthesis.say}</a> {PAID_QUIET.caseReview.ask} <a href={absolute(PAID_QUIET.caseReview.href)} style={{ color: 'var(--teal)' }}>{PAID_QUIET.caseReview.say}</a></p>
          <p className="private">Free and private. You control what is shared, and with whom.</p>
          <div className="btns">
            <a className="btn p" href={SIGNUP}>Start free</a>
            <a className="btn g" href={GET_APP}>Get the app</a>
          </div>
        </div>
      </section>
    </>
  )
}
