'use client'

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'

// Interventions for Non-Speakers (Rachel, 2026-11-29: "All this non-speaking research should be readily
// available on Plan B for autism under 'Interventions for non-speakers'" / "We are the research hub.").
// A living hub: every new study goes into WHATS_NEW and the relevant section, and UPDATED moves.
// Plain language, graded evidence, no outcome promises, not medical advice.

const APP = 'https://app.planbforpans.com'
const SIGNUP = `${APP}/signup?from=nonspeakers&interest=nonspeakers&next=/tracker`
const SUBSCRIBE = `${APP}/api/lists/subscribe`
const UPDATED = 'November 29, 2026'
const AAP = 'https://depts.washington.edu/dbpeds/ID.Eval.Mgt.Children.ASD(AAP.2020).pdf'

const WHATS_NEW: { date: string; text: ReactNode }[] = [
  {
    date: 'Mar 2026',
    text: <>The FDA approved leucovorin for cerebral folate deficiency and declined an autism indication (<L href="https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597">NBC News</L>). <a href="#leucovorin">Read the leucovorin section →</a></>,
  },
  {
    date: 'Jan 2026',
    text: <>The largest leucovorin autism trial (77 children) was retracted after the journal could not reproduce its results (<L href="https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/">The Transmitter</L>).</>,
  },
  {
    date: '2026',
    text: <>A systematic review of 5,856 records found no study that adequately tested who authors messages in facilitated spelling methods (<L href="https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/">Schlosser et al.</L>). <a href="#spelling">See the note →</a></>,
  },
  {
    date: 'Cornerstone',
    text: <>The key device trial: minimally verbal children aged 5 to 8 who started with a speech-generating device inside play therapy made about 50% more spontaneous spoken utterances at 24 weeks (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L>). <a href="#start">Start today →</a></>,
  },
]

const css = `
.ns{ background:var(--cream); color:var(--ink); font-family:var(--font-body); font-size:var(--t-body); line-height:1.7; overflow-x:hidden }
.ns *{ box-sizing:border-box }
.ns a{ color:var(--teal); text-underline-offset:3px }
.ns .w{ max-width:980px; margin:0 auto; padding:0 16px }
@media (min-width:700px){ .ns .w{ padding:0 28px } }
.ns .mono{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.2em; text-transform:uppercase; color:var(--teal) }
.ns h1,.ns h2,.ns h3{ font-family:var(--font-display); font-weight:400; color:var(--ink) }
.ns h1{ font-size:clamp(46px,9vw,104px); line-height:.94; letter-spacing:-.03em; margin:18px 0 0 }
.ns h1 em,.ns h2 em{ color:var(--teal) }
.ns h2{ font-size:var(--t-h2); line-height:1.05; letter-spacing:-.02em; margin:10px 0 18px }
.ns h3{ font-size:var(--t-h3); line-height:1.2; margin:0 0 6px }
.ns p{ margin:0 0 14px; max-width:740px }
.ns section{ padding:clamp(56px,8vw,96px) 0; border-top:1px solid var(--rule) }

.ns .hero{ padding:clamp(36px,6vw,72px) 0 0; position:relative }
.ns .hub{ font-family:var(--font-display); font-style:italic; font-size:var(--t-h3); line-height:1.35; color:var(--ink-soft); margin:22px 0 10px; max-width:720px }
.ns .stamp{ display:inline-flex; align-items:center; gap:10px; font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.16em; text-transform:uppercase; color:var(--ink-soft); border:1px solid var(--sand); padding:8px 12px; margin:6px 0 0 }
.ns .stamp i{ width:7px; height:7px; border-radius:50%; background:var(--teal); animation:nsPulse 2.2s ease-in-out infinite }
@keyframes nsPulse{ 0%,100%{ opacity:1 } 50%{ opacity:.25 } }
.ns .wave{ display:block; width:100%; height:90px; margin:34px 0 0 }
.ns .wave path{ fill:none; stroke:var(--teal); stroke-width:1.4; vector-effect:non-scaling-stroke; stroke-dasharray:2400; stroke-dashoffset:2400; animation:nsDraw 3.4s cubic-bezier(.4,0,.2,1) .5s forwards }
.ns .wave .base{ stroke:var(--sand); animation-delay:0s; animation-duration:1.4s }
@keyframes nsDraw{ to{ stroke-dashoffset:0 } }
.ns .wave-cap{ display:flex; justify-content:space-between; font-family:var(--font-mono); font-size:10px; letter-spacing:.18em; text-transform:uppercase; color:var(--mute); margin-top:6px }
.ns .nma{ border-inline-start:3px solid var(--teal); padding:6px 0 6px 16px; color:var(--ink-soft); margin:28px 0 0; font-size:var(--t-small); max-width:740px }

.ns .news{ margin:40px 0 0; border-top:1px solid var(--ink) }
.ns .news-h{ display:flex; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid var(--rule) }
.ns .news ol{ list-style:none; margin:0; padding:0 }
.ns .news li{ display:grid; grid-template-columns:110px 1fr; gap:18px; padding:16px 0; border-bottom:1px solid var(--rule); opacity:0; transform:translateY(12px); animation:nsRise .8s cubic-bezier(.2,.7,.2,1) forwards }
.ns .news li:nth-child(1){ animation-delay:.9s } .ns .news li:nth-child(2){ animation-delay:1.05s } .ns .news li:nth-child(3){ animation-delay:1.2s } .ns .news li:nth-child(4){ animation-delay:1.35s }
.ns .news .d{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.14em; text-transform:uppercase; color:var(--teal); padding-top:4px }
@keyframes nsRise{ to{ opacity:1; transform:none } }

.ns .sub{ display:grid; grid-template-columns:1fr; gap:14px; align-items:end; background:var(--cream-light); border:1px solid var(--sand); padding:clamp(20px,4vw,32px); margin:36px 0 0 }
@media (min-width:820px){ .ns .sub{ grid-template-columns:1fr 1.1fr } }
.ns .sub h3{ margin:6px 0 4px }
.ns .sub p{ margin:0; font-size:var(--t-small); color:var(--ink-soft) }
.ns .sub form{ display:flex; gap:8px; flex-wrap:wrap }
.ns .sub input[type=email]{ flex:1 1 220px; min-width:0; min-height:48px; padding:0 16px; border:1px solid var(--ink); background:#fff; font:inherit; color:var(--ink); border-radius:0 }
.ns .sub button{ min-height:48px; padding:0 22px; background:var(--teal); color:#fff; border:0; font:inherit; font-weight:600; cursor:pointer }
.ns .sub button[disabled]{ opacity:.6; cursor:default }
.ns .hp{ position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden }
.ns .msg{ flex-basis:100%; font-size:var(--t-small); margin:4px 0 0 !important; color:var(--ink) !important }

.ns .tracks{ display:grid; grid-template-columns:1fr; gap:0; margin:26px 0 0; border-top:1px solid var(--ink) }
@media (min-width:760px){ .ns .tracks{ grid-template-columns:1fr 1fr } .ns .track + .track{ border-inline-start:1px solid var(--rule); padding-inline-start:28px } }
.ns .track{ padding:22px 0 8px; position:relative }
.ns .track .bar{ height:2px; background:var(--teal); transform:scaleX(0); transform-origin:left; transition:transform 1.4s cubic-bezier(.2,.7,.2,1) }
.ns .track.b .bar{ background:var(--ink); transition-delay:.35s }
.ns .in-view .bar{ transform:scaleX(1) }
.ns .track h3{ margin-top:16px }

.ns .steps{ list-style:none; margin:22px 0 0; padding:0; counter-reset:s }
.ns .steps > li{ counter-increment:s; display:grid; grid-template-columns:52px 1fr; gap:12px; padding:18px 0; border-bottom:1px solid var(--rule) }
.ns .steps > li::before{ content:counter(s,decimal-leading-zero); font-family:var(--font-mono); font-size:13px; letter-spacing:.1em; color:var(--teal); padding-top:5px }
.ns .steps b{ font-weight:600 }
.ns .steps p{ margin:4px 0 0 }

.ns .pull{ display:grid; grid-template-columns:1fr; gap:18px; margin:30px 0 0 }
@media (min-width:760px){ .ns .pull{ grid-template-columns:auto 1fr; align-items:center; gap:30px } }
.ns .big{ font-family:var(--font-display); font-size:clamp(60px,12vw,120px); line-height:.9; color:var(--teal); letter-spacing:-.04em }
.ns .big small{ font-size:.35em; color:var(--ink-soft); letter-spacing:0 }

.ns .ladder{ list-style:none; margin:26px 0 0; padding:0 0 0 22px; position:relative }
.ns .ladder::before{ content:''; position:absolute; left:5px; top:10px; bottom:10px; width:1px; background:var(--teal); transform:scaleY(0); transform-origin:top; transition:transform 1.6s cubic-bezier(.2,.7,.2,1) }
.ns .in-view .ladder::before, .ns .ladder.in-view::before{ transform:scaleY(1) }
.ns .ladder > li{ position:relative; padding:0 0 26px 18px }
.ns .ladder > li::before{ content:''; position:absolute; left:-22px; top:9px; width:11px; height:11px; border-radius:50%; background:var(--cream); border:1.5px solid var(--teal) }
.ns .ladder .when{ display:block; font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.16em; text-transform:uppercase; color:var(--mute); margin-bottom:4px }

.ns .split{ display:grid; grid-template-columns:1fr; gap:18px; margin:22px 0 0 }
@media (min-width:760px){ .ns .split{ grid-template-columns:1fr 1fr; gap:32px } }
.ns .split > div{ border-top:1px solid var(--ink); padding-top:16px }
.ns .stat{ font-family:var(--font-display); font-size:clamp(40px,7vw,64px); line-height:1; color:var(--teal); margin:0 0 6px }

.ns .tl{ list-style:none; margin:22px 0 0; padding:0 }
.ns .tl li{ display:grid; grid-template-columns:96px 1fr; gap:16px; padding:14px 0; border-bottom:1px solid var(--rule) }
.ns .tl .y{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.14em; text-transform:uppercase; color:var(--teal); padding-top:4px }

.ns table{ width:100%; border-collapse:collapse; margin:22px 0 0; font-size:var(--t-small); line-height:1.55 }
.ns th{ text-align:start; font-family:var(--font-mono); font-size:var(--t-label); font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:var(--mute); padding:0 12px 10px 0; border-bottom:1px solid var(--ink) }
.ns td{ vertical-align:top; padding:14px 12px 14px 0; border-bottom:1px solid var(--rule); color:var(--ink-soft) }
.ns td:first-child{ color:var(--ink); font-family:var(--font-display); font-size:18px; line-height:1.3; width:28% }
.ns .g{ display:inline-block; white-space:nowrap; font-family:var(--font-mono); font-size:10px; letter-spacing:.12em; text-transform:uppercase; padding:3px 7px; border:1px solid currentColor }
.ns .g.rct{ color:var(--teal) } .ns .g.small{ color:var(--teal-deep) } .ns .g.cs{ color:var(--sand-dark) } .ns .g.eo{ color:var(--sand-dark); border-style:dashed } .ns .g.null{ color:var(--signal) }
@media (max-width:700px){
  .ns thead{ display:none }
  .ns tr{ display:block; padding:14px 0; border-bottom:1px solid var(--rule) }
  .ns td{ display:block; width:auto !important; padding:3px 0; border:0 }
  .ns td[data-l]::before{ content:attr(data-l); display:block; font-family:var(--font-mono); font-size:10px; letter-spacing:.14em; text-transform:uppercase; color:var(--mute); margin-top:6px }
}

.ns .note{ border:1px solid var(--sand); background:var(--cream-light); padding:clamp(20px,4vw,30px); margin:22px 0 0 }
.ns .note p:last-child{ margin-bottom:0 }

.ns .flags{ list-style:none; margin:20px 0 0; padding:0 }
.ns .flags li{ padding:14px 0 14px 28px; border-bottom:1px solid var(--rule); position:relative }
.ns .flags li::before{ content:''; position:absolute; left:2px; top:22px; width:12px; height:2px; background:var(--signal) }
.ns .flags li.urgent{ color:var(--ink) } .ns .flags li.urgent b{ color:var(--signal) }

.ns .gaps{ columns:2 300px; column-gap:36px; margin:18px 0 0; padding-inline-start:18px }
.ns .gaps li{ break-inside:avoid; margin:0 0 12px }

.ns .cta{ background:var(--teal); color:#fff; border-top:0 }
.ns .cta h2,.ns .cta p{ color:#fff } .ns .cta h2 em{ color:var(--teal-light) } .ns .cta .mono{ color:var(--teal-light) }
.ns .cta a.btn{ display:inline-flex; align-items:center; min-height:52px; padding:0 26px; background:#fff; color:var(--teal-deep); text-decoration:none; font-weight:600; margin-top:10px }
.ns .cta a.btn:hover{ background:var(--cream-light) }

.ns .src{ columns:2 320px; column-gap:36px; font-size:var(--t-small); margin:18px 0 0; padding-inline-start:20px; color:var(--ink-soft) }
.ns .src li{ break-inside:avoid; margin:0 0 6px; overflow-wrap:anywhere }

@media (max-width:560px){ .ns .news li,.ns .tl li{ grid-template-columns:1fr; gap:4px } }
.ns .reveal{ opacity:0; transform:translateY(22px); transition:opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1) }
.ns .reveal.in-view{ opacity:1; transform:none }
@media (prefers-reduced-motion: reduce){
  .ns .reveal,.ns .news li{ opacity:1; transform:none; animation:none; transition:none }
  .ns .wave path{ animation:none; stroke-dashoffset:0 }
  .ns .track .bar,.ns .ladder::before{ transform:none; transition:none }
  .ns .stamp i{ animation:none }
}
`

function L({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Grade({ k, children }: { k: 'rct' | 'small' | 'cs' | 'eo' | 'null'; children: ReactNode }) {
  return <span className={`g ${k}`}>{children}</span>
}

function Signup() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error' | 'offline'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!email) return
    setState('sending')
    try {
      const res = await fetch(SUBSCRIBE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, list: 'nonspeakers', source: 'site-nonspeakers', website }),
      })
      const data = await res.json().catch(() => null)
      setState(res.ok && data && data.ok ? 'ok' : 'error')
    } catch {
      setState('offline')
    }
  }

  return (
    <div className="sub reveal" id="subscribe">
      <div>
        <span className="mono">Research by email</span>
        <h3>Get new non-speaker research by email</h3>
        <p>When a new study changes something on this page, we send a short note. No more than every two weeks.</p>
      </div>
      {state === 'ok' ? (
        <p className="msg" role="status">Check your email to confirm.</p>
      ) : (
        <form onSubmit={submit}>
          <input type="email" required placeholder="you@example.com" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className="hp" aria-hidden="true">
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
          </div>
          <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send me updates'}</button>
          {state === 'error' && <p className="msg" role="status">That didn’t go through. Please check the address and try again, or <a href={SIGNUP}>sign up in the free Plan B app</a> to get updates.</p>}
          {state === 'offline' && <p className="msg" role="status"><a href={SIGNUP}>Sign up in the free Plan B app to get updates</a>.</p>}
        </form>
      )}
    </div>
  )
}

const SOURCES: [string, string][] = [
  ['Kasari et al. 2014, speech-generating device trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683'],
  ['Kasari follow-up (PMC4930379)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4930379'],
  ['Millar, Light & Schlosser 2006, AAC and speech', 'https://pubmed.ncbi.nlm.nih.gov/16671842/'],
  ['Schlosser & Wendt 2008, AAC in autism', 'https://pubmed.ncbi.nlm.nih.gov/18663107/'],
  ['Sandbank et al. 2023, BMJ', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209'],
  ['Pope, Light & Laubscher, NDBI + aided AAC', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/'],
  ['O’Neill & Light 2018, aided input meta-analysis', 'https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132'],
  ['Biggs 2018, 48-study review', 'https://pubmed.ncbi.nlm.nih.gov/30198767/'],
  ['American Academy of Pediatrics 2020 clinical report', AAP],
  ['AAP 2020 (PubMed 31843864)', 'https://pubmed.ncbi.nlm.nih.gov/31843864/'],
  ['ASHA AAC Practice Portal', 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/'],
  ['Yoder & Stone 2006, PECS', 'https://pubmed.ncbi.nlm.nih.gov/16908870/'],
  ['Schreibman & Stahmer 2014, PECS vs PRT', 'https://link.springer.com/doi/10.1007/s10803-013-1972-y'],
  ['Howlin 2007 secondary analysis', 'https://pubmed.ncbi.nlm.nih.gov/21787048/'],
  ['Ganz et al., PECS vs SGD meta-analysis', 'https://oaktrust.library.tamu.edu/bitstream/1969.1/152272/1/AAC%20Meta_revisions_2014.06.pdf'],
  ['Pickles et al. 2016, PACT, Lancet', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131'],
  ['Hanen More Than Words review (PMC4783130)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130'],
  ['JSLHR 2023, apraxia in minimally verbal autism', 'https://pubs.asha.org/doi/pdf/10.1044/2023_JSLHR-23-00384?download=true'],
  ['Chenausky 2019, motor-speech impairment', 'https://www.bu.edu/autism/files/2020/03/Chenausky-etal-2019-sp-impairment-predicts-EL-in-MV-but-not-LV-ASD.pdf'],
  ['Chenausky 2022, AMMT trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969'],
  ['Chenausky 2016, AMMT matched study', 'https://bu.edu/autism/files/2016/11/Chenausky_Norton_TagerFlusberg_Schlaug_minimally-verbal_Autism_PLoS-One-2016.pdf'],
  ['ASHA Perspectives 2020, CAS treatments', 'https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165'],
  ['Rogers 2006, PROMPT pilot', 'https://link.springer.com/doi/10.1007/s10803-006-0142-x'],
  ['Rogers 2019, ESDM toddler trial', 'https://escholarship.org/content/qt2mz330nq/qt2mz330nq.pdf'],
  ['RESCUE ESES trial', 'https://discovery.ucl.ac.uk/id/eprint/10189297/2/Cross_Corticosteroids%20versus%20clobazam%20for%20treatment%20of%20children%20with%20epileptic%20encephalopathy%20with%20spike-wave%20activation%20in%20sleep_AAM.pdf'],
  ['Great Ormond Street, Landau-Kleffner syndrome', 'https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/'],
  ['Pediatric anti-NMDA receptor encephalitis cohort (PMC2826225)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225'],
  ['Early vs late diagnosis in autoimmune encephalitis (PMC4516400)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400'],
  ['Connery et al. 2018, IVIG series', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890'],
  ['Critique of the antibody panel (PMC6355775)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6355775'],
  ['IVIG wearing-off case report (PMC8577953)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8577953'],
  ['Frankovich et al. 2017, PANS Research Consortium guidance', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386'],
  ['Scott et al., NMDA encephalitis as autistic regression', 'https://www.researchgate.net/profile/Ori_Scott/publication/257350746_Anti-N-Methyl-D-Aspartate_NMDA_Receptor_Encephalitis_An_Unusual_Cause_of_Autistic_Regression_in_a_Toddler/links/00b7d525355a46af4b000000.pdf'],
  ['Frye et al. 2018, leucovorin trial', 'https://www.nature.com/articles/mp2016168'],
  ['ClinicalTrials.gov NCT01602016', 'https://clinicaltrials.gov/study/NCT01602016'],
  ['The Transmitter, leucovorin trial retracted', 'https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/'],
  ['NBC News, FDA leucovorin decision', 'https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597'],
  ['AAP FAQ on leucovorin', 'https://aap.org/en/patient-care/autism/use-of-leucovorin-in-autistic-pediatric-patients/frequently-asked-questions-faqs-for-pediatricians-and-other-prescribing-pediatric-clinicians'],
  ['Tuchman & Rapin 1997, EEG and regression', 'https://scilit.com/publications/819744f1c313251bc6bf5e3eef8a1c75'],
  ['Sleep EEG and ESES (PMC10887038)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10887038/'],
  ['ESES duration and outcome (PMC5716110)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5716110/'],
  ['Landau-Kleffner pattern (PMC320814)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC320814'],
  ['Genetic diagnostic yield in autism (PMC8068856)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8068856'],
  ['PATS trial, JAMA 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10698619'],
  ['Adenotonsillectomy case report (PubMed 16638513)', 'https://pubmed.ncbi.nlm.nih.gov/16638513/'],
  ['Heavy-metal testing (PMC6982422)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6982422'],
  ['ARFID and B12, J Eat Disord 2024', 'https://jeatdisord.biomedcentral.com/articles/10.1186/s40337-024-01042-8'],
  ['Iron RCT in autism (PMC8997833)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8997833'],
  ['Wodka 2013, via Kennedy Krieger', 'https://kennedykrieger.org/stories/interactive-autism-network-ian/speech_onset_study'],
  ['Wodka 2013, via ScienceDaily', 'https://www.sciencedaily.com/releases/2013/03/130304104912.htm'],
  ['Pickles, Anderson & Lord 2014', 'https://vivo.weill.cornell.edu/display/pubid24889883'],
  ['Yoder 2015, predictors in minimally verbal preschoolers', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4495651'],
  ['Chenausky 2018, sound imitation', 'https://www.bu.edu/autism/files/2019/03/Chenausky_et_al-2018-Autism_Research.pdf'],
  ['34 CFR 300.105, assistive technology', 'https://www.law.cornell.edu/cfr/text/34/300.105'],
  ['ASHA summary of 2024 ED guidance', 'https://asha.org/siteassets/practice-management/assistive-technology-for-students.pdf'],
  ['CMS LCD L33739, speech-generating devices', 'https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDid=33739'],
  ['Iowa Medicaid example', 'https://hhs.iowa.gov/media/309/download'],
  ['CMS EPSDT coverage guide', 'https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf'],
  ['Chatham 2018, Vineland meaningful change', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5997920'],
  ['Tager-Flusberg 2009, NIDCD benchmarks', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2819321/'],
  ['UNC 2024, intervention hours', 'https://news.unchealthcare.org/2024/06/new-study-suggests-higher-amounts-of-intervention-may-not-be-more-helpful-for-children-on-the-autism-spectrum/'],
  ['Rogers 2021, ESDM 15 vs 25 hours', 'https://pubmed.ncbi.nlm.nih.gov/32853704/'],
  ['Sikich 2021, oxytocin, NEJM', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9701092/'],
  ['The Transmitter, bumetanide trials terminated', 'https://www.thetransmitter.org/spectrum/french-pharma-firms-terminate-trials-of-bumetanide-for-autism/'],
  ['Servier bumetanide lay summary', 'https://clinicaltrials.servier.com/wp-content/uploads/CL3-95008-001-laysummary-2022.01.27.pdf'],
  ['Balovaptan pediatric trial (PMC9260643)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9260643'],
  ['Balovaptan adult phase 3, Neuropsychopharmacology 2023', 'https://www.nature.com/articles/s41386-023-01573-9.pdf'],
  ['Suramin trial (PMC5497533)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5497533'],
  ['European Pharmaceutical Review, suramin', 'https://www.europeanpharmaceuticalreview.com/?p=164740'],
  ['Minocycline in regressive autism (PMC3663771)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3663771'],
  ['Duke Health, cord blood study', 'https://corporate.dukehealth.org/news/cord-blood-study-provides-insights-benefits-limitations-autism-treatment'],
  ['Cord blood trial (PMC5866927)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5866927/'],
  ['Hyperbaric oxygen replication (PubMed 22987458)', 'https://pubmed.ncbi.nlm.nih.gov/22987458/'],
  ['Cochrane, hyperbaric oxygen', 'https://pubmed.ncbi.nlm.nih.gov/27737490/'],
  ['Cochrane 2022, music therapy', 'https://www.cochrane.org/evidence/CD004381_music-therapy-autistic-people'],
  ['TIME-A trial via NIHR', 'https://evidence.nihr.ac.uk/?p=38691'],
  ['Cochrane CD009383, oral-motor exercises', 'https://www.cochrane.org/evidence/CD009383_non-speech-oral-motor-treatment-children-developmental-speech-sound-disorders'],
  ['ASHA 2009, oral-motor exercises', 'https://pubs.asha.org/doi/full/10.1044/1058-0360(2009/09-0006)'],
  ['The Transmitter, chelation study canceled', 'https://thetransmitter.org/spectrum/chelation-study-cancelled'],
  ['CDC MMWR, chelation death', 'https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5508a3.htm'],
  ['NBC News, FDA warning on chlorine dioxide', 'https://www.nbcnews.com/news/us-news/drink-ing-bleach-will-not-cure-cancer-or-autism-fda-warns-n1041636'],
  ['ASHA position statement PS2018-00351', 'https://www.asha.org/policy/PS2018-00351/'],
  ['ASHA position statement PS2018-00352', 'https://www.asha.org/policy/PS2018-00352/'],
  ['ASHA list of organizations sharing the caution', 'https://www.asha.org/SLP/Cautions-Against-Use-of-FC-and-RPM-Widely-Shared/'],
  ['Schlosser et al. 2026, via The Transmitter', 'https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/'],
]

export default function NonSpeakersHub() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.12, rootMargin: '-30px 0px' },
    )
    document.querySelectorAll('.ns .reveal, .ns .tracks, .ns .ladder').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main className="ns">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="hero">
        <div className="w">
          <p className="mono" style={{ margin: 0 }}><a href="/for-autism" style={{ textDecoration: 'none' }}>Plan B for Autism</a> &nbsp;/&nbsp; Research hub</p>
          <h1>Interventions for <em>Non-Speakers</em></h1>
          <p className="hub">Plan B is the research hub for families of non-speaking children. Every new study we find is added here.</p>
          <span className="stamp"><i aria-hidden="true" />Last updated: {UPDATED}</span>

          <svg className="wave" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
            <path className="base" d="M0 45 L1000 45" />
            <path d="M0 45 L180 45 L200 42 L215 48 L240 45 L330 45 L345 36 L358 56 L370 40 L384 50 L400 45 L480 45 L492 30 L504 62 L516 26 L528 64 L540 34 L552 54 L566 45 L640 45 L650 22 L662 70 L674 16 L686 74 L698 24 L710 66 L722 32 L736 58 L750 45 L1000 45" />
          </svg>
          <div className="wave-cap" aria-hidden="true"><span>Sounds</span><span>Signs · taps</span><span>Words</span></div>

          <p className="nma"><b>Not medical advice.</b> A map to build with your child’s doctor and speech therapist. Every child is different, gains in every trial were modest and varied widely, and nothing here is a promise.</p>

          <div className="news">
            <div className="news-h"><span className="mono">What’s new</span><span className="mono" style={{ color: 'var(--mute)' }}>Newest first</span></div>
            <ol>{WHATS_NEW.map((n, i) => <li key={`${n.date}-${i}`}><span className="d">{n.date}</span><span>{n.text}</span></li>)}</ol>
          </div>

          <Signup />
        </div>
      </header>

      <section id="short-answer" style={{ marginTop: 56 }}>
        <div className="w">
          <p className="mono">01 · The short answer</p>
          <h2>Communicate now. <em>Check the body in parallel.</em></h2>
          <p>The approach with the best trial support is to give the child a way to communicate right away, a speech-generating device or picture system that adults model on all day, inside play-based engagement therapy. At the same time, the family and the child’s doctors work through a short list of medical checks that can find a hidden blocker. Neither track waits for the other.</p>
          <div className="tracks">
            <div className="track a">
              <div className="bar" />
              <span className="mono">Track A · starts the day you’re worried</span>
              <h3>Communication</h3>
              <p>AAC (augmentative and alternative communication) within reach all day, every adult modeling on it, therapy that builds the device in. It never pauses for the workup.</p>
            </div>
            <div className="track b">
              <div className="bar" />
              <span className="mono" style={{ color: 'var(--ink)' }}>Track B · in parallel, in order</span>
              <h3>Medical checks</h3>
              <p>Hearing, a motor-speech evaluation, a sleep EEG when words were lost, then genetics. Other checks when there’s a reason. It is never skipped because therapy has started.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="start">
        <div className="w">
          <div className="reveal">
            <p className="mono">02 · Start today</p>
            <h2>Give your child <em>a way to talk</em> now.</h2>
            <p>In the key randomized trial, 61 minimally verbal children aged 5 to 8 all got play-based therapy (JASPER plus Enhanced Milieu Teaching). Half also got an iPad speech-generating device from day one. At 24 weeks the device group produced <b>61.9 spontaneous communicative utterances versus 40.3</b> in a 20-minute play sample, more different words and nearly twice as many comments. Starting with the device worked better than adding it later (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L>). The trial was smaller than planned and lost a quarter of children by week 36, but a follow-up still found school-aged minimally verbal children “make significant gains” with a device-first approach (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4930379">PMC4930379</L>).</p>
          </div>

          <ol className="steps reveal">
            <li><div><b>Put a communication system within arm’s reach all waking hours.</b><p>A paper core-word board or a robust AAC app on a tablet. ASHA says plainly that “there are no prerequisites for AAC intervention” (<L href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">ASHA</L>). A child doesn’t have to show “readiness” first.</p></div></li>
            <li><div><b>Every adult models on it, several times an hour, without demanding a response.</b><p>Tap “more,” “go,” “all done” while saying them. Partner modeling is the active ingredient with the most consistent support (<L href="https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132">O’Neill &amp; Light 2018</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/30198767/">Biggs 2018</L>). Understanding comes before use, so expect weeks of modeling first.</p></div></li>
            <li><div><b>Choose play-based therapy that builds the device in.</b><p>Ask for JASPER, EMT or another naturalistic developmental behavioral intervention (NDBI) delivered with the child’s AAC, not speech drills alone. NDBIs had larger language effects when aided AAC was built in (<L href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/">Pope, Light &amp; Laubscher</L>).</p></div></li>
            <li><div><b>Join a parent coaching program</b> so modeling happens at home, at meals, in the car and at the park.<p>Coaching improves interaction more than word counts. PACT showed no language difference at follow-up (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131">Pickles 2016</L>), and Hanen More Than Words did not separate from usual care (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130">review</L>). It is how modeling reaches the hours outside therapy.</p></div></li>
            <li><div><b>Request services in writing.</b><p>Under 3: Early Intervention (IDEA Part C). 3 and older: the school district. Ask specifically for an AAC/assistive technology evaluation. The IEP team must consider assistive technology at every IEP meeting (<L href="https://www.law.cornell.edu/cfr/text/34/300.105">34 CFR 300.105</L>; <L href="https://asha.org/siteassets/practice-management/assistive-technology-for-students.pdf">ASHA summary</L>).</p></div></li>
            <li><div><b>Find a speech-language pathologist (SLP) who does both AAC and motor-speech assessment.</b><p>For a dedicated device, insurers and Medicaid usually require an SLP evaluation, a physician prescription and often a one-month trial (<L href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDid=33739">CMS LCD L33739</L>; <L href="https://hhs.iowa.gov/media/309/download">Iowa Medicaid example</L>). Medicaid EPSDT must cover a medically necessary device for children under 21 (<L href="https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf">CMS EPSDT guide</L>).</p></div></li>
            <li><div><b>Don’t wait for “they’ll talk eventually,” or for a diagnosis.</b><p>The AAP says to start intervention when a delay is identified, not after the autism evaluation (<L href="https://pubmed.ncbi.nlm.nih.gov/31843864/">AAP 2020</L>).</p></div></li>
          </ol>

          <div className="pull reveal">
            <div className="big">0<small> of 27</small></div>
            <div>
              <h3>AAC does not hold back speech.</h3>
              <p>In a meta-analysis of 27 cases, <b>none lost speech after AAC began and 89% gained some</b>, though gains were modest (<L href="https://pubmed.ncbi.nlm.nih.gov/16671842/">Millar, Light &amp; Schlosser 2006</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/18663107/">Schlosser &amp; Wendt 2008</L>). The AAP says AAC “does not delay onset of speech” and “may enhance emergence of spoken words,” with a caveat: a device alone won’t produce functional communication “without a therapeutic plan” (<L href={AAP}>AAP 2020</L>).</p>
            </div>
          </div>

          <div className="note reveal">
            <span className="mono">Why devices get abandoned</span>
            <p style={{ marginTop: 8 }}>About a third of AAC systems are abandoned (<L href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">ASHA</L>). The usual reasons: adults anticipate every need, so there’s nothing to ask for. The device lives in a backpack or on the charger. Only the therapist models. Use is expected before weeks of modeling. AAC is removed when speech starts. Emerging speech is not a reason to take the device away.</p>
            <p>Device type matters less than consistent use. Picture exchange (PECS) has three small trials (<L href="https://pubmed.ncbi.nlm.nih.gov/16908870/">Yoder &amp; Stone 2006</L>; <L href="https://link.springer.com/doi/10.1007/s10803-013-1972-y">Schreibman &amp; Stahmer 2014</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/21787048/">Howlin 2007</L>), and one meta-analysis found no outcome difference between PECS and speech-generating devices for school-aged children (<L href="https://oaktrust.library.tamu.edu/bitstream/1969.1/152272/1/AAC%20Meta_revisions_2014.06.pdf">Ganz et al.</L>).</p>
          </div>
        </div>
      </section>

      <section id="medical">
        <div className="w">
          <div className="reveal">
            <p className="mono">03 · Medical checks, in order</p>
            <h2>Four checks that can find <em>a blocker therapy can’t fix.</em></h2>
            <p>Most non-speaking autistic children don’t have a single treatable medical cause. The point of the workup is that a few conditions are common enough, and treatable enough, that missing them costs a child time.</p>
          </div>
          <ol className="ladder">
            <li>
              <span className="when">First, every time</span>
              <h3>Hearing test</h3>
              <p>The AAP says children with language delay “should have an evaluation of their hearing as part of their initial evaluation” (<L href={AAP}>AAP 2020</L>). A child who won’t sit for a booth test still needs one by another method.</p>
            </li>
            <li>
              <span className="when">Second</span>
              <h3>Motor-speech (apraxia) evaluation</h3>
              <p>Research samples put signs of childhood apraxia of speech, where the brain knows the word but can’t plan the mouth movements, at <b>25% to 50%</b> of minimally verbal autistic children (<L href="https://pubs.asha.org/doi/pdf/10.1044/2023_JSLHR-23-00384?download=true">JSLHR 2023</L>), and motor-speech impairment predicts expressive language (<L href="https://www.bu.edu/autism/files/2020/03/Chenausky-etal-2019-sp-impairment-predicts-EL-in-MV-but-not-LV-ASD.pdf">Chenausky 2019</L>). It changes which therapy a child gets. The only autism-specific motor-speech RCT is Auditory-Motor Mapping Training (sung words plus drum tapping) in 14 children (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969">Chenausky 2022</L>). ReST, DTTC and PROMPT have support in apraxia but haven’t been tested in autism (<L href="https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165">ASHA 2020</L>; <L href="https://link.springer.com/doi/10.1007/s10803-006-0142-x">Rogers 2006</L>).</p>
            </li>
            <li>
              <span className="when">Third, when words or skills were lost</span>
              <h3>A sleep EEG that captures non-REM sleep</h3>
              <p>The AAP reserves an overnight EEG for “late or atypical loss of language”: regression after age 2, motor regression, or more than one regression (<L href={AAP}>AAP 2020</L>). The target is a sleep-only seizure pattern called ESES (also CSWS), and its language-focused form, Landau-Kleffner syndrome. In a 585-child cohort, 14% of non-epileptic children who regressed had epileptiform sleep EEGs versus 6% who didn’t (<L href="https://scilit.com/publications/819744f1c313251bc6bf5e3eef8a1c75">Tuchman &amp; Rapin 1997</L>). A short daytime EEG can miss ESES entirely (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10887038/">PMC10887038</L>), and deficits tend to persist when ESES has run more than three years (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5716110/">PMC5716110</L>). If ESES is found, steroids have the best trial result, and some common seizure drugs can make it worse (<L href="https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/">GOSH</L>). Isolated spikes without ESES are different: there’s no evidence that treating them restores language.</p>
            </li>
            <li>
              <span className="when">Fourth</span>
              <h3>Genetic testing</h3>
              <p>The AAP says genetic evaluation “should be recommended and offered to all families”: chromosomal microarray and fragile X, MECP2 for girls, then exome sequencing if those are negative (<L href={AAP}>AAP 2020</L>). In one cohort of 343 autistic children, 12.8% received a genetic diagnosis, three-quarters of them from exome sequencing (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8068856">PMC8068856</L>). A diagnosis rarely restores speech, but it can point to treatable conditions.</p>
            </li>
          </ol>

          <div className="note reveal">
            <span className="mono">When there’s a reason</span>
            <ul style={{ margin: '10px 0 0', paddingInlineStart: 18 }}>
              <li><b>Pica, chewing or mouthing:</b> a blood lead test and ferritin. The AAP backs lead screening and finds no evidence for hair or urine heavy-metal tests (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6982422">PMC6982422</L>).</li>
              <li><b>A very restricted diet (ARFID):</b> ferritin, B12 and other nutrients, since ARFID is linked to low B12 intake (<L href="https://jeatdisord.biomedcentral.com/articles/10.1186/s40337-024-01042-8">J Eat Disord 2024</L>). Iron deficiency is common in some autism samples, though the one RCT of iron found no effect on autism symptoms (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8997833">PMC8997833</L>).</li>
              <li><b>Snoring or restless sleep:</b> a sleep apnea evaluation. Removing tonsils and adenoids improved behavior in general pediatric trials (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10698619">PATS, JAMA 2023</L>); in autism, the speech evidence is a single case report (<L href="https://pubmed.ncbi.nlm.nih.gov/16638513/">PubMed 16638513</L>).</li>
              <li><b>Pain, constipation or reflux:</b> a GI evaluation. The AAP lists these among common co-occurring conditions (<L href="https://pubmed.ncbi.nlm.nih.gov/31843864/">AAP 2020</L>).</li>
              <li><b>Atypical regression, low muscle tone, unusual head growth or an abnormal neurological exam:</b> metabolic labs (plasma amino acids, urine organic acids, acylcarnitines) and MRI (<L href={AAP}>AAP 2020</L>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="immune">
        <div className="w">
          <div className="reveal">
            <p className="mono">04 · The immune branch</p>
            <h2>When language loss <em>tracks the immune system.</em></h2>
            <p>Mainstream autism guidelines don’t address PANS, so this branch leans on the autoimmune encephalitis literature, the clearest place where language loss is treatable. Anti-NMDA receptor encephalitis has presented in a toddler as an autistic-looking regression with loss of language and eye contact (<L href="https://www.researchgate.net/profile/Ori_Scott/publication/257350746_Anti-N-Methyl-D-Aspartate_NMDA_Receptor_Encephalitis_An_Unusual_Cause_of_Autistic_Regression_in_a_Toddler/links/00b7d525355a46af4b000000.pdf">Scott et al.</L>).</p>
          </div>
          <div className="split reveal">
            <div>
              <p className="stat">53% → 74%</p>
              <p>In pediatric cohorts, 53% of children had severe speech deficits at admission, and 74% recovered fully or substantially with immunotherapy (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225">PMC2826225</L>).</p>
            </div>
            <div>
              <p className="stat">78% vs 13%</p>
              <p>Complete recovery with early versus late diagnosis (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400">PMC4516400</L>). That gap is the strongest argument here for not waiting.</p>
            </div>
          </div>
          <div className="reveal" style={{ marginTop: 30 }}>
            <h3>PANS and PANDAS</h3>
            <p>PANS can come on suddenly or gradually: symptoms can creep in and then flare with illness, so a referral shouldn’t depend on an abrupt start. Signs that warrant neuroimmunology input are language loss or a plateau that tracks infections, together with new OCD, restricted eating, urinary symptoms, sleep disruption, movement changes, catatonia or psychiatric change. Standard workup in that setting includes autoantibody panels, MRI and EEG (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">PMC6086890</L>).</p>
            <p>The PANS Research Consortium guidance describes NSAIDs, steroids, IVIG and plasma exchange by severity, and calls its own evidence base thin (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386">Frankovich 2017</L>). <b>No PANS or IVIG study has measured speech yet.</b> In an open-label IVIG series for autism with suspected autoimmune encephalopathy, 90% of parents reported some improvement on behavior scales and 62% of children had side effects; the antibody panel used to select children is also positive in many healthy people (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">Connery 2018</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6355775">critique</L>). In one reported child, language gains faded about three weeks after each dose (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8577953">PMC8577953</L>). A log of words, sounds and behavior by week of a treatment cycle can show a wearing-off pattern no lab will catch.</p>
          </div>
        </div>
      </section>

      <section id="leucovorin">
        <div className="w">
          <div className="reveal">
            <p className="mono">05 · Leucovorin</p>
            <h2>One trial, <em>contested.</em></h2>
            <p>Leucovorin (folinic acid) is the one drug with a placebo-controlled language result in autism. The interest centers on folate receptor-alpha autoantibodies (FRAA), which can block folate from reaching the brain.</p>
          </div>
          <ol className="tl reveal">
            <li><span className="y">2018</span><span>In a 48-child trial, verbal communication improved with an effect size of 0.70 overall and 0.91 in FRAA-positive children (<L href="https://www.nature.com/articles/mp2016168">Frye 2018</L>). The trial was placed on FDA clinical hold for investigator non-compliance (<L href="https://clinicaltrials.gov/study/NCT01602016">NCT01602016</L>).</span></li>
            <li><span className="y">Jan 2026</span><span>The largest replication, a 77-child trial, was retracted after the journal could not reproduce its results (<L href="https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/">The Transmitter</L>).</span></li>
            <li><span className="y">Mar 2026</span><span>The FDA approved leucovorin for cerebral folate deficiency and declined an autism indication. A senior official said the data were insufficient “to establish efficacy for autism more broadly” (<L href="https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597">NBC News</L>).</span></li>
            <li><span className="y">AAP</span><span>The AAP advises shared decision-making, and notes that FRAA tests are not FDA-cleared or standardized and that leucovorin can mask B12 deficiency (<L href="https://aap.org/en/patient-care/autism/use-of-leucovorin-in-autistic-pediatric-patients/frequently-asked-questions-faqs-for-pediatricians-and-other-prescribing-pediatric-clinicians">AAP FAQ</L>).</span></li>
          </ol>
          <p className="reveal" style={{ marginTop: 18 }}>Questions families bring to the prescriber: Has FRAA been tested, and B12? If a trial is considered, will it run alongside speech therapy, and which standardized language measure will show whether it’s working at about 12 weeks?</p>
        </div>
      </section>

      <section id="later">
        <div className="w reveal">
          <p className="mono">06 · Is it too late?</p>
          <h2>Many children gain words <em>after age four.</em></h2>
          <p>In 535 autistic children with no phrase speech at age 4, <b>70% later gained phrase speech and 47% fluent speech</b>, some after age 8 (<L href="https://kennedykrieger.org/stories/interactive-autism-network-ian/speech_onset_study">Wodka 2013</L>). The AAP notes phrase speech “may occur to at least age 10 years” (<L href={AAP}>AAP 2020</L>). The other side, stated as clearly: about <b>25% to 30% of autistic children remain minimally verbal into school age</b> even after years of intervention (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">PMC4030683</L>), and language trajectories separate most before about age 6 (<L href="https://vivo.weill.cornell.edu/display/pubid24889883">Pickles, Anderson &amp; Lord 2014</L>). The window is open, but it narrows. That’s why AAC belongs at the start, not as a last resort.</p>
          <p>The strongest predictors of later speech were nonverbal IQ and social engagement (<L href="https://www.sciencedaily.com/releases/2013/03/130304104912.htm">Wodka 2013</L>). Among minimally verbal preschoolers, growth was predicted by response to joint attention, intentional communication, the number of consonant sounds a child makes, and how responsively parents talk back (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4495651">Yoder 2015</L>), and by the ability to imitate sounds (<L href="https://www.bu.edu/autism/files/2019/03/Chenausky_et_al-2018-Autism_Research.pdf">Chenausky 2018</L>). Several of these are exactly what play-based therapy, parent coaching and motor-speech therapy work on.</p>
        </div>
      </section>

      <section id="failed">
        <div className="w">
          <div className="reveal">
            <p className="mono">07 · What didn’t hold up in trials</p>
            <h2>Tested properly. <em>Didn’t work.</em></h2>
            <p>Several treatments families still hear about were tested in controlled trials and failed, or carry serious risk.</p>
          </div>
          <table className="reveal">
            <thead><tr><th>Intervention</th><th>What happened</th><th>Source</th></tr></thead>
            <tbody>
              <tr><td>Oxytocin nasal spray</td><td data-l="What happened">290 children, 24 weeks: no difference from placebo</td><td data-l="Source"><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9701092/">Sikich 2021, NEJM</L></td></tr>
              <tr><td>Bumetanide</td><td data-l="What happened">Two phase 3 trials stopped for futility in 2021</td><td data-l="Source"><L href="https://www.thetransmitter.org/spectrum/french-pharma-firms-terminate-trials-of-bumetanide-for-autism/">The Transmitter</L>; <L href="https://clinicaltrials.servier.com/wp-content/uploads/CL3-95008-001-laysummary-2022.01.27.pdf">Servier</L></td></tr>
              <tr><td>Balovaptan</td><td data-l="What happened">Pediatric trial: no difference on Vineland communication/social composite; adult phase 3 also negative</td><td data-l="Source"><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9260643">PMC9260643</L>; <L href="https://www.nature.com/articles/s41386-023-01573-9.pdf">Neuropsychopharmacology 2023</L></td></tr>
              <tr><td>Suramin</td><td data-l="What happened">10-boy trial: expressive vocabulary didn’t change and other gains faded in weeks; 52-boy trial mixed; not available outside trials</td><td data-l="Source"><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5497533">PMC5497533</L>; <L href="https://www.europeanpharmaceuticalreview.com/?p=164740">EPR</L></td></tr>
              <tr><td>Leucovorin, largest RCT</td><td data-l="What happened">Retracted January 2026; FDA declined an autism indication March 2026</td><td data-l="Source"><L href="https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/">The Transmitter</L>; <L href="https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597">NBC News</L></td></tr>
              <tr><td>Minocycline (regressive autism)</td><td data-l="What happened">NIMH open trial: “no clinical improvements were observed”</td><td data-l="Source"><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3663771">PMC3663771</L></td></tr>
              <tr><td>Umbilical cord blood</td><td data-l="What happened">Duke and Sutter trials missed vocabulary endpoints</td><td data-l="Source"><L href="https://corporate.dukehealth.org/news/cord-blood-study-provides-insights-benefits-limitations-autism-treatment">Duke</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5866927/">PMC5866927</L></td></tr>
              <tr><td>Hyperbaric oxygen</td><td data-l="What happened">Replication at true dose: no difference from sham; Cochrane finds no benefit</td><td data-l="Source"><L href="https://pubmed.ncbi.nlm.nih.gov/22987458/">PubMed 22987458</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/27737490/">Cochrane</L></td></tr>
              <tr><td>Music therapy for communication</td><td data-l="What happened">TIME-A, 364 children aged 4–7: no meaningful change in social or communication skills</td><td data-l="Source"><L href="https://evidence.nihr.ac.uk/?p=38691">NIHR</L></td></tr>
              <tr><td>Non-speech oral-motor exercises</td><td data-l="What happened">Blowing, tongue exercises: Cochrane finds “no strong evidence”; ASHA advises treating them as experimental</td><td data-l="Source"><L href="https://www.cochrane.org/evidence/CD009383_non-speech-oral-motor-treatment-children-developmental-speech-sound-disorders">Cochrane</L>; <L href="https://pubs.asha.org/doi/full/10.1044/1058-0360(2009/09-0006)">ASHA 2009</L></td></tr>
              <tr><td>Antiseizure drugs for isolated EEG spikes</td><td data-l="What happened">Without ESES, no evidence they improve language</td><td data-l="Source"><L href="https://scilit.com/publications/819744f1c313251bc6bf5e3eef8a1c75">Tuchman &amp; Rapin 1997</L></td></tr>
              <tr><td>DMSA chelation</td><td data-l="What happened">NIMH canceled its trial: no clear benefit, more than minimal risk; a child died during IV chelation</td><td data-l="Source"><L href="https://thetransmitter.org/spectrum/chelation-study-cancelled">The Transmitter</L>; <L href="https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5508a3.htm">CDC MMWR</L></td></tr>
              <tr><td>Chlorine dioxide (“MMS”)</td><td data-l="What happened">Industrial bleach; FDA warnings, poison-center cases and deaths</td><td data-l="Source"><L href="https://www.nbcnews.com/news/us-news/drink-ing-bleach-will-not-cure-cancer-or-autism-fda-warns-n1041636">NBC News</L></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="spelling">
        <div className="w reveal">
          <p className="mono">08 · A note on spelling to communicate</p>
          <h2>Facilitated communication, <em>RPM and S2C.</em></h2>
          <div className="note">
            <p>Families often meet these as communication methods, and many families value them. Here is where the professional bodies stand. ASHA recommends against facilitated communication (FC) and the Rapid Prompting Method (RPM), says RPM messages “should not be treated as the person’s communication,” and names Spelling to Communicate (S2C) as a variant (<L href="https://www.asha.org/policy/PS2018-00351/">ASHA PS2018-00351</L>; <L href="https://www.asha.org/policy/PS2018-00352/">PS2018-00352</L>). More than two dozen organizations share that caution, including the AAP, AAIDD, the National Council on Severe Autism and, in 2024, the Centre for AAC (<L href="https://www.asha.org/SLP/Cautions-Against-Use-of-FC-and-RPM-Widely-Shared/">ASHA list</L>).</p>
            <p>A 2026 systematic review screened 5,856 records and found no study that adequately tested whether the child authored the messages (<L href="https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/">Schlosser et al.</L>). Supporters dispute the review’s criteria and point to eye-tracking work.</p>
            <p>The question is narrow: when a partner holds or moves the board, no one has yet shown under controlled conditions whose words come out. A device or board the child touches on their own, without a partner holding it, sits outside these cautions, and that kind of independent AAC is what increased spoken words in the Kasari trial.</p>
          </div>
        </div>
      </section>

      <section id="measure">
        <div className="w">
          <div className="reveal">
            <p className="mono">09 · How to measure progress</p>
            <h2>Count the way <em>the trials counted.</em></h2>
          </div>
          <ol className="steps reveal">
            <li><div><b>Record a baseline before anything new.</b><p>A 20-minute play video. Count spontaneous communicative acts (spoken words, word approximations, signs, device taps and gestures), different words or symbols, and comments versus requests. This mirrors the Kasari trial’s outcome (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">PMC4030683</L>).</p></div></li>
            <li><div><b>Repeat the play video monthly</b>, under the same conditions, and keep a running list of every spontaneous word, sign and symbol.</div></li>
            <li><div><b>Ask for standardized testing every 6 to 12 months.</b><p>The Vineland (adaptive behavior) has a published minimal meaningful change of about 2 to 3.75 points on its composite (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5997920">Chatham 2018</L>). The NIDCD benchmarks describe language phases from preverbal to sentences (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2819321/">Tager-Flusberg 2009</L>).</p></div></li>
            <li><div><b>The 12-week checkpoint.</b><p>If an approach has been delivered consistently, with modeling actually happening at home, and spontaneous acts or new words and symbols haven’t grown after about 12 weeks, change something with your team: intensity, method, device, vocabulary or provider. This follows the Kasari trial’s 12-week slow-responder checkpoint. It is an inference, not a guideline number.</p></div></li>
            <li><div><b>Change one thing at a time</b> when a medical treatment is added, and keep counting, so you can tell what helped.</div></li>
            <li><div><b>More hours aren’t automatically better.</b><p>A 144-study analysis found no support for bigger effects from more intervention hours (<L href="https://news.unchealthcare.org/2024/06/new-study-suggests-higher-amounts-of-intervention-may-not-be-more-helpful-for-children-on-the-autism-spectrum/">UNC 2024</L>), and an ESDM trial found no difference between 15 and 25 hours a week (<L href="https://pubmed.ncbi.nlm.nih.gov/32853704/">Rogers 2021</L>). Ask any provider how they measure progress and what they change if it stalls.</p></div></li>
          </ol>
        </div>
      </section>

      <section id="red-flags">
        <div className="w reveal">
          <p className="mono" style={{ color: 'var(--signal)' }}>10 · Red flags</p>
          <h2>Call the doctor <em>this week</em>, not at the next routine visit.</h2>
          <p>These are reasons to ask the pediatrician promptly about a neurology referral.</p>
          <ul className="flags">
            <li>Loss of words or skills after age 2 to 3, or a second regression.</li>
            <li>Loss of motor skills: walking, hand use, new clumsiness.</li>
            <li>Language lost while social interest is fairly preserved, or a child who stops responding to sound as if deaf after a normal hearing test (the Landau-Kleffner pattern) (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC320814">PMC320814</L>).</li>
            <li>Staring spells, seizures, twitching or unusual events in sleep.</li>
            <li>Regression or plateaus that repeatedly follow infections, with new OCD, restricted eating, urinary symptoms or sleep disruption.</li>
            <li className="urgent"><b>Same-day care:</b> lethargy, confusion, vomiting with decline, unsteady walking, catatonia, or new psychiatric symptoms. These can be signs of encephalitis. In an emergency, call 911.</li>
          </ul>
        </div>
      </section>

      <section id="evidence">
        <div className="w">
          <div className="reveal">
            <p className="mono">11 · The evidence, graded</p>
            <h2>What helps communication, <em>and how sure we are.</em></h2>
            <p><b>How to read the grades.</b> <Grade k="rct">RCT</Grade> a randomized controlled trial. <Grade k="small">Small trial</Grade> controlled but tiny, non-randomized or stopped early. <Grade k="cs">Case series</Grade> uncontrolled group reports or single-case designs. <Grade k="eo">Expert opinion</Grade> guidelines or consensus without trial data for the specific claim. A 2023 review warned that many autism RCTs rely on unblinded parent or therapist ratings, which inflate effects (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209">Sandbank 2023, BMJ</L>).</p>
          </div>
          <table className="reveal">
            <thead><tr><th>Intervention</th><th>Best evidence</th><th>Result</th><th>Grade</th></tr></thead>
            <tbody>
              <tr><td>Speech-generating device from day one + JASPER/EMT</td><td data-l="Best evidence">61 minimally verbal children aged 5–8 (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L>)</td><td data-l="Result">More spontaneous spoken utterances (61.9 vs 40.3), words and comments at 24 weeks</td><td data-l="Grade"><Grade k="rct">RCT (underpowered)</Grade></td></tr>
              <tr><td>NDBI with aided AAC built in</td><td data-l="Best evidence">Meta-analysis, mostly single-case studies (<L href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/">Pope 2024–25</L>)</td><td data-l="Result">Larger language effects than NDBI alone</td><td data-l="Grade"><Grade k="cs">Case series (pooled)</Grade></td></tr>
              <tr><td>Aided language modeling by partners</td><td data-l="Best evidence">Meta-analysis (<L href="https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132">O’Neill &amp; Light 2018</L>); 48-study review (<L href="https://pubmed.ncbi.nlm.nih.gov/30198767/">Biggs 2018</L>)</td><td data-l="Result">Better symbol understanding and use</td><td data-l="Grade"><Grade k="cs">Case series (pooled)</Grade></td></tr>
              <tr><td>AAC in general (effect on speech)</td><td data-l="Best evidence">Reviews of 27 and 125 participants (<L href="https://pubmed.ncbi.nlm.nih.gov/16671842/">Millar 2006</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/18663107/">Schlosser &amp; Wendt 2008</L>)</td><td data-l="Result">No one lost speech; most gained a little</td><td data-l="Grade"><Grade k="cs">Case series + small trials</Grade></td></tr>
              <tr><td>PECS</td><td data-l="Best evidence">Three small RCTs (<L href="https://pubmed.ncbi.nlm.nih.gov/16908870/">Yoder &amp; Stone 2006</L>; <L href="https://link.springer.com/doi/10.1007/s10803-013-1972-y">Schreibman 2014</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/21787048/">Howlin 2007</L>)</td><td data-l="Result">More non-imitated words in one; equal to PRT in another</td><td data-l="Grade"><Grade k="rct">RCT (small)</Grade></td></tr>
              <tr><td>AMMT (sung words + drum tapping)</td><td data-l="Best evidence">14-child RCT, ages 5–10 (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969">Chenausky 2022</L>)</td><td data-l="Result">Better syllable accuracy on trained words</td><td data-l="Grade"><Grade k="small">Small trial</Grade></td></tr>
              <tr><td>Apraxia methods (ReST, DTTC, PROMPT)</td><td data-l="Best evidence">Trials in apraxia, not autism (<L href="https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165">ASHA 2020</L>)</td><td data-l="Result">Not measured in autism</td><td data-l="Grade"><Grade k="eo">Expert opinion (by extension)</Grade></td></tr>
              <tr><td>ESDM (toddlers)</td><td data-l="Best evidence">118-toddler RCT (<L href="https://escholarship.org/content/qt2mz330nq/qt2mz330nq.pdf">Rogers 2019</L>)</td><td data-l="Result">“Partial replication” of language gains</td><td data-l="Grade"><Grade k="rct">RCT (toddlers only)</Grade></td></tr>
              <tr><td>Parent coaching (PACT, Hanen)</td><td data-l="Best evidence">RCTs (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131">Pickles 2016</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130">PMC4783130</L>)</td><td data-l="Result">Better interaction; no language difference</td><td data-l="Grade"><Grade k="null">RCT (null on language)</Grade></td></tr>
              <tr><td>Steroids for ESES, if a sleep EEG finds it</td><td data-l="Best evidence">45-child RCT stopped early (<L href="https://discovery.ucl.ac.uk/id/eprint/10189297/2/Cross_Corticosteroids%20versus%20clobazam%20for%20treatment%20of%20children%20with%20epileptic%20encephalopathy%20with%20spike-wave%20activation%20in%20sleep_AAM.pdf">RESCUE ESES</L>)</td><td data-l="Result">Better IQ outcome than clobazam; language often relapses when steroids stop (<L href="https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/">GOSH</L>)</td><td data-l="Grade"><Grade k="small">Small trial (conditional)</Grade></td></tr>
              <tr><td>Immunotherapy for confirmed autoimmune encephalitis</td><td data-l="Best evidence">Pediatric cohorts (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225">PMC2826225</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400">PMC4516400</L>)</td><td data-l="Result">Severe speech deficits in 53%; 74% recovered fully or substantially</td><td data-l="Grade"><Grade k="cs">Case series / cohort</Grade></td></tr>
              <tr><td>IVIG for autism with suspected autoimmune encephalopathy</td><td data-l="Best evidence">Open-label series (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">Connery 2018</L>)</td><td data-l="Result">Behavior scales improved; no speech outcome; 62% had side effects</td><td data-l="Grade"><Grade k="cs">Case series</Grade></td></tr>
              <tr><td>PANS treatments (NSAIDs, steroids, IVIG, antibiotics)</td><td data-l="Best evidence">Consortium guidance (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386">Frankovich 2017</L>)</td><td data-l="Result">No speech outcome reported</td><td data-l="Grade"><Grade k="eo">Expert opinion</Grade></td></tr>
              <tr><td>Leucovorin, if FRAA positive</td><td data-l="Best evidence">48-child RCT (<L href="https://www.nature.com/articles/mp2016168">Frye 2018</L>)</td><td data-l="Result">Verbal communication d = 0.91 in antibody-positive children; integrity concerns, main replication retracted</td><td data-l="Grade"><Grade k="small">One RCT, contested</Grade></td></tr>
              <tr><td>Music therapy</td><td data-l="Best evidence">Cochrane, 26 studies; 364-child RCT (<L href="https://www.cochrane.org/evidence/CD004381_music-therapy-autistic-people">Cochrane 2022</L>; <L href="https://evidence.nihr.ac.uk/?p=38691">TIME-A</L>)</td><td data-l="Result">Possible global benefit; largest trial null on communication</td><td data-l="Grade"><Grade k="null">RCT (null)</Grade></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="gaps">
        <div className="w reveal">
          <p className="mono">12 · The honest gaps</p>
          <h2>What nobody <em>has measured yet.</em></h2>
          <ul className="gaps">
            <li><b>No trial tests regressed children separately.</b> The prognosis figures, AAC trials and motor-speech trials all mix children who never spoke with children who lost words.</li>
            <li><b>No PANS or immune-treatment study measures speech.</b> Outside confirmed autoimmune encephalitis, every immune result is about behavior scales or global disability.</li>
            <li><b>No study compares IVIG doses or intervals</b> on language.</li>
            <li><b>No head-to-head trial</b> compares starting AAC at age 2 with starting at age 4. The case for starting early rests on consensus plus the evidence that AAC doesn’t harm speech.</li>
            <li><b>Motor-speech evidence in autism is one 14-child RCT</b> on trained words, and AMMT is hard to find clinically.</li>
            <li><b>No guideline sets how many speech-therapy sessions per week</b> a minimally verbal child needs.</li>
            <li><b>Leucovorin’s language result rests on one contested trial</b>, and the FRAA test isn’t standardized.</li>
            <li><b>Many positive autism trials used unblinded ratings</b>, and when only the most rigorous evidence counts, few popular interventions hold up (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209">Sandbank 2023</L>).</li>
            <li><b>No US guideline gives a target</b> for how soon an EEG should follow a regression.</li>
            <li><b>No large cohort has published</b> how many children still minimally verbal at age 5, rather than 4, gain speech later.</li>
          </ul>
        </div>
      </section>

      <section className="cta" id="track">
        <div className="w">
          <p className="mono">Free · one minute a night</p>
          <h2>No immune study counts words. <em>Families can.</em></h2>
          <p>A nightly count of new words, sounds, signs and device taps, logged against every treatment change, is the same kind of outcome the strongest trial used. It shows you and your child’s team what changed, and when.</p>
          <a className="btn" href={SIGNUP}>Track your child’s words and signs nightly with Plan B — free →</a>
        </div>
      </section>

      <section id="sources">
        <div className="w">
          <p className="mono">Sources</p>
          <h2 style={{ fontSize: 'var(--t-h3)' }}>Every study cited on this page</h2>
          <ol className="src">{SOURCES.map(([label, href]) => <li key={href}><L href={href}>{label}</L></li>)}</ol>
          <p className="nma" style={{ marginTop: 36 }}><b>Not medical advice.</b> A map to build with your child’s doctor and speech therapist. Plan B is a nonprofit, not a medical provider, and does not diagnose or treat. Found a study we should add? <a href="/contact">Tell us</a>.</p>
        </div>
      </section>
    </main>
  )
}
