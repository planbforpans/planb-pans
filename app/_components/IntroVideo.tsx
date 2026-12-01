'use client'

// "Plan B for PANS in two minutes": the narrated intro (v6, Case Review plug removed), approved by Rachel 2026-12-01. Sits right
// under the homepage hero, before the four steps. Nothing loads until a parent presses play; never
// autoplays. Phones get the square cut, wider screens the 1080p one. Captions on by default.

import { useEffect, useRef, useState } from 'react'

const WIDE = { src: '/video/plan-b-intro-v6.mp4', poster: '/video/plan-b-intro-v6.jpg' }
const SQUARE = { src: '/video/plan-b-intro-v6-square.mp4', poster: '/video/plan-b-intro-v6-square.jpg' }
const VTT = '/video/plan-b-intro-v6.vtt'
const PHONE = '(max-width: 600px)'

export default function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [square, setSquare] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(PHONE)
    const set = () => { if (!ref.current || ref.current.paused) setSquare(mq.matches) }
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])

  const cut = square ? SQUARE : WIDE
  const start = () => {
    const v = ref.current
    if (!v) return
    setStarted(true)
    v.play().catch(() => {})
    v.focus()
  }

  return (
    <section className="iv" aria-labelledby="iv-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="iv-in">
        <h2 id="iv-title" className="iv-h">Plan B for PANS <em>in two minutes</em></h2>
        <figure className="iv-fig">
          <div className={`iv-frame${square ? ' sq' : ''}`}>
            <video
              key={cut.src}
              ref={ref}
              src={cut.src}
              poster={cut.poster}
              controls={started}
              preload="none"
              playsInline
              onPlay={() => setStarted(true)}
              aria-label="Plan B for PANS in two minutes: a narrated introduction to the four steps"
            >
              <track kind="captions" src={VTT} srcLang="en" label="English" default />
              Your browser can&rsquo;t play this video. <a href={cut.src}>Download it (MP4)</a>.
            </video>
            {!started && (
              <button type="button" className="iv-play" onClick={start}>
                <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.25" />
                  <path d="M9.75 7.75 L16.5 12 L9.75 16.25 Z" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
                </svg>
                <span>Play &middot; 2:18</span>
              </button>
            )}
          </div>
          <figcaption className="iv-cap">
            <span>The four steps, start to finish</span>
            <span>Captions on</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

const CSS = `
.iv{padding:clamp(56px,7vw,104px) 24px;background:var(--paper,#fff);border-bottom:1px solid var(--sand)}
.iv-in{max-width:960px;margin:0 auto}
.iv-h{font-family:var(--font-display);font-weight:400;font-size:var(--t-h2);line-height:1.05;letter-spacing:-.02em;color:var(--ink);margin:0 0 clamp(24px,3.5vw,40px);text-align:center}
.iv-h em{color:var(--teal)}
.iv-fig{margin:0}
.iv-frame{position:relative;background:#fff;border:1px solid var(--ink);box-shadow:8px 8px 0 var(--cream-light, #F5F7F6);line-height:0}
.iv-frame video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#fff;object-fit:contain}
.iv-frame.sq video{aspect-ratio:1/1}
.iv-frame video:focus-visible,.iv-play:focus-visible{outline:2px solid var(--teal);outline-offset:3px}
.iv-play{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);display:inline-flex;align-items:center;gap:12px;min-height:48px;padding:10px 20px 10px 12px;background:#fff;color:var(--teal);border:1px solid var(--teal);font-family:var(--font-mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;line-height:1;cursor:pointer;box-shadow:0 10px 30px rgba(31,36,36,.14);transition:background .2s,color .2s;white-space:nowrap}
.iv-play:hover{background:var(--teal);color:#fff}
.iv-cap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 16px;margin-top:14px;font-family:var(--font-mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--sand-dark);line-height:1.5}
.iv-cap span:first-child{color:var(--teal)}
@media (max-width:600px){.iv{padding-left:16px;padding-right:16px}.iv-frame{box-shadow:5px 5px 0 var(--cream-light, #F5F7F6)}.iv-play{bottom:8%;padding:8px 16px 8px 10px;font-size:11px}.iv-cap{font-size:10px}}
@media (prefers-reduced-motion:reduce){.iv-play{transition:none}}
`
