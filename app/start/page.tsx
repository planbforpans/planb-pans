import type { Metadata } from 'next'
import { NumberedSteps } from '../_components/NumberedPage'
import PlanBTrack from '../_components/PlanBTrack'
import { INTRO_STEP_CONTENT } from '../_components/introSteps'

// /start, STREAMLINED (Rachel, 2026-11-29: "STREAMLINED is the name of the
// game"). The same five steps as the homepage, in order, each a headline, one
// sentence and one link, then the Plan B track. The longer explanations live on
// /method, /why-track, /minta and /case-review.

export const metadata: Metadata = {
  title: 'Start Here — Plan B for PANS',
  description:
    'Plan B for PANS, step by step: what Plan B is, Minta and your free Synthesis, the nightly tracker, what tracking unlocks, and the Case Review.',
}

export default function StartHere() {
  return (
    <main style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
      <section style={{ padding: 'clamp(48px,9vw,112px) 24px clamp(56px,9vw,112px)', textAlign: 'center', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--teal)', margin: '0 0 20px' }}>Start here</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(38px,6.4vw,72px)', lineHeight: 1, letterSpacing: '-0.03em', margin: '0 0 22px' }}>
            Five steps. <em style={{ color: 'var(--teal)' }}>One at a time.</em>
          </h1>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', maxWidth: 560, margin: '0 auto 30px' }}>
            Each step opens the next. Start with the first one tonight.
          </p>
          <a href="https://app.planbforpans.com/signup" rel="noopener" className="cta-teal">Start free</a>
        </div>
      </section>
      <NumberedSteps steps={INTRO_STEP_CONTENT} />
      <PlanBTrack />
    </main>
  )
}
