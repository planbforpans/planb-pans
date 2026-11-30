// Our promise on your kid's data. Moved off the homepage to /why-track
// (2026-11-29, homepage simplification); the words are unchanged.
export default function PrivacyPromise() {
  return (
    <>
      {/* PRIVACY PROMISE — three lines */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--paper)',
          borderTop: '1px solid var(--rule)',
          borderBottom: '1px solid var(--rule)',
        }}
      >
        <div className="pb-container" style={{ maxWidth: 1080 }}>
          <p
            className="eyebrow"
            style={{ marginBottom: 28, textAlign: 'center' }}
          >
            Our promise on your kid&apos;s data
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {[
              {
                k: 'Yours, always',
                v: "Your kid's intake, logs, and conversations are your data. We don't sell it. We don't share it with advertisers, insurance, or schools.",
              },
              {
                k: 'Deleted on request',
                v: 'One click and everything your family put into Plan B for PANS is gone — from the tracker, the chat, the aggregate library. No questions asked.',
              },
              {
                k: 'Never shared without consent',
                v: "Aggregate patterns (de-identified) help the next family's read — but only if you opt in. No consent, no contribution. Default is private.",
              },
            ].map((c) => (
              <div
                key={c.k}
                style={{
                  borderTop: '1px solid var(--ink)',
                  paddingTop: 18,
                }}
              >
                <p
                  className="serif"
                  style={{
                    fontSize: 'var(--t-h3)',
                    fontWeight: 400,
                    letterSpacing: '-0.01em',
                    color: 'var(--teal)',
                    fontStyle: 'italic',
                    marginBottom: 10,
                  }}
                >
                  {c.k}
                </p>
                <p
                  style={{
                    fontSize: 'var(--t-small)',
                    lineHeight: 1.75,
                    color: 'var(--ink-soft)',
                    fontWeight: 300,
                  }}
                >
                  {c.v}
                </p>
              </div>
            ))}
          </div>
          <p
            style={{
              fontSize: 'var(--t-small)',
              color: 'var(--sand-dark)',
              textAlign: 'center',
              marginTop: 28,
              fontStyle: 'italic',
            }}
          >
            Read the full{' '}
            <a
              href="https://app.planbforpans.com/privacy"
              style={{ color: 'var(--teal)', textDecoration: 'underline' }}
            >
              privacy policy
            </a>
            .
          </p>
        </div>
      </section>

    </>
  )
}
