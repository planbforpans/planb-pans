// "We need a bigger link to the practitioner directory. Encourage parents to
// comment on their experiences to help others." (Rachel, 2026-11-29.) Reviews
// live on each provider's page in /directory (signed-in parents, one per family).

export default function DirectoryCard() {
  return (
    <div style={{ border: '1px solid var(--teal)', background: 'var(--cream,#fff)', padding: 'clamp(20px,3vw,30px)', margin: '30px 0 6px', textAlign: 'left' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--teal)', margin: '0 0 10px' }}>
        Practitioner directory
      </p>
      <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h3)', lineHeight: 1.2, color: 'var(--ink)', margin: '0 0 10px' }}>
        Find a practitioner, and tell other parents what it was like.
      </p>
      <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.65, color: 'var(--ink-soft)', margin: '0 0 16px' }}>
        Tell other parents: Do they take insurance? Did they help? What are they best at? Your review helps the next
        family choose.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 24px', alignItems: 'center' }}>
        <a href="/directory" className="link-sweep" style={{ color: 'var(--teal)', fontWeight: 600 }}>Find a practitioner &rarr;</a>
        <a href="/directory/review-policy" className="link-sweep" style={{ color: 'var(--ink)', fontSize: 'var(--t-small)' }}>How reviews work</a>
      </div>
    </div>
  )
}
