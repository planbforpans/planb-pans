import EverythingInPlanB from '../_components/EverythingInPlanB'
import type { Metadata } from 'next'
import PlanBTrack from '../_components/PlanBTrack'
import { POSITIONING, POSITIONING_LINE } from '@/lib/plan-b-order'

// /start, STREAMLINED (Rachel, 2026-11-29: "STREAMLINED is the name of the
// game"). The thesis, then the one order of how families use Plan B
// (lib/plan-b-order.ts). The longer explanations live on /method, /why-track,
// /minta and /case-review.

export const metadata: Metadata = {
  title: 'Start Here — Plan B for PANS',
  description:
    'How families use Plan B, in order: the Tracker, your free Synthesis, additional labs, a Case Review if you want it, then troubleshooting with Minta and tracking until you’re out.',
}

export default function StartHere() {
  return (
    <main style={{ background: 'var(--cream)', color: 'var(--ink)' }}>
      <section style={{ padding: 'clamp(48px,9vw,112px) 24px clamp(56px,9vw,112px)', textAlign: 'center', borderBottom: '1px solid var(--rule)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--teal)', margin: '0 0 20px' }}>Plan B for PANS</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(38px,6.4vw,72px)', lineHeight: 1, letterSpacing: '-0.03em', margin: '0 0 22px' }}>
            Start here. <em style={{ color: 'var(--teal)' }}>One stop at a time.</em>
          </h1>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h3)', lineHeight: 1.4, color: 'var(--ink)', maxWidth: 680, margin: '0 auto 14px' }}>
            {POSITIONING}
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: 'var(--ink-soft)', maxWidth: 620, margin: '0 auto 30px' }}>
            {POSITIONING_LINE}
          </p>
          <a href="/get-app" className="cta-teal">Start the Tracker tonight</a>
        </div>
      </section>
      <EverythingInPlanB compact />
      <PlanBTrack />
    </main>
  )
}
