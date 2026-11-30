import type { Metadata } from 'next'
import { languageAlternates } from '@/lib/locales'
import WhyTracking from '../_components/WhyTracking'
import TrackReward from '../_components/TrackReward'
import StartSteps from './StartSteps'
import { PA_CSS } from './_css'

// Plan B for Autism (Rachel, 2026-11-19). Served at planbforautism.com/.org via middleware rewrite.
// Homepage theme, white background (Rachel, 2026-11-26: "All websites should be the same color as Plan B for PANS.").
// Same offer as every Plan B site (free Synthesis, Minta the troubleshooter, tracker, Case Review, app),
// packaged for autism families. Language: autism and the body; never "cure", never the puzzle piece.
const DESC = 'When a child loses skills they once had, something happened to them, and what happened can be found. Many autistic kids also have PANS or PANDAS. Plan B is a nonprofit on a mission to understand regressive autism and beat it. Join free.'
export const metadata: Metadata = {
  title: { absolute: 'Plan B for Autism · When a child loses skills, something happened' },
  description: DESC,
  // Autism-only page: canonical on its own domain (planbforpans.com/for-autism serves the same page).
  alternates: { canonical: 'https://planbforautism.com/', languages: languageAlternates('/for-autism') },
  openGraph: { title: 'Plan B for Autism', description: DESC, url: 'https://planbforautism.com/', siteName: 'Plan B for Autism', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Plan B for Autism', description: DESC },
}

const APP = 'https://app.planbforpans.com'
const FROM = 'autism'
const PANS_GUIDE = 'https://planbforpans.com/pans-and-autism.html'
const BEHAVIORS = 'https://planbforpans.com/learning/behaviors-are-a-clue'

const css = PA_CSS + `
.pa .teaser{ display:flex; justify-content:space-between; gap:20px; align-items:center; border:1px solid var(--ink); border-radius:0; padding:26px; background:#fff; text-decoration:none; margin-top:18px }
.pa .clue{ font-family: var(--f-bodoni), Georgia, serif; font-size:var(--t-h3); line-height:1.3; margin:0 0 6px }

.pa .nsx{ display:grid; grid-template-columns:120px 1fr; gap:18px; align-items:center; text-decoration:none; border-top:2px solid var(--teal); border-bottom:1px solid var(--rule); padding:16px 0 }
.pa .nsx svg{ width:100%; height:auto } .pa .nsx path{ fill:none; stroke:var(--teal); stroke-width:1.6 }
.pa .nsx-t{ display:block; font-size:var(--t-h3); color:var(--ink); text-decoration:underline; text-decoration-color:var(--teal); text-underline-offset:5px }
.pa .nsx-s{ display:block; font-size:var(--t-small); color:var(--ink-soft); margin-top:4px }
@media (min-width:760px){ .pa .nsx{ grid-template-columns:220px 1fr } }
.pa .agescale{ margin:30px 0 0; max-width:900px }
.pa .as-bar{ height:14px; background:linear-gradient(90deg, var(--teal-light), var(--teal)); position:relative }
.pa .as-ends{ display:flex; justify-content:space-between; font-family:var(--f-plex), monospace; font-size:12px; color:var(--ink-soft); margin-top:6px }
.pa .as-pins{ display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:20px }
.pa .as-pin{ border-inline-start:2px solid var(--teal); padding-inline-start:14px; position:relative }
.pa .as-pin.young{ border-color:var(--teal-light) }
.pa .as-pin h3{ font-size:var(--t-h3); margin:0 0 6px; line-height:1.2 } .pa .as-pin p{ margin:0; font-size:15px; color:var(--ink-soft) }
.pa .lists{ display:grid; grid-template-columns:1fr 1fr; gap:30px; margin-top:40px; max-width:900px }
.pa .lists h3{ font-size:var(--t-h3); margin:0 0 10px; padding-top:12px; border-top:1px solid var(--ink) }
.pa .lists ul{ margin:0; padding-inline-start:18px } .pa .lists li{ margin-bottom:6px }
.pa .drw{ margin-top:26px; max-width:900px; border-top:1px solid var(--ink); border-bottom:1px solid var(--rule) }
.pa .drw summary{ cursor:pointer; min-height:50px; display:flex; align-items:center; font-weight:600 }
.pa .drw ul{ padding-inline-start:18px; margin:0 0 16px } .pa .drw li{ margin-bottom:8px }
@media (max-width:760px){ .pa .as-pins,.pa .lists{ grid-template-columns:1fr } }
.pa .clues{ margin:20px 0 0; max-width:900px }
.pa .clues div{ display:grid; grid-template-columns:1fr; gap:2px; padding:14px 0; border-bottom:1px solid var(--rule) }
.pa .clues dt{ font-size:var(--t-h3); line-height:1.25 } .pa .clues dd{ margin:0; color:var(--teal); font-weight:600 }
@media (min-width:760px){ .pa .clues div{ grid-template-columns:1.6fr 1fr; align-items:baseline } .pa .clues dd::before{ content:''; display:inline-block; width:40px; height:1px; background:var(--teal); vertical-align:middle; margin-inline-end:12px } }
.pa .file{ display:grid; grid-template-columns:1fr; margin-top:24px; max-width:900px }
.pa .tab{ display:grid; grid-template-columns:1fr; gap:2px; text-decoration:none; color:var(--ink); background:#fff; border:1px solid var(--ink); border-bottom:0; padding:16px 18px; position:relative }
.pa .tab:last-child{ border-bottom:1px solid var(--ink) }
.pa .tab:nth-child(1){ margin-inline-start:0 } .pa .tab:nth-child(2){ margin-inline-start:14px } .pa .tab:nth-child(3){ margin-inline-start:28px } .pa .tab:nth-child(4){ margin-inline-start:42px }
.pa .tab .serif{ font-size:var(--t-h3) } .pa .tab span:last-child{ font-size:var(--t-small); color:var(--ink-soft) }
.pa .tab:hover{ background:var(--cream-light) } .pa .tab:focus-visible{ outline:2px solid var(--teal); outline-offset:2px }
@media (min-width:760px){ .pa .tab{ grid-template-columns:280px 1fr; align-items:baseline } }
`

const IDEAS = [
  'My autistic son suddenly started having rages after a cold. Why?',
  'My daughter is constipated all the time and her behavior gets worse. Could they be connected?',
  'He lost words he used to have after being sick. What should I ask the doctor?',
  'Why is my child up at 2am every night?',
]

export default function PlanBForAutism() {
  return (
    <div className="pa">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="hero">
        <div className="stars" aria-hidden />
        <div className="wrap grid">
          <div>
            <p className="mono r d1" style={{ color: 'var(--lilac)', margin: '0 0 16px' }}>Autism and the body · free · a nonprofit</p>
            <h1 className="serif r d2">When a child loses skills they once had, something happened to them. <em>And what happened can be found.</em></h1>
            <p className="lede r d3">I believe autism that began with a regression is not the end of the story. Many autistic kids also have <a href={PANS_GUIDE} style={{ color: 'var(--teal)', textUnderlineOffset: 4 }}>PANS or PANDAS</a>, an immune reaction to infection that can look like autism, or make it worse. It’s worth ruling in or out. Plan B’s mission is to understand it — and to beat it. Join me.</p>
            <p className="sig r d3" style={{ margin: '-12px 0 24px' }}>— Rachel</p>
            <div className="btns r d3">
              <a className="btn p" href={`${APP}/signup?from=${FROM}`}>Join me</a>
              <a className="btn g" href={`${APP}/ask?from=${FROM}`}>Ask Minta now</a>
            </div>
            <p className="r d3" style={{ margin: '18px 0 0' }}><a href="/for-autism/non-speakers" style={{ color: 'var(--teal)', fontWeight: 600, textUnderlineOffset: 4 }}>Interventions for non-speakers →</a></p>
          </div>
          <div className="girl"><img src="/kid-cover.png" alt="" /></div>
        </div>
      </header>

      <StartSteps />

      <section style={{ padding: '28px 0' }}>
        <div className="wrap">
          <a className="nsx" href="/for-autism/non-speakers">
            <svg viewBox="0 0 220 60" aria-hidden="true"><path d="M0 30 H40 L48 26 L56 34 L64 30 H86 L92 18 L100 44 L108 14 L116 46 L124 22 L132 38 L140 30 H220" /></svg>
            <span><span className="serif nsx-t">Interventions for non-speakers</span><span className="nsx-s">Plan B’s research hub: new studies in plain words, graded by evidence.</span></span>
          </a>
        </div>
      </section>

      <TrackReward from="autism-track7" />

      <section className="manifesto">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--lilac)', margin: 0 }}>What we believe</p>
          <blockquote style={{ margin: 0 }}>
            <p className="belief">Autism is not a chronic condition. It’s a name to describe things we don’t understand. <em>We think that PANS/PANDAS start when the immune system is older and autism hits when it’s younger.</em> Plan B suspects both are fixable and we are dedicated to figuring out a way out for all children.</p>
            <p className="sig">— Rachel</p>
            <p style={{ margin: '4px 0 0', fontSize: 'var(--t-small)', color: 'var(--lilac)' }}>Founder of Plan B, and a mother who has walked this road</p>
          </blockquote>
          <div className="research">
            <p className="mono" style={{ color: 'var(--peach)', fontSize: 'var(--t-label)', paddingTop: 6 }}>Our research</p>
            <p>Most autism research takes a snapshot. We follow children night by night: infections, the immune system, food, sleep and treatments. Every family that tracks helps us find what makes symptoms rise and fall, and the way out.</p>
          </div>
          <div className="btns" style={{ marginTop: 28 }}>
            <a className="btn p" href={`${APP}/signup?from=${FROM}&next=/tracker`}>Start tracking, free</a>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="minta">
            <p className="mono" style={{ color: 'var(--dusk2)', margin: 0 }}>Minta · your 2am troubleshooter</p>
            <h2 className="serif" style={{ marginTop: 8 }}>Something changed tonight. <em>Ask Minta why.</em></h2>
            <p style={{ maxWidth: 700, margin: 0 }}>Minta is Plan B’s AI, built for families like yours. Tell her what happened, a meltdown, a bad night, a new behavior, and she helps you think through what might be driving it and what to try or ask next. She gets sharper once she’s read your child’s records.</p>
            <form className="ask" action={`${APP}/ask`} method="get">
              <input type="hidden" name="from" value={FROM} />
              <input name="q" placeholder="What’s going on with your child?" aria-label="Your question for Minta" />
              <button type="submit">Ask</button>
            </form>
            <div className="chips">{IDEAS.map((q) => <a key={q} href={`${APP}/ask?from=${FROM}&q=${encodeURIComponent(q)}`}>{q}</a>)}</div>
            <p style={{ fontSize: 'var(--t-small)', color: '#6B6F80', margin: '12px 0 0' }}>Minta is an AI and can be wrong. Plan B is not a doctor and this isn’t medical advice. In an emergency, call 911 or 988.</p>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)' }}>Signs worth a closer look</p>
          <h2 className="serif">When it’s <em>more than</em> autism.</h2>
          <p style={{ maxWidth: 760 }}>Many autistic children also carry something treatable in the body that makes everything harder. These are the patterns parents tell us about most:</p>
          <ul className="signs">
            <li><b>A sudden change</b>, or one that crept in: rage, fear, rituals or tics that appeared fast, or that flare with each illness</li>
            <li><b>Lost words or skills</b> after being sick. See <a href="/for-autism/non-speakers" style={{ color: 'var(--teal)' }}>Interventions for non-speakers</a></li>
            <li><b>Constipation</b> that never really goes away</li>
            <li><b>Sleep</b> that falls apart, or 2am wakings</li>
            <li><b>Food</b> narrowing to a few safe things, or new fears about eating</li>
            <li><b>Flares</b> that come with colds, strep, a moldy building, or a season</li>
            <li><b>A child who is better away from home</b>, on a trip or at grandma’s</li>
            <li><b>Eczema, allergies or infections</b> that never quite clear</li>
          </ul>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)' }}>Autism and the immune system</p>
          <h2 className="serif">One story, <em>at different ages.</em></h2>
          <p style={{ maxWidth: 640 }}>An infection or immune hit can change how a child’s brain works. What it looks like may depend on how old the immune system is when it lands.</p>
          <figure className="agescale">
            <div className="as-bar" aria-hidden="true" />
            <div className="as-ends" aria-hidden="true"><span>Younger immune system</span><span>Older</span></div>
            <div className="as-pins">
              <div className="as-pin young"><h3 className="serif">It can look like autism</h3><p>The hit lands while the immune system and brain are still being built. Slower, earlier, harder to date.</p></div>
              <div className="as-pin old"><h3 className="serif">It can look like PANS</h3><p>OCD, rage, fear, food refusal. Parents can often name the week. For some it creeps in and flares with each illness.</p></div>
            </div>
          </figure>
          <div className="lists">
            <div><h3 className="serif">What families track, one minute a night</h3><ul><li>Meltdowns, sleep, words and eye contact</li><li>Bowel movements and food</li><li>Colds, coughs, fevers, anyone sick at home</li><li>Every treatment, and the day it started</li></ul></div>
            <div><h3 className="serif">The clues we look at</h3><ul><li><b>Infections</b>: strep, Mycoplasma, viruses, tick-borne</li><li><b>Immune labs</b>: can the body make antibodies and clear a bug?</li><li><b>Mold</b> at home or school</li><li><b>The gut</b>: constipation, yeast</li><li><b>Blood sugar</b> swings behind meltdowns</li></ul></div>
          </div>
          <details className="drw">
            <summary>The tests that sort kids</summary>
            <ul><li><b>The swab set</b>: strep PCR throat swab and a Mycoplasma PCR, for your child and everyone at home</li><li><b>Pneumococcal titers + immunoglobulins</b> (IgG, IgA, IgM, IgG subclasses): does the immune system answer?</li><li><b>Glucose during a meltdown</b>: a home meter, checked in the moment</li><li><b>FRAT</b>, the folate receptor antibody test, when speech stalled or slipped</li></ul>
          </details>
          <p className="frame">Clues to test, not a diagnosis. We update when the data says otherwise. We’re not doctors: everything here is made to take to yours.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)' }}>Behaviors are a clue</p>
          <h2 className="serif">What the behavior <em>is pointing at.</em></h2>
          <dl className="clues">
            <div><dt className="serif">Sudden OCD after a sore throat</dt><dd>think strep</dd></div>
            <div><dt className="serif">Rage with nightmares or urinary urgency</dt><dd>think Bartonella</dd></div>
            <div><dt className="serif">Meltdowns after hunger, exercise or sweets</dt><dd>think blood-sugar swings</dd></div>
          </dl>
          <a className="teaser" href={BEHAVIORS}>
            <span><span className="mono" style={{ color: 'var(--dusk2)' }}>Read the guide</span><br /><span className="serif" style={{ fontSize: 'var(--t-h3)' }}>Behaviors are a clue: rage, food refusal, tics, sleep and more</span></span>
            <span aria-hidden style={{ fontSize: 'var(--t-h3)' }}>→</span>
          </a>
        </div>
      </section>

      <WhyTracking fig="Fig. 03" from={FROM} />

      <section className="band">
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--lilac)' }}>Everything is free</p>
          <h2 className="serif">One family file. <em>Every tool.</em></h2>
          <div className="file">
            <a className="tab" href={`${APP}/signup?from=${FROM}`}><span className="serif">Your child’s Synthesis</span><span>Every lab and record read together, with questions and tests for your doctor.</span></a>
            <a className="tab" href={`${APP}/ask?from=${FROM}`}><span className="serif">Minta, any hour</span><span>Your troubleshooter for the hard nights.</span></a>
            <a className="tab" href={`${APP}/signup?from=${FROM}&next=/tracker`}><span className="serif">A one-minute tracker</span><span>What helps and what sets off a flare, on a chart for the doctor.</span></a>
            <a className="tab" href="https://planbforpans.com/get-app"><span className="serif">The app</span><span>App Store and Google Play.</span></a>
          </div>
          <p style={{ marginTop: 22, color: 'var(--ink-soft)' }}>Want a second set of eyes? <a href="https://planbforpans.com/case-review" style={{ color: 'var(--peach)' }}>A Case Review with Rachel</a> goes through your child’s whole story with you.</p>
          <p style={{ marginTop: 10, color: 'var(--ink-soft)' }}>What happens next: biology first, then whatever your child needs. <a href="https://planbforpans.com/#care-path" style={{ color: 'var(--peach)' }}>See the two-phase care path →</a></p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="quote">“For the first time, every detail of my son’s history was considered together, rather than just the one sliver relevant to whichever specialist we happened to be seeing.”</p>
          <p style={{ color: '#5A5E70' }}>E., Florida · after her Case Review</p>
          <div className="btns" style={{ marginTop: 22 }}>
            <a className="btn d" href={`${APP}/signup?from=${FROM}`}>Start free</a>
            <a className="btn d" style={{ background: 'var(--dusk2)' }} href={`${APP}/join?src=${FROM}`}>Just keep me posted</a>
          </div>
        </div>
      </section>

    </div>
  )
}
