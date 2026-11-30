import { SIGNUP } from './_site'

const GET_APP = 'https://planbforpans.com/get-app'

// Start here: the free tracker and the app in three steps (Rachel, 2026-11-29: "intro the tracker and app").
// Used on the autism home and on /free-tracker.
const css = `
.ss{ --dusk2:#2E6E70 }
.ss.start{ padding:clamp(50px,7vw,90px) 0 20px }
.ss .steps{ list-style:none; padding:0; margin:26px 0 0; display:grid; grid-template-columns:repeat(3,1fr); gap:16px; counter-reset:st }
.ss .step{ background:#fff; border:1px solid var(--rule); border-radius:18px; padding:22px; opacity:0; animation:rise .9s cubic-bezier(.2,.7,.2,1) forwards }
.ss .step:nth-child(1){animation-delay:.75s} .ss .step:nth-child(2){animation-delay:.9s} .ss .step:nth-child(3){animation-delay:1.05s}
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
          <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>The free tracker and the app</p>
          <H className="serif">Start here: <em>track it, and we’ll help you read it.</em></H>
          <ol className="steps">
            <li className="step">
              <svg viewBox="0 0 64 64" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M40 10a18 18 0 1 0 14 30A20 20 0 0 1 40 10Z" /><path d="M14 52h36" /><path d="M14 46l7-6 6 4 8-9 7 5" stroke="var(--ink)" strokeWidth="1.5" /></svg>
              <span className="mono k" style={{ color: 'var(--dusk2)' }}>01 · Each night</span>
              <h3>Log a minute a night</h3>
              <p>Words, signs, sleep, meltdowns, the gut, and who is sick at home. Small notes add up to a pattern you can see.</p>
            </li>
            <li className="step">
              <svg viewBox="0 0 64 64" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M18 8h20l10 10v38H18Z" /><path d="M38 8v10h10" /><path d="M24 30h16M24 37h16M24 44h10" stroke="var(--ink)" strokeWidth="1.5" /><circle cx="44" cy="46" r="7" /><path d="M49 51l5 5" /></svg>
              <span className="mono k" style={{ color: 'var(--dusk2)' }}>02 · Your labs</span>
              <h3>Upload your child’s labs</h3>
              <p>We read them and write you a free Synthesis: what they show, and what to ask for next.</p>
            </li>
            <li className="step">
              <svg viewBox="0 0 64 64" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 14h34a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H26l-10 8v-8h-6a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z" /><path d="M16 25h22M16 31h14" stroke="var(--ink)" strokeWidth="1.5" /><path d="M48 46c2 3 5 5 8 5l2-4-4-3-2 2c-2-1-3-2-4-4l2-2-3-4-4 2c0 3 2 6 5 8" /></svg>
              <span className="mono k" style={{ color: 'var(--dusk2)' }}>03 · Anytime</span>
              <h3>Ask Minta anytime</h3>
              <p>Type a question, or have her call you at night so you don’t have to type.</p>
            </li>
          </ol>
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
