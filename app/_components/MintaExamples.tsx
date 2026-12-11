'use client'

import { useState, type ReactNode } from 'react'
import { MintaStar } from './StepFigures'

// "Show, don't tell" (Rachel, 2026-12-02: "People don't get Minta. Can you show what Minta is.").
// The one-line definition leads everywhere Minta is introduced, then a real-looking exchange with a MADE-UP
// child (Maya, 8). Rules: educational, never directs prescription care (no start/stop, no doses: "ask her
// doctor whether..."), no diagnosis, no "hope", no vaccines as a cause, never another real family's child.

const APP = 'https://app.planbforpans.com'

export const MINTA_DEF = (
  <>Minta is Plan B&rsquo;s AI, built on everything we&rsquo;ve learned about PANS, PANDAS and autism. She knows your child&rsquo;s whole file, and she&rsquo;s up at 3&nbsp;AM.</>
)

// A fact pulled from the child's file, drawn as a small tag so you can SEE her using the data.
function D({ k, children }: { k: string; children: ReactNode }) {
  return <span className="mx-d"><i>{k}</i>{children}</span>
}

type Ex = { q: string; a: ReactNode; doc: string }

export const EXAMPLES: Ex[] = [
  {
    q: 'Three bad nights after strep. What’s going on?',
    a: (
      <>
        <p>Maya finished her antibiotic for strep on <D k="Rx">Oct 28</D>. Her rage scores sat at 2&ndash;3 most of October; the last three nights were <D k="Nights">6, 7, 7</D>. On Sunday you noted <D k="Note">brother home with a sore throat</D>.</p>
        <p>Symptoms coming back right after a course ends, with a sick sibling in the house, is a pattern worth a question. A new exposure and a flare that&rsquo;s still settling can look the same at home.</p>
        <p><b>To ask:</b> whether a strep PCR swab for Maya <em>and</em> her brother makes sense this week. It&rsquo;s how you tell those two apart.</p>
      </>
    ),
    doc: 'Talk with Maya’s doctor before changing anything.',
  },
  {
    q: 'Is this a flare or the new supplement?',
    a: (
      <>
        <p>You logged a new supplement on <D k="Note">Nov 3</D>. That same week her sleep dropped from <D k="Nights">8 to 5</D>, but her OCD and rage scores didn&rsquo;t move, and no one at home was sick.</p>
        <p>In her September flare, several scores rose together. This time it&rsquo;s sleep alone, lined up with the new start. That points more toward the supplement than a flare.</p>
        <p><b>To ask:</b> whether it makes sense to keep it going or pause it for a week while you watch her sleep.</p>
      </>
    ),
    doc: 'Ask her doctor before you stop or change anything.',
  },
  {
    q: 'What should I ask the doctor tomorrow?',
    a: (
      <>
        <p>Three questions, from Maya&rsquo;s file:</p>
        <ol>
          <li>Her ASO went <D k="Lab">180 &rarr; 412</D> between June and Sept 12. Could we repeat it with an anti-DNase B? <span className="mx-c">CPT 86060, 86215</span></li>
          <li>Her September and November flares both followed <D k="Pattern">a sibling being sick</D>. Should the whole household be swabbed?</li>
          <li>Her ferritin was <D k="Lab">14 in June</D>, low end. Is it worth rechecking? <span className="mx-c">CPT 82728</span></li>
        </ol>
        <p>Want me to turn this into a one-page note to bring?</p>
      </>
    ),
    doc: 'Bring these to her doctor; they make the call.',
  },
  {
    q: 'What does a high ASO mean?',
    a: (
      <>
        <p>ASO is an antibody to strep. A high number means her immune system has met strep, recently or in the last few months. It doesn&rsquo;t tell you whether strep is there right now.</p>
        <p>Maya&rsquo;s went from <D k="Lab">180 in June</D> to <D k="Lab">412 on Sept 12</D>. A rise like that suggests a more recent exposure than a single high number would.</p>
        <p><b>To ask:</b> a swab shows what&rsquo;s there now; a repeat ASO in a few weeks shows which way it&rsquo;s heading.</p>
      </>
    ),
    doc: 'Talk with your doctor about what her numbers mean for her.',
  },
]

const tryHref = (q: string) => `${APP}/try?q=${encodeURIComponent(q)}`

function Answer({ ex }: { ex: Ex }) {
  return (
    <div className="mx-her">
      <MintaStar size={30} />
      <div className="mx-bub">
        {ex.a}
        <p className="mx-doc">{ex.doc} I&rsquo;m not a doctor.</p>
      </div>
    </div>
  )
}

// The full set, with question chips (on /minta).
export function MintaExamples() {
  const [i, setI] = useState(0)
  const ex = EXAMPLES[i]
  return (
    <section className="mx-sec" aria-labelledby="mx-h">
      <style dangerouslySetInnerHTML={{ __html: MX_CSS }} />
      <div className="mx-in">
        <p className="mx-k">See her work</p>
        <h2 id="mx-h" className="mx-h">Ask the 2&nbsp;a.m. question. <em>Get an answer about your child.</em></h2>
        <div className="mx-card">
          <p className="mx-lab"><span>Example</span><span>An example, made-up child: Maya, 8</span></p>
          <div className="mx-tabs" role="tablist" aria-label="Example questions">
            {EXAMPLES.map((e, n) => (
              <button key={e.q} type="button" role="tab" id={`mx-t${n}`} aria-selected={n === i} aria-controls="mx-p" className={n === i ? 'on' : ''} onClick={() => setI(n)}>{e.q}</button>
            ))}
          </div>
          <div className="mx-chat" role="tabpanel" id="mx-p" aria-labelledby={`mx-t${i}`} key={i}>
            <p className="mx-me">{ex.q}</p>
            <Answer ex={ex} />
          </div>
          <a className="mx-try" href={tryHref(ex.q)} rel="noopener">Ask Minta this &rarr;</a>
        </div>
        <ul className="mx-does">
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 9h9l3 3h12v15H4z" /><path d="M9 18h14M9 22h9" /></svg>
            <p><b>Knows your child&rsquo;s file.</b> Every lab, every tracked night, the whole story, so the answer is about your child.</p>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="7" r="3" /><circle cx="6" cy="24" r="3" /><circle cx="26" cy="24" r="3" /><circle cx="16" cy="18" r="2.5" /><path d="M16 10v5.5M14 19.5l-6 3M18 19.5l6 3M8.5 24h15" /></svg>
            <p><b>Connects what specialists split up.</b> Neurology, the gut, the immune system, infections, mold.</p>
          </li>
          <li>
            <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="7" y="6" width="18" height="22" rx="2" /><path d="M12 4h8v4h-8zM11 14l2 2 4-4M11 22h10" /></svg>
            <p><b>Gets you ready for the doctor.</b> The questions to ask, the tests with their codes, and a note to bring.</p>
          </li>
        </ul>
        <p className="mx-fine">Minta is educational, not medical advice. She doesn&rsquo;t diagnose or prescribe. Free to try, no sign-up; after that you pay only for your own use: the AI&rsquo;s cost, plus 25%.</p>
      </div>
    </section>
  )
}

// One compact exchange (homepage Meet Minta).
export function MintaOneExample() {
  const ex = EXAMPLES[0]
  return (
    <div className="mx-card mx-one">
      <style dangerouslySetInnerHTML={{ __html: MX_CSS }} />
      <p className="mx-lab"><span>Example</span><span>An example, made-up child: Maya, 8</span></p>
      <div className="mx-chat">
        <p className="mx-me">{ex.q}</p>
        <Answer ex={ex} />
      </div>
    </div>
  )
}

const MX_CSS = `
.mx-sec{background:var(--cream);border-bottom:1px solid var(--sand);padding:clamp(56px,7vw,96px) 20px;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:28px 28px}
.mx-in{max-width:960px;margin:0 auto}
.mx-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 18px;padding-top:14px;border-top:1px solid var(--ink)}
.mx-h{font-family:var(--font-display);font-weight:400;font-size:clamp(30px,4.6vw,50px);line-height:1.06;letter-spacing:-.02em;color:var(--ink);margin:0 0 28px;max-width:22ch}
.mx-h em{color:var(--teal)}
.mx-card{color:var(--ink);background:#fff;border:1px solid var(--ink);padding:clamp(16px,3vw,28px);box-shadow:6px 6px 0 var(--sand-light)}
.mx-card p.mx-lab{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 16px;padding-bottom:10px;border-bottom:1px solid var(--sand)}
.mx-lab span:first-child{color:var(--teal)}
.mx-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px}
.mx-tabs button{font:inherit;font-family:var(--font-body);font-size:14.5px;line-height:1.3;text-align:left;color:var(--ink);background:#fff;border:1px solid var(--sand);border-radius:999px;padding:9px 15px;min-height:44px;cursor:pointer;transition:border-color .2s,background .2s,color .2s}
.mx-tabs button:hover{border-color:var(--teal);color:var(--teal)}
.mx-tabs button.on{background:var(--teal);border-color:var(--teal);color:#fff}
.mx-tabs button:focus-visible,.mx-try:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.mx-chat{display:flex;flex-direction:column;gap:14px;font-family:var(--font-body);font-size:15.5px;line-height:1.6;animation:mxIn .45s ease both}
.mx-card p{margin:0;max-width:none;font-size:inherit;line-height:inherit;color:inherit}
.mx-card p.mx-me{align-self:flex-end;max-width:84%;background:var(--teal);color:#fff;padding:11px 15px;border-radius:16px 16px 4px 16px}
.mx-her{display:flex;align-items:flex-end;gap:10px;max-width:100%}
.mx-card .mx-bub{flex:1;min-width:0;background:var(--cream-light);border:1px solid var(--sand);padding:15px 17px;border-radius:16px 16px 16px 4px;display:grid;gap:10px;color:var(--ink);animation:mxIn .5s .15s ease both}
.mx-bub ol{margin:0;padding-left:20px;display:grid;gap:8px}
.mx-bub b{color:var(--teal);font-weight:600}
.mx-d{display:inline-flex;align-items:baseline;gap:5px;background:#fff;border:1px solid var(--teal-light);border-radius:4px;padding:0 6px;font-weight:600;color:var(--teal-deep);white-space:nowrap}
.mx-d i{font-style:normal;font-family:var(--font-mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;font-weight:400;color:var(--sand-dark)}
.mx-c{font-family:var(--font-mono);font-size:12px;color:var(--sand-dark);white-space:nowrap}
.mx-card p.mx-doc{font-size:13.5px;color:var(--ink-soft);font-style:italic;border-top:1px dashed var(--sand);padding-top:9px}
.mx-try{display:inline-block;margin-top:18px;font-family:var(--font-body);font-weight:600;font-size:15px;color:var(--teal);text-decoration:none;border-bottom:1px solid var(--teal-light);padding:8px 0 2px}
.mx-try:hover{border-color:var(--teal)}
.mx-does{list-style:none;margin:36px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 28px;border-top:1px solid var(--sand)}
.mx-does li{display:grid;grid-template-columns:34px minmax(0,1fr);gap:14px;padding:20px 0;align-items:start}
.mx-does svg{width:32px;height:32px;fill:none;stroke:var(--teal);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.mx-does p{margin:0;font-family:var(--font-body);font-size:15.5px;line-height:1.55;color:var(--ink-soft)}
.mx-does b{display:block;font-family:var(--font-display);font-weight:400;font-size:21px;line-height:1.2;color:var(--ink);margin-bottom:4px}
.mx-fine{font-family:var(--font-body);font-size:13.5px;color:var(--mute);margin:10px 0 0;max-width:70ch}
.mx-card.mx-one{margin:6px 0 22px;max-width:640px}
@keyframes mxIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:760px){.mx-does{grid-template-columns:1fr}.mx-does li{border-bottom:1px solid var(--sand)}.mx-me{max-width:92%}.mx-d{white-space:normal}}
@media (prefers-reduced-motion:reduce){.mx-chat,.mx-bub{animation:none}}
`
