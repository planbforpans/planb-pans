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

const css = PA_CSS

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
          <a className="teaser" href="/for-autism/non-speakers" style={{ marginTop: 0, borderColor: 'var(--teal)' }}>
            <span><span className="mono" style={{ color: 'var(--dusk2)' }}>New · Plan B is the research hub for non-speaking children</span><br /><span className="serif" style={{ fontSize: 'var(--t-h3)' }}>Interventions for non-speakers →</span><br /><span style={{ fontSize: 'var(--t-small)', color: 'var(--ink-soft)' }}>AAC, the medical checks in order, the immune branch and leucovorin, graded by evidence. Updated as new studies come out.</span></span>
            <span aria-hidden style={{ fontSize: 'var(--t-h3)' }}>→</span>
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
          <p style={{ maxWidth: 780 }}>Here is what we think, and what we are testing with every family who tracks. An infection or an immune hit can change how a child’s brain works. What it looks like may depend on how old the immune system is when it lands.</p>
          <div className="ages">
            <div className="age"><span className="mono" style={{ color: 'var(--dusk2)' }}>An older immune system</span><h3>It can look like PANS</h3><p>A child who was doing fine, then overnight: OCD, rage, fear, food refusal. Parents can often name the week it started. Not always: for some it creeps in and flares with each illness.</p></div>
            <div className="age young"><span className="mono" style={{ color: 'var(--dusk2)' }}>A younger immune system</span><h3>It can look like autism</h3><p>The hit lands while the immune system and the brain are still being built. The change is slower, earlier and harder to date, so it gets a different name.</p></div>
          </div>
          <div className="cols">
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>What families track</span><h3>One minute a night</h3><ul><li>Meltdowns, sleep, words and eye contact</li><li>Bowel movements and food</li><li>Colds, coughs, fevers, anyone sick at home</li><li>Every treatment, and the day it started</li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>The clues</span><h3>What we look at</h3><ul><li><b>Infections</b>: strep, Mycoplasma, viruses, tick-borne</li><li><b>Immune labs</b>: can the body make antibodies and clear a bug?</li><li><b>Mold</b> at home or school</li><li><b>The gut</b>: constipation, yeast</li><li><b>Blood sugar</b> swings behind meltdowns</li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>The tests that sort kids</span><h3>What to ask for</h3><ul><li><b>The swab set</b>: strep PCR throat swab and a Mycoplasma PCR, for your child and everyone at home</li><li><b>Pneumococcal titers + immunoglobulins</b> (IgG, IgA, IgM, IgG subclasses): does the immune system answer?</li><li><b>Glucose during a meltdown</b>: a home meter, checked in the moment</li><li><b>FRAT</b>, the folate receptor antibody test, when speech stalled or slipped</li></ul></div>
          </div>
          <p className="frame">Clues to test, not a diagnosis. We update when the data says otherwise. We’re not doctors: everything here is made to take to yours.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="mono" style={{ color: 'var(--dusk2)' }}>Behaviors are a clue</p>
          <h2 className="serif">What the behavior <em>is pointing at.</em></h2>
          <p className="clue">Sudden OCD after a sore throat: think strep.</p>
          <p className="clue">Rage with nightmares or urinary urgency: think Bartonella.</p>
          <p className="clue">Meltdowns after hunger, exercise or sweets: think blood-sugar swings.</p>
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
          <div className="cards">
            <a className="card" href={`${APP}/signup?from=${FROM}`} style={{ color: 'var(--ink)' }}><span className="mono k">01 · Free</span><h3>Your child’s Synthesis</h3><p>Every lab and record, read together, so the clues line up. Questions and tests to bring to your doctor.</p></a>
            <a className="card" href={`${APP}/ask?from=${FROM}`} style={{ color: 'var(--ink)' }}><span className="mono k">02 · Free</span><h3>Minta, any hour</h3><p>Your troubleshooter for the hard nights, built for these kids.</p></a>
            <a className="card" href={`${APP}/signup?from=${FROM}&next=/tracker`} style={{ color: 'var(--ink)' }}><span className="mono k">03 · Free</span><h3>A one-minute tracker</h3><p>See what helps and what sets off a flare, on a chart you can show the doctor.</p></a>
            <a className="card" href="https://planbforpans.com/get-app" style={{ color: 'var(--ink)' }}><span className="mono k">04 · Free</span><h3>Get the app</h3><p>Plan B on your phone, in the App Store and Google Play.</p></a>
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
