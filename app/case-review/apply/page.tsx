import type { Metadata } from 'next'
import ApplyForm from './ApplyForm'
import { CASE_REVIEW_PRICE } from '@/lib/plan-b-order'

// /case-review/apply — the one Case Review application (Rachel, 2026-12-01: "Make the paid case studies limited and
// by application. I offer the free ones for the podcast online." / "It's just a box to tick. Case studies that are
// paid are $600."). Replaces /case-review/free (redirected) and the instant paid booking link. Modeled on the
// Documenting Hope / Orlando live-case application. No timers, no spot counts.

export const metadata: Metadata = {
  title: 'Case Reviews start on the podcast | Plan B for PANS',
  description:
    'Case Reviews start on the podcast. Apply for a free Case Review, done on Plan B for PANS, the podcast, with names and details changed. Paid Case Reviews are limited and by application, on the same form.',
  alternates: { canonical: '/case-review/apply' },
}

const ink = '#1F2424', teal = '#2E6E70', soft = '#505858', rule = '#E1E5E4', cream = '#FAF9F6'

export default function ApplyForCaseReview() {
  return (
    <main style={{ background: cream, color: ink }}>
      <section style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(40px,8vw,84px) 16px 90px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', color: teal, margin: '0 0 16px' }}>
          <a href="/case-review" style={{ color: teal }}>Case Review</a> &middot; by application
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(34px,7vw,52px)', lineHeight: 1.05, margin: '0 0 18px' }}>
          Case Reviews start <em style={{ color: teal }}>on the podcast.</em>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, margin: '0 0 14px' }}>
          Apply for a free Case Review, done on <a href="/podcast" style={{ color: teal }}>Plan B for PANS, the podcast</a>, with names and identifying details changed.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: soft, margin: '0 0 14px' }}>
          Paid Case Reviews ({CASE_REVIEW_PRICE}) are limited and by application. One box below, if you&rsquo;d like to be considered for one.
          If it isn&rsquo;t worth it to you, tell Rachel within 14 days and she&rsquo;ll refund you in full.
        </p>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, color: soft, margin: '0 0 24px' }}>
          Rachel reads every application herself. We&rsquo;re not doctors, and this isn&rsquo;t medical advice.
        </p>
        <div style={{ background: '#fff', border: `1px solid ${rule}`, borderRadius: 10, padding: '6px 18px 22px' }}>
          <ApplyForm />
        </div>
        <p style={{ fontSize: 14.5, color: soft, margin: '22px 0 0' }}>
          <a href="/case-review" style={{ color: teal }}>What a Case Review is &rarr;</a>
        </p>
      </section>
    </main>
  )
}
