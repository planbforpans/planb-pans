'use client'

// Rachel's "One child is a story" video (2026-11-20). It used to open as a pop-up over the
// hero on every first visit (2026-11-17); the 2026-11-30 clean pass moved it inline, lower on
// the homepage: muted, nothing loads until the parent taps play. The founder story that sat
// in its own "Why Plan B exists" band is now its one-line caption.

const CSS = `
.wv{padding:clamp(72px,9vw,128px) 24px;background:var(--cream);border-bottom:1px solid var(--sand)}
.wv-in{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:clamp(28px,5vw,72px);align-items:center}
.wv video{width:100%;aspect-ratio:9/16;max-height:600px;object-fit:contain;background:#fff;border:1px solid var(--sand);display:block}
.wv-k{font-family:var(--font-mono);font-size:var(--t-label);letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 14px}
.wv-q{font-family:var(--font-display);font-size:var(--t-h3);line-height:1.4;color:var(--ink);margin:0;max-width:34ch}
.wv-q em{color:var(--teal)}
@media (max-width:760px){.wv{padding-left:16px;padding-right:16px}.wv-in{grid-template-columns:1fr}.wv video{max-width:220px;margin:0 auto}}
`

export default function WelcomeVideo() {
  return (
    <section className="wv" aria-labelledby="wv-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="wv-in">
        <video
          src="/plan-b-one-child-is-a-story.mp4"
          poster="/plan-b-one-child-is-a-story-poster.jpg"
          controls
          muted
          playsInline
          preload="none"
          aria-label="One child is a story: a 2-minute video from Rachel, Plan B's founder"
        />
        <div>
          <p className="wv-k" id="wv-title">Why Plan B exists &middot; Rachel, 2 min</p>
          <p className="wv-q">PANS has a protocol. It cured my daughter. It did nothing for my son. <em>Plan B is for the second group.</em></p>
        </div>
      </div>
    </section>
  )
}
