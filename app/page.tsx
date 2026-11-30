import { VOICES } from './_components/voices'
import WelcomeVideo from './_components/WelcomeVideo'
import { NumberedSteps } from './_components/NumberedPage'
import PlanBTrack from './_components/PlanBTrack'
import { INTRO_STEP_CONTENT } from './_components/introSteps'
import TrackingMap from './_components/TrackingMap'
import FoundingTotals from './_components/FoundingTotals'

// Same flag as TrackingMap's MAP_PUBLIC, read here because a constant imported from a client module is not its value in a server component.
const MAP_PUBLIC = process.env.NEXT_PUBLIC_MAP_PUBLIC === 'on'

// HOMEPAGE, STREAMLINED (Rachel, 2026-11-29: "The homepage is still super
// confusing", "STREAMLINED is the name of the game"). Only: the hero (what Plan
// B is + one button), the five steps in order (each a headline, one sentence,
// one link), the Plan B track, three parent reviews, and the footer.
// Everything that used to live here has its own page now: the care path and
// the bucket -> /method; the data promise -> /why-track; "We are the research"
// -> /research; the long Case Review letter and the reviews block ->
// /case-review; the newsletter and volunteer -> /stay-in-touch; the referral
// ladder -> /share; the full tracker story -> /why-track.

const SIGNUP = 'https://app.planbforpans.com/signup'

const CSS = `
.hh{padding:clamp(40px,8vw,112px) 24px clamp(56px,9vw,128px);background:var(--cream,#fff);border-bottom:1px solid var(--rule)}
.hh-in{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(24px,5vw,72px);align-items:center}
.hh-kick{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 20px}
.hh h1{font-family:var(--font-display);font-weight:300;font-size:clamp(34px,5.4vw,68px);line-height:1;letter-spacing:-.03em;margin:0 0 32px;color:var(--ink)}
.hh h1 em{color:var(--teal)}
.hh-sub{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink-soft);margin:-12px 0 30px;max-width:640px}
.hh-cta{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center}
.hh-note{margin:26px 0 0;font-size:var(--t-small);color:var(--sand-dark)}
.hh-art img{width:100%;height:auto;display:block}
.hh-link{color:var(--ink);font-size:var(--t-small)}
.np-body p.fine{font-size:var(--t-small);color:var(--sand-dark);margin-top:-4px}
.np-body a.go{color:var(--teal);font-weight:600;text-decoration:underline;text-decoration-color:var(--teal-light);text-underline-offset:5px}
@media (max-width:820px){.hh{padding:64px 16px 72px}.hh-in{grid-template-columns:1fr}.hh-art{display:none}.hh-cta .cta-teal{width:100%;text-align:center}}
`

export default function Home() {
  return (
    <main style={{ background: 'var(--cream)' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <WelcomeVideo />

      <section className="hh">
        <div className="hh-in">
          <div>
            <p className="hh-kick">A non-profit for PANS, PANDAS &amp; autism families</p>
            <h1>
              We think PANS, PANDAS, autism, ADHD, tics and ARFID are often <em>an immune system flare.</em>
            </h1>
            <p className="hh-sub">Find what&rsquo;s driving it, calm it, and track what moves. <span className="tagline">Together we get out.</span></p>
            <div className="hh-cta">
              <a href={SIGNUP} rel="noopener" className="cta-teal">Start free</a>
              <a href="#step-1" className="link-sweep hh-link">How it works &darr;</a>
            </div>
            <p className="hh-note">We&rsquo;re not doctors. Everything we give you is made to take to yours.</p>
          </div>
          <div className="hh-art" aria-hidden="true">
            <img src="/kid-cover.png" alt="" width={900} height={1200} fetchPriority="high" />
          </div>
        </div>
      </section>

      <NumberedSteps
        steps={INTRO_STEP_CONTENT}
      />

      <PlanBTrack />

      <section className="voices" aria-label="In parents' words">
        <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 14 }}>In parents&apos; words</p>
        <div className="voices-feature">
          {[VOICES[0], VOICES[1], VOICES[3]].map((v) => (
            <figure key={v.quote}><blockquote>&ldquo;{v.quote}&rdquo;</blockquote><figcaption>{v.who}</figcaption></figure>
          ))}
        </div>
      </section>

      {/* Rachel, 2026-11-29: the true totals and "Be one of the first 1,000 families" (PR #36). The map stays
          private until MAP_PUBLIC is on. */}
      {MAP_PUBLIC ? <TrackingMap fig="Fig. 06" /> : <FoundingTotals />}
    </main>
  )
}
