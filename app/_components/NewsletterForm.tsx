'use client'

import { useState } from 'react'

// Moved from the homepage to /stay-in-touch (2026-11-29); unchanged.
export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    const subject = encodeURIComponent('Subscribe to Plan B for PANS updates')
    const body = encodeURIComponent(`Please add me to the Plan B for PANS mailing list: ${email.trim()}`)
    window.location.href = `mailto:rachel@planbforpans.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }
  if (submitted) {
    return (
      <p
        className="serif"
        style={{
          fontSize: 'var(--t-body)',
          fontStyle: 'italic',
          color: 'var(--teal)',
          fontWeight: 400,
        }}
      >
        Your email client just opened. Send that email and you&apos;re on the list.
      </p>
    )
  }
  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        gap: 10,
        maxWidth: 440,
        margin: '0 auto',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        style={{
          flex: '1 1 220px',
          padding: '14px 16px',
          fontSize: 'var(--t-body)',
          border: '1px solid var(--sand)',
          borderRadius: 4,
          background: 'var(--paper)',
          color: 'var(--ink)',
          fontFamily: 'var(--font-inter)',
          outline: 'none',
        }}
      />
      <button
        type="submit"
        className="cta-teal"
        style={{ border: 'none', cursor: 'pointer', flexShrink: 0 }}
      >
        Subscribe →
      </button>
    </form>
  )
}
