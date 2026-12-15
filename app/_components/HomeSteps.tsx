'use client'

import type { ReactNode } from 'react'
import { MINTA_VOICE } from './voices'
import { INTRO_STEPS } from './StepRail'
import { MEET_MINTA, PLAN_B_ORDER, TRACKER_START } from '@/lib/plan-b-order'
import { MintaOneExample } from './MintaExamples'
import { MintaStar } from './StepFigures'
import { OrderSlip } from './SynthesisShowcase'

// The homepage's five steps (Rachel, 2026-12-14: "It's all about Minta and getting the tests we want"): sign up,
// add any labs, get the tests still needed (free, printable), troubleshoot with Minta, track one minute a night.
// One idea per section. Shared with planbforautism.com (Rachel, 2026-12-06: "Copy it more.").
// `from` prefixes every signup link's tracking tag (home-, autism-). Every signup is the app's /signup link.

const APP = 'https://app.planbforpans.com'
const signup = (from: string, tag: string) => `${TRACKER_START}&from=${from}-${tag}`

export const HOME_CSS = `
.ph-calm{padding:26px 18px 20px;background:#fff;background-image:linear-gradient(rgba(31,107,107,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(31,107,107,.06) 1px,transparent 1px);background-size:22px 22px;text-align:left}
.ph-calm .pc-q{font-family:var(--font-display);font-size:27px;line-height:1.1;text-align:center;margin:8px 0 8px;color:var(--ink)}
.ph-calm .pc-q em,.wh-calm em{color:var(--teal);font-style:italic}
.ph-calm .pc-sub{font-size:12.5px;line-height:1.5;color:var(--ink-soft);text-align:center;margin:0 0 14px}
.ph-calm .pc-btn{margin:0 auto 22px;width:max-content;padding:11px 18px;background:var(--teal);color:#fff;font-size:10.5px;font-weight:600;letter-spacing:.22em;text-transform:uppercase}
.pc-k{font-family:var(--font-mono);font-size:9.5px;letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 10px;padding-bottom:7px;border-bottom:1px solid var(--ink)}
.pc-week{list-style:none;display:grid;grid-template-columns:repeat(7,1fr);margin:0 0 20px;padding:0}
.pc-week li{display:grid;justify-items:center;gap:6px;font-family:var(--font-mono);font-size:9px;color:var(--ink-soft)}
.pc-week i{width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--ink-soft)}
.pc-week li.on i{background:var(--teal);box-shadow:none}
.ph-calm .pc-read{font-family:var(--font-display);font-size:18px;line-height:1.2;margin:0 0 8px;color:var(--ink)}
.ph-calm .pc-next{font-size:11.5px;line-height:1.45;color:var(--ink-soft);margin:0}
.pc-next b,.wh-next b{font-family:var(--font-mono);font-weight:400;font-size:.8em;letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin-right:6px}
.ph-calm .pc-more{font-size:11.5px;font-weight:600;color:var(--teal);margin:12px 0 0}
.wh-calm{padding:clamp(22px,3vw,32px);background:#fff;border:1px solid var(--sand)}
.wh-calm .pc-k{font-size:11px}
.wh-read{font-family:var(--font-display);font-size:clamp(24px,2.6vw,30px);line-height:1.2;margin:18px 0 16px;color:var(--ink)}
.wh-next{font-size:var(--t-body);line-height:1.55;color:var(--ink-soft);margin:0 0 8px}
.wh-more{margin:16px 0 0;font-weight:600;color:var(--teal)}
.hs{padding:clamp(72px,9vw,128px) 24px;border-bottom:1px solid var(--sand);background:var(--cream)}
.hs.alt{background:var(--cream-light)}
.apply-strip{padding-top:clamp(48px,6vw,80px);padding-bottom:clamp(48px,6vw,80px);border-top:1px solid var(--sand)}
.apply-strip-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 12px}
.apply-strip-h{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.15;margin:0 0 12px;max-width:24ch}
.apply-strip-h em{color:var(--teal)}
.apply-strip-p{font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);margin:0;max-width:60ch}
@media (max-width:640px){.apply-strip{padding-left:16px;padding-right:16px}}
.hs-in{max-width:1200px;margin:0 auto}
.hs-intro{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 clamp(28px,4vw,44px)}
.hs-head{display:grid;grid-template-columns:auto minmax(0,1fr);gap:0 clamp(20px,3vw,40px);align-items:end;border-top:1px solid var(--ink);padding-top:22px;margin:0 0 clamp(32px,4.5vw,56px)}
.hs-num{font-family:var(--font-display);font-weight:300;font-size:clamp(72px,10vw,140px);line-height:.8;letter-spacing:-.04em;color:var(--teal);margin:0;grid-row:span 3;align-self:start}
.hs-head .step-label{margin:0 0 10px}
.hs-head h2{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;margin:0;color:var(--ink);max-width:880px}
.hs-head h2 em{color:var(--teal)}
.hs-line{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:16px 0 0;max-width:46ch}
.hs-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,6vw,88px);align-items:center}
.hs-copy p{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft);margin:0 0 18px;max-width:62ch}
.hs-copy p b{color:var(--ink)}
.hs-copy ul{list-style:none;padding:0;margin:0 0 28px;max-width:62ch}
.hs-copy li{position:relative;padding:14px 0 14px 26px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft)}
.hs-copy li:last-child{border-bottom:1px solid var(--sand)}
.hs-copy li::before{content:'+';position:absolute;left:2px;top:13px;font-family:var(--font-mono);color:var(--teal)}
.hs-copy li b{color:var(--ink)}
.hs-voice{margin:28px 0 30px;padding:4px 0 4px 22px;border-left:2px solid var(--teal);max-width:56ch}
.hs-voice blockquote{margin:0;font-family:var(--font-display);font-style:italic;font-size:clamp(18px,1.9vw,21px);line-height:1.45;color:var(--ink)}
.hs-voice figcaption{margin-top:10px;font-family:var(--font-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--sand-dark)}
.hs-cta{display:flex;flex-wrap:wrap;gap:14px 26px;align-items:center;margin-top:8px}
.hs-cta a.link-sweep{color:var(--ink);font-size:var(--t-small);padding:12px 0}
.hs-copy p.hs-minta{font-family:var(--font-display);font-size:clamp(21px,2.3vw,26px);line-height:1.35;max-width:36ch}
.hs-copy p.hs-minta b{font-weight:400}
.hs-copy p.hs-fine{font-size:var(--t-small);color:var(--sand-dark);font-style:italic;margin-top:22px}
.hs-fig{border:1px solid var(--sand);background:var(--paper,#fff);padding:clamp(16px,2.4vw,26px)}
.hs-fig-h{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 10px;display:flex;justify-content:space-between;gap:10px}
.hs-fig-h span:first-child{color:var(--teal)}
.hs-cp{margin-top:clamp(48px,6vw,80px)}
.hs-slip{min-width:0}
.hs-print{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:12px 0 0}
.hs a.tl{color:var(--teal);text-decoration:underline;text-underline-offset:4px;display:inline-block;padding:10px 0}
.hv p.pv a{display:inline-block;padding:12px 0}
@media (max-width:900px){.hs-cp .cp-tools a{min-height:44px;display:inline-flex;align-items:center}.hs-cp a{min-height:44px;display:inline-flex;align-items:center}}
.syn-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);grid-template-areas:"note card" "intake card" "facts card" "cta card";grid-template-rows:auto auto auto 1fr;gap:0 clamp(32px,6vw,88px);align-items:start}
.syn-nolabs{grid-area:note;margin:0 0 28px;padding:14px 18px;border-left:3px solid var(--teal);background:var(--cream-light);font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-nolabs b{color:var(--ink);display:block;font-family:var(--font-display);font-weight:500;font-size:20px;margin-bottom:2px}
.syn-intake{grid-area:intake;margin:-12px 0 28px;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-intake b{color:var(--ink);font-weight:600}
.syn-intake a{color:var(--teal);text-decoration:underline;text-underline-offset:4px}
.syn-card{grid-area:card;min-width:0}
.syn-facts{grid-area:facts;list-style:none;margin:0 0 28px;padding:0;max-width:52ch}
.syn-facts li{position:relative;padding:12px 0 12px 26px;border-top:1px solid var(--sand);font-size:var(--t-body);line-height:1.5;color:var(--ink-soft)}
.syn-facts li:last-child{border-bottom:1px solid var(--sand)}
.syn-facts li::before{content:'+';position:absolute;left:2px;top:11px;font-family:var(--font-mono);color:var(--teal)}
.syn-facts li b{color:var(--ink)}
.syn-cta{grid-area:cta;margin-top:0;flex-wrap:wrap}
.syn-track{flex-basis:100%;margin:0 0 14px;font-size:var(--t-body);line-height:1.6;color:var(--ink-soft);max-width:52ch}
.syn-track b{color:var(--ink);font-weight:600}
.syn-sec{flex-basis:100%;font-size:var(--t-small);color:var(--sand-dark);text-decoration:underline;text-underline-offset:3px}
@media (max-width:900px){
.hs.syn{padding-top:40px;padding-bottom:36px}
.syn .hs-line{font-size:18px;line-height:1.4;margin-top:10px}
.syn .hs-head{margin-bottom:16px;padding-top:16px}
.syn .hs-num{display:none}
.syn-grid{grid-template-columns:minmax(0,1fr);grid-template-areas:"note" "intake" "card" "facts" "cta";grid-template-rows:auto}
.syn-nolabs{margin-bottom:16px;padding:9px 12px;font-size:var(--t-small);line-height:1.5}
.syn-nolabs b{font-size:18px}
.syn-intake{margin:-6px 0 16px;font-size:var(--t-small);line-height:1.5}
.syn-intake a{display:inline-block;padding:4px 0;margin:-4px 0}
.syn-facts{display:flex;flex-wrap:wrap;gap:4px 14px;margin:16px 0 8px}
.syn-facts li,.syn-facts li:last-child{border:0;padding:0 0 0 16px;font-size:var(--t-small)}
.syn-facts li::before{top:0}
}
.mm{background-image:linear-gradient(var(--grid,rgba(0,0,0,.035)) 1px,transparent 1px),linear-gradient(90deg,var(--grid,rgba(0,0,0,.035)) 1px,transparent 1px);background-size:28px 28px}
.mm-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,6vw,88px);align-items:start;border-top:1px solid var(--ink);padding-top:22px}
.mm-h{display:flex;align-items:center;gap:16px;font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.02;letter-spacing:-.02em;color:var(--ink);margin:0 0 22px}
.mm-h em{color:var(--teal)}
.mm-copy p{margin:0 0 18px;max-width:46ch}
.mm-copy p.mm-who{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink)}
.mm-copy p.mm-does,.mm-copy p.mm-ask{font-size:var(--t-body);line-height:1.7;color:var(--ink-soft)}
.mm-copy p.mm-alone{font-family:var(--font-display);font-style:italic;font-size:clamp(22px,2.4vw,28px);line-height:1.3;color:var(--teal);margin:6px 0 4px}
.mm-copy .hs-cta{margin-top:18px}
.mm-copy p.hs-fine{font-size:var(--t-small);color:var(--sand-dark);font-style:italic;margin-top:18px}
.mm-side .mx-card.mx-one{margin-top:0}
.ph-chat{display:flex;flex-direction:column;gap:8px;margin:0 0 12px}
.ph-chat p{margin:0;font-size:11.5px;line-height:1.45;padding:7px 10px;max-width:90%;opacity:0;animation:phMsg .5s ease forwards}
.ph-chat .ph-her{align-self:flex-start;background:#fff;border:1px solid var(--sand);color:var(--ink);border-radius:12px 12px 12px 3px}
.ph-chat .ph-me{align-self:flex-end;background:var(--teal);color:#fff;border-radius:12px 12px 3px 12px}
.ph-chat .ph-tags{align-self:flex-start;display:flex;flex-wrap:wrap;gap:4px;padding:0;background:none;border:0;max-width:100%}
.ph-chat .ph-tags span{font-family:var(--font-mono);font-size:8.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--teal);border:1px solid var(--teal-light,#9cc);border-radius:3px;padding:2px 5px;background:#fff}
@keyframes phMsg{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ph-chat p{animation:none;opacity:1}}
.wh-fig{background:#fff;border:1px solid var(--ink);box-shadow:6px 6px 0 var(--sand-light,#eee);padding:clamp(16px,2.6vw,26px)}
.wh-fig .hs-fig-h{border-bottom:1px solid var(--sand);padding-bottom:10px;margin-bottom:14px}
.wh-fig dl{margin:0;display:grid;gap:14px}
.wh-fig dt{font-family:var(--font-mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);margin:0 0 4px}
.wh-fig dd{margin:0;font-size:var(--t-small);line-height:1.55;color:var(--ink)}
.wh-fig dd.wh-lead{font-family:var(--font-display);font-size:clamp(18px,1.9vw,21px);line-height:1.35}
.wh-fig dd.wh-up{color:var(--teal)}
.wh-fig p.wh-foot{margin:16px 0 0;padding-top:10px;border-top:1px dashed var(--sand);font-size:12.5px;font-style:italic;color:var(--sand-dark)}
@media (max-width:900px){.mm-grid{grid-template-columns:1fr}}
.hv{padding:clamp(72px,9vw,128px) 24px;background:var(--cream-light);border-bottom:1px solid var(--sand)}
.hv .eyebrow{text-align:center;margin:0 0 clamp(28px,4vw,44px)}
.hv .voices-feature{margin-bottom:0}
@media (max-width:900px){
.hs,.hv{padding-left:16px;padding-right:16px}
.hs-grid{grid-template-columns:1fr}
.hs-head{grid-template-columns:1fr}
.hs-num{grid-row:auto;font-size:72px;margin:0 0 12px}
.hv .voices-feature{grid-template-columns:1fr;padding:0}
}
`

function StepHead({ n, title, line }: { n: number; title: ReactNode; line?: ReactNode }) {
  const s = INTRO_STEPS[n - 1]
  return (
    <header className="hs-head">
      <p className="hs-num" aria-hidden="true">{String(n).padStart(2, '0')}</p>
      <p className="step-label"><b>{n}</b><span>{s.long}</span><span className="of">&middot; Step {n} of {INTRO_STEPS.length}</span></p>
      <h2>{title}</h2>
      {line && <p className="hs-line">{line}</p>}
    </header>
  )
}

// MEET MINTA (Rachel, 2026-12-11: "no one knows who minta is"). Who she is comes before anything she does: right
// after the hero, before the intro video and the steps. Rachel's exact words (lib/plan-b-order.ts MEET_MINTA).
export function MeetMinta({ from }: { from: string }) {
  return (
    <section className="hs mm reveal" id="meet-minta" aria-labelledby="mm-title">
      <div className="hs-in">
        <p className="hs-intro">First, who you&rsquo;ll be talking to</p>
        <div className="mm-grid">
          <div className="mm-copy">
            <h2 className="mm-h" id="mm-title"><MintaStar size={44} /><span>Meet <em>Minta.</em></span></h2>
            <p className="mm-who">{MEET_MINTA.who}</p>
            <p className="mm-does">{MEET_MINTA.does}</p>
            <p className="mm-ask">{MEET_MINTA.ask}</p>
            <p className="mm-alone">{MEET_MINTA.notAlone}</p>
            <figure className="hs-voice"><blockquote>&ldquo;{MINTA_VOICE.quote}&rdquo;</blockquote><figcaption>{MINTA_VOICE.who}</figcaption></figure>
            <div className="hs-cta">
              <a href={`${APP}/try?from=${from}-meet-minta`} rel="noopener" className="cta-teal">Ask Minta a question</a>
              <a href="#step-1" className="link-sweep">How it works &darr;</a>
            </div>
            <p className="hs-fine">Free to start. Minta isn&rsquo;t a doctor; take what she finds to yours.</p>
          </div>
          <div className="mm-side"><MintaOneExample /></div>
        </div>
      </div>
    </section>
  )
}

export default function HomeSteps({ from }: { from: string }) {
  return (
    <>
      {/* STEP 1: SIGN UP FREE. One minute, no intake form, straight to Minta. */}
      <section className="hs alt reveal" id="step-1">
        <div className="hs-in">
          <p className="hs-intro" id="how">How Plan B works &middot; five steps, in order</p>
          <StepHead n={1} title={<>Sign up free. <em>No intake form.</em></>} line="One minute. Then you go straight to Minta." />
          <div className="tracker-in" style={{ maxWidth: 'none' }}>
            <div className="phone" aria-hidden="true">
              <div className="phone-screen ph-calm">
                <p className="pc-q">Hi, I&rsquo;m <em>Minta.</em></p>
                <p className="pc-sub">Tell me about your child, in your own words.</p>
                <div className="ph-chat">
                  <p className="ph-her">Do you have any labs? A photo of the paper is fine.</p>
                  <p className="ph-me">Some from last spring.</p>
                  <p className="ph-her">Perfect. Let&rsquo;s start there.</p>
                </div>
              </div>
            </div>
            <div className="tracker-copy hs-copy">
              <p className="hs-minta">No forms to fill out first. Minta learns about your child as you talk.</p>
              <ul>
                <li><b>Free</b> for every family.</li>
                <li><b>Private.</b> Your child&rsquo;s data is yours: never sold, deleted on request.</li>
              </ul>
              <div className="hs-cta">
                <a href={signup(from, 'step1')} rel="noopener" className="cta-teal">Sign up free</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 2: ADD ANY LABS. A phone photo is fine. */}
      <section className="hs reveal" id="step-2">
        <div className="hs-in">
          <StepHead n={2} title={<>Add any labs. <em>A phone photo is fine.</em></>} line={PLAN_B_ORDER[1].line} />
          <div className="hs-grid">
            <div className="hs-copy">
              <ul>
                <li><b>Snap a photo</b> of the paper, upload the PDF, or screenshot the portal.</li>
                <li><b>Old and new.</b> Minta reads them in order, so she can see what changed.</li>
                <li><b>No labs yet?</b> Start anyway. She&rsquo;ll tell you where to begin.</li>
              </ul>
              <div className="hs-cta">
                <a href={signup(from, 'step2')} rel="noopener" className="cta-teal">Add your labs</a>
              </div>
            </div>
            <div className="mx-card mx-one" aria-label="Example: Minta reading a lab photo for a made-up child">
              <p className="mx-lab"><span>Example</span><span>A made-up child: Maya, 8</span></p>
              <div className="mx-chat">
                <p className="mx-me">[Photo] Quest results, March</p>
                <div className="mx-her">
                  <MintaStar size={30} />
                  <div className="mx-bub">
                    <p>Got it. Maya&rsquo;s ASO is <b>412</b>, up from <b>280</b> in January. I&rsquo;ve put both on her timeline, next to the strep in February.</p>
                    <p>Next I&rsquo;ll check which tests are still missing.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 3: THE TESTS STILL NEEDED. Free, right away, on a printable sheet: test + code, where, why. The worksheet
          is the sample's (Wren, an invented child). */}
      <section className="hs alt reveal" id="step-3">
        <div className="hs-in">
          <StepHead n={3} title={<>Get the tests your child still needs. <em>Free.</em></>} line="What to ask for, where to get it, and why — on one printable sheet to hand your doctor." />
          <div className="hs-grid">
            <div className="hs-copy">
              <ul>
                <li><b>What:</b> each test, with the code a doctor&rsquo;s office needs to order it.</li>
                <li><b>Where:</b> your doctor, or a lab you can order from yourself.</li>
                <li><b>Why:</b> what it could find, and what to say if the doctor pushes back.</li>
              </ul>
              <p>Right after you add your labs. No waiting, no charge.</p>
              <div className="hs-cta">
                <a href={signup(from, 'step3')} rel="noopener" className="cta-teal">Get your test list</a>
                <a href="/labs" className="link-sweep">How the tests sheet works &rarr;</a>
              </div>
            </div>
            <div className="hs-slip">
              <OrderSlip compact />
              <p className="hs-print">Sample &middot; fictional child &middot; prints on one page</p>
            </div>
          </div>
        </div>
      </section>

      {/* STEP 4: TROUBLESHOOT WITH MINTA (Rachel, 2026-12-14: "troubleshooting with her" is the heart of it). Who she
          is (Rachel's words, MEET_MINTA), one made-up exchange, one button. */}
      <section className="hs mm reveal" id="step-4">
        <div className="hs-in">
          <StepHead n={4} title={<>Tell Minta what&rsquo;s hard right now. <em>Work through it together.</em></>} line="Back and forth, any hour. She remembers everything, and gets sharper every time." />
          <div className="hs-grid" style={{ alignItems: 'start' }}>
            <div className="mm-copy">
              <p className="mm-who">{MEET_MINTA.who}</p>
              <p className="mm-ask">A meltdown, a new tic, a child who won&rsquo;t eat, a flare after strep, what to ask the doctor tomorrow. Bring it to her and think it through together, with your child&rsquo;s whole file in front of her.</p>
              <p className="mm-alone">{MEET_MINTA.notAlone}</p>
              <figure className="hs-voice"><blockquote>&ldquo;{MINTA_VOICE.quote}&rdquo;</blockquote><figcaption>{MINTA_VOICE.who}</figcaption></figure>
              <div className="hs-cta">
                <a href={`${APP}/try?from=${from}-step4`} rel="noopener" className="cta-teal">Talk to Minta</a>
                <a href="/minta" className="link-sweep">More about Minta &rarr;</a>
              </div>
              <p className="hs-fine">Minta is free to start; the tests your child needs are always free. She&rsquo;s a PANS medical detective, not a doctor. Take what she finds to yours.</p>
            </div>
            <div className="mm-side"><MintaOneExample /></div>
          </div>
        </div>
      </section>

      {/* STEP 5: TRACK ONE MINUTE A NIGHT. The app's calm Home: one question, the week, what we think. */}
      <section className="hs alt tracker-show reveal" id="step-5">
        <div className="hs-in">
          <StepHead n={5} title={<>Track one minute <em>a night.</em></>} line={PLAN_B_ORDER[4].line} />
          <div className="tracker-in" style={{ maxWidth: 'none' }}>
            <div className="phone" aria-hidden="true">
              <div className="phone-screen ph-calm">
                <p className="pc-q">How is <em>Maya</em> today?</p>
                <p className="pc-sub">Tell Minta, by talking or typing.</p>
                <p className="pc-btn">Talk to Minta</p>
                <p className="pc-k">This week</p>
                <ol className="pc-week">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <li key={i} className={i < 6 ? 'on' : ''}><i />{d}</li>)}</ol>
                <p className="pc-k">What Minta thinks</p>
                <p className="pc-read"><em>We think</em> it&rsquo;s strep that didn&rsquo;t fully clear.</p>
                <p className="pc-next"><b>Next</b> Swab everyone at home, the same week.</p>
              </div>
            </div>
            <div className="tracker-copy hs-copy">
              <p className="hs-minta">Talk or type for a minute. Minta files every detail for you.</p>
              <ul>
                <li><b>What comes before the flares,</b> and what helps, night by night.</li>
                <li><b>Your week, at a glance.</b> Seven dots, one for each night you told her.</li>
                <li><b>A record for the doctor</b> of what changed, and when.</li>
              </ul>
              <div className="hs-cta">
                <a href={signup(from, 'step5')} rel="noopener" className="cta-teal">Start free</a>
                <a href="/get-app" className="link-sweep">Get the Plan B app</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
