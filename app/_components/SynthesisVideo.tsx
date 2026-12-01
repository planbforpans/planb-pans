'use client'

// The narrated Synthesis walkthrough (Minta's voice, Wren the invented child), approved by Rachel 2026-11-30:
// "Love the movie. Put it up." Nothing loads until a parent presses play; never autoplays, never muted-autoplay.
// Phones get the 720p file, wide screens the 1080p one. Captions on by default.
//   <SynthesisVideo />            poster + play, for /synthesis and /sample-synthesis
//   <SynthesisVideo compact />    one line "Watch" button that opens the video inline (homepage step 2)

import { useRef, useState, type RefObject } from 'react'

const SRC_720 = '/video/synthesis-walkthrough.mp4'
const SRC_1080 = '/video/synthesis-walkthrough-1080.mp4'
const POSTER = '/video/synthesis-walkthrough.jpg'
const VTT = '/video/synthesis-walkthrough.vtt'

function PlayMark({ size = 22 }: { size?: number }) {
  return (
    <svg className="sv-mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M9.75 7.75 L16.5 12 L9.75 16.25 Z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
    </svg>
  )
}

function Player({ videoRef }: { videoRef?: RefObject<HTMLVideoElement> }) {
  const own = useRef<HTMLVideoElement>(null)
  const ref = videoRef ?? own
  const [started, setStarted] = useState(false)
  const start = () => {
    const v = ref.current
    if (!v) return
    setStarted(true)
    v.play().catch(() => {})
    v.focus()
  }
  return (
    <figure className="sv-fig">
      <div className="sv-frame">
        <video
          ref={ref}
          controls={started}
          preload="none"
          playsInline
          poster={POSTER}
          onPlay={() => setStarted(true)}
          aria-label="What a Plan B Synthesis looks like: a 1½-minute narrated walkthrough of a sample for a fictional child"
        >
          <source src={SRC_720} type="video/mp4" media="(max-width: 1099px)" />
          <source src={SRC_1080} type="video/mp4" />
          <track kind="captions" src={VTT} srcLang="en" label="English" default />
          Your browser can&rsquo;t play this video. <a href={SRC_720}>Download it (MP4)</a>.
        </video>
        {!started && (
          <button type="button" className="sv-play" onClick={start}>
            <PlayMark size={30} />
            <span>Play &middot; 1:37</span>
          </button>
        )}
      </div>
      <figcaption className="sv-cap">
        <span>Sample &middot; fictional child</span>
        <span>Narrated by Minta &middot; captions on</span>
      </figcaption>
    </figure>
  )
}

export default function SynthesisVideo({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const [open, setOpen] = useState(false)
  const vid = useRef<HTMLVideoElement>(null)
  // play() runs inside the click itself, so iOS Safari allows sound.
  const toggle = () => {
    const v = vid.current
    if (open) { v?.pause(); setOpen(false); return }
    setOpen(true)
    if (v) { v.play().catch(() => {}); v.focus({ preventScroll: true }) }
  }
  return (
    <div className={`sv${compact ? ' sv-compact' : ''}${className ? ` ${className}` : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {compact ? (
        <>
          <button type="button" className="sv-watch" aria-expanded={open} aria-controls="sv-inline" onClick={toggle}>
            <PlayMark />
            <span className="sv-watch-t">{open ? 'Hide the video' : <>Watch: what a Synthesis looks like <i>&middot; 1&frac12; min</i></>}</span>
          </button>
          <div id="sv-inline" hidden={!open}><Player videoRef={vid} /></div>
        </>
      ) : (
        <Player />
      )}
    </div>
  )
}

const CSS = `
.sv{min-width:0}
.sv-fig{margin:0;animation:sv-in .5s cubic-bezier(.2,.7,.2,1) both}
.sv-frame{position:relative;background:var(--paper);border:1px solid var(--ink);box-shadow:8px 8px 0 var(--cream-light, #F5F7F6);line-height:0}
.sv-frame video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#fff;object-fit:contain}
.sv-frame video:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.sv-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:10px 20px 10px 12px;background:var(--paper);color:var(--teal);border:1px solid var(--teal);font-family:var(--font-mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;line-height:1;cursor:pointer;box-shadow:0 10px 30px rgba(31,36,36,.14);transition:background .2s,color .2s}
.sv-play:hover{background:var(--teal);color:var(--paper)}
.sv-play:focus-visible,.sv-watch:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.sv-cap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;margin-top:12px;font-family:var(--font-mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);line-height:1.5}
.sv-cap span:first-child{color:var(--teal)}
.sv-watch{display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:8px 0;background:none;border:0;border-bottom:1px solid var(--ink);color:var(--ink);font-family:var(--font-display);font-size:clamp(17px,1.8vw,20px);line-height:1.3;text-align:left;cursor:pointer}
.sv-watch .sv-mark{color:var(--teal);flex:none;transition:transform .25s}
.sv-watch:hover .sv-mark{transform:scale(1.08)}
.sv-watch i{font-style:normal;font-family:var(--font-mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--sand-dark);white-space:nowrap}
.sv-compact{margin:0 0 22px}
.sv-compact .sv-fig{margin-top:16px}
@keyframes sv-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:600px){.sv-frame{box-shadow:5px 5px 0 var(--cream-light, #F5F7F6)}.sv-play{padding:8px 16px 8px 10px;font-size:11px}.sv-cap{font-size:10px}}
@media (prefers-reduced-motion:reduce){.sv-fig{animation:none}.sv-watch .sv-mark,.sv-play{transition:none}.sv-watch:hover .sv-mark{transform:none}}
`
