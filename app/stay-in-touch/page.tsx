import type { Metadata } from 'next'
import NewsletterForm from '../_components/NewsletterForm'

// The newsletter and volunteer sections, moved here from the homepage
// (2026-11-29, homepage simplification); the words are unchanged.

export const metadata: Metadata = {
  title: 'Stay in touch | Plan B for PANS',
  description: 'A monthly note on what we’re learning across families, and how to volunteer with Plan B for PANS.',
}

export default function StayInTouch() {
  return (
    <main style={{ background: 'var(--cream)' }}>
      {/* EMAIL CAPTURE — stay in the loop */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--cream-light)',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <div className="pb-container" style={{ maxWidth: 680, textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            Stay in the loop
          </p>
          <h2
            className="serif"
            style={{
              fontSize: 'var(--t-h2)',
              fontWeight: 300,
              letterSpacing: '-0.018em',
              lineHeight: 1.1,
              marginBottom: 20,
              color: 'var(--ink)',
            }}
          >
            Not ready yet? <em style={{ color: 'var(--teal)' }}>Stay in touch.</em>
          </h2>
          <p
            style={{
              fontSize: 'var(--t-body)',
              lineHeight: 1.75,
              color: 'var(--ink-soft)',
              fontWeight: 300,
              marginBottom: 28,
              maxWidth: 520,
              margin: '0 auto 28px',
            }}
          >
            A monthly note on what we&apos;re learning across families, and what&apos;s emerging
            in PANS care. No spam. One-click unsubscribe.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* VOLUNTEER (Rachel, 2026-10-21: "share it on the website") */}
      <section style={{ padding: '72px 24px', background: 'var(--cream)' }}>
        <div className="pb-container" style={{ maxWidth: 760, textAlign: 'center' }}>
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            We need help
          </p>
          <h2
            className="serif"
            style={{ fontSize: 'var(--t-h2)', fontWeight: 300, letterSpacing: '-0.018em', lineHeight: 1.1, marginBottom: 18, color: 'var(--ink)' }}
          >
            Volunteer with <em style={{ color: 'var(--teal)' }}>Plan B for PANS.</em>
          </h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.75, color: 'var(--ink-soft)', fontWeight: 300, maxWidth: 580, margin: '0 auto 26px' }}>
            We&apos;re a very small nonprofit doing big work. Grants, software, design, outreach, research,
            clinical review, supporting other parents: tell us what you&apos;re good at and how much time you
            have. A few hours a month makes a real difference.
          </p>
          <a href="https://app.planbforpans.com/volunteer" rel="noopener" className="cta-teal">
            Apply to volunteer
          </a>
        </div>
      </section>

    </main>
  )
}
