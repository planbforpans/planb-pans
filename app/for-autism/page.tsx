import type { Metadata } from 'next'
import { languageAlternates } from '@/lib/locales'
import HomeSteps, { HOME_CSS, MeetMinta } from '../_components/HomeSteps'
import StepRail, { StepStyles } from '../_components/StepRail'
import RevealOnView from '../_components/RevealOnView'
import TogetherWeGetOut from '../_components/TogetherWeGetOut'
import FoundingTotals from '../_components/FoundingTotals'
import { VOICES } from '../_components/voices'
import { TRACKER_START } from '@/lib/plan-b-order'

// Plan B for Autism, served at planbforautism.com/.org via middleware rewrite.
// Rachel, 2026-12-06: "Plan B for PANS is a way better website. Copy it more." and "Needs to look more like
// planbforpans and be more coherent. We think it's immune and infection driven and we want to fix it."
// So: the homepage's cover, the same four steps (HomeSteps), one autism section, Rachel's belief, parents' words.
// Language: autism and the body; "we think", never "cure", never the puzzle piece.
const DESC = 'When a child loses skills they once had, something happened. We think it’s often the immune system, stuck fighting an infection. Plan B is a nonprofit working to find it and fix it. Join free.'
export const metadata: Metadata = {
  title: { absolute: 'Plan B for Autism · When a child loses skills, something happened' },
  description: DESC,
  alternates: { canonical: 'https://planbforautism.com/', languages: languageAlternates('/for-autism') },
  openGraph: { title: 'Plan B for Autism', description: DESC, url: 'https://planbforautism.com/', siteName: 'Plan B for Autism', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Plan B for Autism', description: DESC },
}

const FROM = 'autism'

export default function PlanBForAutism() {
  return (
    <main style={{ background: 'var(--cream)' }}>
      <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />
      <StepStyles />
      <StepRail />
      <RevealOnView selector=".reveal, .reveal-stagger" />

      <section className="cover">
        <div className="cover-top">
          <span>The Autism Issue</span>
          <span className="cover-top-mid">A non-profit research lab</span>
          <span>No. 01 &middot; Free for families</span>
        </div>
        <div className="cover-stage">
          <div className="cover-field" aria-hidden="true" />
          <p className="cover-mast" aria-hidden="true">Plan B<span className="mast-for">for Autism</span></p>
          <div className="cover-kid fade delay-2">
            <img src="/kid-cover.png" alt="Silhouette of a child — Plan B for Autism" width={900} height={1200} fetchPriority="high" />
            <span className="scan" aria-hidden="true" />
            {[
              { top: '24%', left: '52%', t: 'Lost words', d: '1.6s' },
              { top: '36%', left: '40%', t: 'Sleep', d: '2.1s' },
              { top: '48%', left: '58%', t: 'Gut', d: '2.6s' },
            ].map((c) => (
              <span key={c.t} className="datapoint" style={{ top: c.top, left: c.left, animationDelay: c.d }}><i />{c.t}</span>
            ))}
          </div>
          <svg className="trace" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 L300 50 L330 50 L345 18 L360 72 L372 40 L385 50 L620 50 L640 50 L652 30 L664 64 L676 50 L1200 50" />
          </svg>
        </div>

        <div className="cover-promise">
          <p className="eyebrow rise delay-3" style={{ marginBottom: 18 }}>A non-profit for autism, PANS &amp; PANDAS families</p>
          <h1 className="rise delay-3 cover-thesis">When a child loses skills they once had, something happened. Together, we find out what.</h1>
          <p className="cover-dek cover-thesis-line rise delay-4">We think it&rsquo;s often the immune system, stuck fighting an infection the body never cleared. We&rsquo;re working to fix that.</p>
          <div className="rise delay-5">
            <a href={`${TRACKER_START}&from=${FROM}-hero`} rel="noopener" className="cta-teal">Start free</a>
          </div>
          <p className="rise delay-5" style={{ margin: '18px 0 0' }}><a href="/for-autism/non-speakers" className="link-sweep">Interventions for non-speakers &rarr;</a></p>
        </div>
      </section>

      <MeetMinta from={FROM} />
      <HomeSteps from={FROM} />

      <section className="hs alt reveal">
        <div className="hs-in">
          <p className="hs-intro">Signs worth a closer look</p>
          <div className="hs-grid" style={{ alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'var(--t-h2)', lineHeight: 1.05, margin: 0 }}>When it&rsquo;s <em style={{ color: 'var(--teal)' }}>more than</em> autism.</h2>
              <p className="hs-line">These are the patterns that point to an infection or an immune system that&rsquo;s stuck. Each one can be tested.</p>
            </div>
            <div className="hs-copy">
              <ul>
                <li><b>Lost words or skills</b> after being sick</li>
                <li><b>A change that came fast</b>, or crept in and flares with each cold: rage, fear, rituals, tics</li>
                <li><b>Constipation</b> that never really goes away</li>
                <li><b>Sleep</b> that falls apart, or 2am wakings</li>
                <li><b>Food</b> narrowing to a few safe things</li>
                <li><b>Better away from home</b>, on a trip or at grandma&rsquo;s</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="hs reveal">
        <div className="hs-in">
          <p className="hs-intro">What we believe</p>
          <figure className="hs-voice" style={{ maxWidth: '62ch' }}>
            <blockquote>&ldquo;Autism is not a chronic condition. It&rsquo;s a name for things we don&rsquo;t understand yet. We think PANS and PANDAS start when the immune system is older, and autism hits when it&rsquo;s younger. We suspect both are fixable, and we are dedicated to finding a way out for all children.&rdquo;</blockquote>
            <figcaption>Rachel &middot; founder of Plan B, and a mother who has walked this road</figcaption>
          </figure>
        </div>
      </section>

      <TogetherWeGetOut />

      <section className="hv voices">
        <p className="eyebrow">In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
      </section>

      <FoundingTotals />
    </main>
  )
}
