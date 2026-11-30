import type { Metadata } from 'next'
import FreeCaseReviewForm from './FreeCaseReviewForm'

// /case-review/free — the Free Case Review of the week (Rachel, 2026-11-29: "I will offer a free
// Case Review a week and feature it on the podcast. Get on the waitlist."). Modeled on the
// Documenting Hope / Orlando live-case application.

export const metadata: Metadata = {
  title: 'Free Case Review of the week | Plan B for PANS',
  description:
    'Each week Rachel does one free Case Review and walks through it as a Case File on Plan B for PANS, the podcast, with names and details changed. Apply to be considered.',
  alternates: { canonical: '/case-review/free' },
}

const ink = '#1F2424', teal = '#2E6E70', soft = '#505858', rule = '#E1E5E4', cream = '#FAF9F6'

export default function FreeCaseReview() {
  return (
    <main style={{ background: cream, color: ink }}>
      <section style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(40px,8vw,84px) 16px 90px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', color: teal, margin: '0 0 16px' }}>
          Case Files &middot; <a href="/podcast" style={{ color: teal }}>Plan B for PANS, the podcast</a>
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(34px,7vw,52px)', lineHeight: 1.05, margin: '0 0 18px' }}>
          Apply for the free <em style={{ color: teal }}>Case Review of the week.</em>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, margin: '0 0 14px' }}>
          Each week Rachel does one free Case Review and walks through it as a Case File on Plan B for PANS, the podcast. Apply to be considered.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: soft, margin: '0 0 14px' }}>
          Names and identifying details are changed on the podcast. Rachel reads every application herself.
          We&rsquo;re not doctors, and this isn&rsquo;t medical advice.
        </p>
        <div style={{ borderInlineStart: `3px solid ${teal}`, background: '#F5F7F6', padding: '12px 16px', margin: '0 0 24px' }}>
          <p style={{ fontSize: 14, fontWeight: 600, margin: '0 0 6px' }}>How to join the recording</p>
          <p style={{ fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
            Wired earbuds with a built-in mic. A quiet room. Your phone or laptop on a steady surface.
          </p>
        </div>
        <div style={{ background: '#fff', border: `1px solid ${rule}`, borderRadius: 10, padding: '6px 18px 22px' }}>
          <FreeCaseReviewForm />
        </div>
        <p style={{ fontSize: 14.5, color: soft, margin: '22px 0 0' }}>
          Don&rsquo;t want to wait? <a href="/case-review" style={{ color: teal }}>What a paid Case Review is &rarr;</a>
        </p>
      </section>
    </main>
  )
}
