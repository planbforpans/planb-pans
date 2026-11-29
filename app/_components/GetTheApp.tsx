'use client'

import { useSyncExternalStore } from 'react'
import WhyTracking from './WhyTracking'
import TrackReward from './TrackReward'

// "Get the Plan B app" (Rachel, 2026-11-28): the store listings replace the old
// "add to home screen" steps everywhere on the site. Store badges first (iPhone:
// App Store first; Android: Google Play first; computer: both and a QR to the
// smart link), then "What you unlock when you track" (the group analytics), then
// why it matters, Minta, and the family's own rewards.
//
// The unlock cards, Minta lines and nights mirror the app (planb-app
// src/lib/insight-tiers.ts UNLOCK_CARDS, MINTA_CHECKIN, MINTA_INSIGHTS, GOLD_EXTRA),
// word for word. Change them there and here together.
//
// App Store verified 28 Nov 2026 (apps.apple.com/app/id6816483159 -> this
// canonical listing). Google Play still 404s (internal track), so its badge
// says "coming soon" and is not a link until PLAY_STORE_LIVE is true.

export const APP_STORE_URL = 'https://apps.apple.com/us/app/plan-b-for-pans/id6816483159'
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.planbforpans.app'
export const PLAY_STORE_LIVE = process.env.NEXT_PUBLIC_PLAY_STORE_LIVE === 'true'
const WEB_APP = 'app.planbforpans.com'

type Platform = 'ios' | 'android' | 'desktop'
type Store = 'apple' | 'google'
type Device = { platform: Platform; lang: string }

const APPLE_BADGE: Record<string, string> = { en: 'en-us', es: 'es-mx', fr: 'fr-fr', de: 'de-de', pt: 'pt-br', it: 'it-it', 'zh-Hans': 'zh-cn', 'zh-Hant': 'zh-tw', ja: 'ja-jp', ar: 'en-us' }
const GOOGLE_BADGE: Record<string, string> = { en: 'en', es: 'es', fr: 'fr', de: 'de', pt: 'pt-br', it: 'it', 'zh-Hans': 'zh-cn', 'zh-Hant': 'zh-tw', ja: 'ja', ar: 'ar' }
const badgeSrc = (s: Store, lang: string) => (s === 'apple' ? `/badges/apple-${APPLE_BADGE[lang] || 'en-us'}.svg` : `/badges/google-${GOOGLE_BADGE[lang] || 'en'}.png`)

function platformOf(ua: string): Platform {
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && /Mobile\//.test(ua))) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  return 'desktop'
}

let cached: Device | null = null
let cachedLang = ''
function readDevice(): Device {
  const lang = document.documentElement.lang || 'en'
  if (!cached || cachedLang !== lang) { cached = { platform: platformOf(navigator.userAgent), lang }; cachedLang = lang }
  return cached
}
function subscribe(cb: () => void) {
  window.addEventListener('pb-lang', cb)
  return () => window.removeEventListener('pb-lang', cb)
}
// null on the server and the first paint (both badges, App Store first); the device after.
const useDevice = () => useSyncExternalStore(subscribe, readDevice, () => null)

// ── Copy (mirrors planb-app insight-tiers.ts) ────────────────────────────────
const UNLOCK = [
  { key: 'families', icon: 'users', label: 'Week 1', nights: '7 nights', seg: [1], title: 'Behind-the-scenes secrets: what families like yours are finding', line: "How many families share your child's signs, and what they have in common." },
  { key: 'infections', icon: 'flask', label: 'Week 2', nights: '14 nights', seg: [2], title: 'Which behaviors go with which infections', line: 'Patterns across families, like rage that shows up alongside strep, or OCD alongside Mycoplasma.' },
  { key: 'flares', icon: 'flame', label: 'Week 2–3', nights: '14–21 nights', seg: [2, 3], title: 'How long flares last, and what went with shorter ones', line: 'What was logged before flares, how long they tend to run, and what families were doing when they ended sooner.' },
  { key: 'tried', icon: 'spark', label: 'Week 3', nights: '21 nights', seg: [3], title: 'What other parents tried for rage, OCD, sleep and food, and what moved', line: 'What families like yours tried, and how those symptoms changed in the weeks after.' },
  { key: 'early', icon: 'layers', label: 'Unlocked', nights: '25 nights', seg: [4], title: "This week's discoveries, before anyone else", line: "New findings 3 days before they're public, plus deeper patterns: mold, low IgA, face infections." },
] as const
const KEEP = 'Keep logging to keep access.'
const NOTE = 'Only groups of 5 or more families. Patterns that show up together, not proof that one thing causes another.'
const CHECKIN = [
  { icon: 'clock', text: 'Pick a time. Minta calls you, or you talk to her in the app.' },
  { icon: 'file', text: 'She writes down what you tell her and reads it back, so nothing gets lost.' },
  { icon: 'phone', text: 'Free in the app. Phone calls use credits, about 30¢ a call.' },
]
const INSIGHTS = [
  'Night 3: the first pattern in your own child’s nights',
  'What moved this week',
  'Flares, and what was going on as they eased',
  'A Sunday recap of the week',
  'A summary for the next doctor visit',
]

function Icon({ name }: { name: string }) {
  const p = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  switch (name) {
    case 'users': return <svg {...p}><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 19c.6-3.2 3-5 6-5s5.4 1.8 6 5M15 14.2c2.8-.4 5 1.2 5.6 4.3" /></svg>
    case 'flask': return <svg {...p}><path d="M9 3h6M10 3v6L4.5 18.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3" /><path d="M7.5 15h9" /></svg>
    case 'flame': return <svg {...p}><path d="M12 21c-3.6 0-6-2.5-6-5.8 0-3.6 3-5.4 3.6-9.2 2.4 1.5 3.6 3.5 3.6 5.6.8-.6 1.4-1.6 1.6-2.8 1.9 1.6 3.2 3.9 3.2 6.4 0 3.3-2.4 5.8-6 5.8z" /></svg>
    case 'spark': return <svg {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></svg>
    case 'layers': return <svg {...p}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg>
    case 'clock': return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
    case 'file': return <svg {...p}><path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5z" /><path d="M14 3v4.5h4.5M9 13h6M9 16.5h4" /></svg>
    case 'phone': return <svg {...p}><path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a1.8 1.8 0 0 1-2 1.8A16.5 16.5 0 0 1 4.8 5.5a1.8 1.8 0 0 1 1.8-2z" /></svg>
    case 'lock': return <svg {...p} strokeWidth={1.9}><rect x="5" y="10.5" width="14" height="10" rx="1.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
    case 'gift': return <svg {...p}><rect x="3.5" y="8" width="17" height="4" /><path d="M5 12v8.5h14V12M12 8v12.5M12 8c-1.5-3.5-5.5-3.5-5.5-1S9.5 8 12 8zm0 0c1.5-3.5 5.5-3.5 5.5-1S14.5 8 12 8z" /></svg>
    default: return null
  }
}

function Badge({ store, lang }: { store: Store; lang: string }) {
  if (store === 'apple') {
    return (
      <a href={APP_STORE_URL} rel="noopener" className="ga-badge" data-store="apple">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={badgeSrc('apple', lang)} alt="Download on the App Store" height={52} />
      </a>
    )
  }
  // Google's artwork carries its own clear space, so it is drawn larger and pulled in.
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={badgeSrc('google', lang)} alt="Get it on Google Play" height={77} className="ga-gimg" />
  if (PLAY_STORE_LIVE) return <a href={PLAY_STORE_URL} rel="noopener" className="ga-badge" data-store="google">{img}</a>
  return (
    <span className="ga-badge is-soon" data-store="google" aria-label="Google Play: coming soon">
      <span className="ga-dim">{img}</span>
      <span className="ga-soon">Coming soon</span>
    </span>
  )
}

/** Store badges ordered for this phone; on a computer, both and a QR to /get-app?go=1. */
export function StoreBadges({ qr = true }: { qr?: boolean }) {
  const d = useDevice()
  const platform = d?.platform
  const lang = d?.lang || 'en'
  const order: Store[] = platform === 'android' ? ['google', 'apple'] : ['apple', 'google']
  return (
    <div className="ga-stores">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ga-badges">{order.map((s) => <Badge key={s} store={s} lang={lang} />)}</div>
      {platform === 'android' && !PLAY_STORE_LIVE && (
        <p className="ga-small">Google Play is coming soon. Until then, Plan B works in Chrome at <a href={`https://${WEB_APP}`}>{WEB_APP}</a>.</p>
      )}
      {qr && platform === 'desktop' && (
        <div className="ga-qr">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/get-app-qr.svg" alt="QR code to get the Plan B app" width={112} height={112} />
          <p><b>On a computer?</b> Point your phone&rsquo;s camera here. It opens the right store for your phone.</p>
        </div>
      )}
    </div>
  )
}

/** "What you unlock when you track": the group analytics as locked preview cards. */
export function WhatYouUnlock({ fig = 'Group insights', cta = false, bare = false }: { fig?: string; cta?: boolean; bare?: boolean }) {
  const body = (
    <div className="ga-in">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="ga-head"><p className="ga-fig">{fig}</p><p className="ga-by">We are the research</p></div>
      <h2 className="ga-title">What you unlock when you track</h2>
      <p className="ga-lede">Every night you log opens more of what families like yours are finding together.</p>
      <ol className="ga-cards">
        {UNLOCK.map((c, i) => (
          <li key={c.key} className="ga-card" style={{ animationDelay: `${80 + i * 90}ms` }} data-unlock={c.key}>
            <div className="ga-card-top">
              <span className="ga-lock"><Icon name="lock" />{c.label}</span>
              <span className="ga-meter" aria-hidden>{[1, 2, 3, 4].map((s) => <i key={s} className={(c.seg as readonly number[]).includes(s) ? 'on' : s < c.seg[0] ? 'past' : ''} />)}</span>
              <span className="ga-nights">{c.nights}</span>
            </div>
            <div className="ga-card-body">
              <span className="ga-ic"><Icon name={c.icon} /></span>
              <div>
                <h3>{c.title}</h3>
                <p>{c.line}</p>
              </div>
            </div>
            <div className="ga-blur" aria-hidden>
              {[0, 1].map((r) => <div key={r}><i style={{ width: `${[78, 60][r] - i * 4}%` }} /><b><i style={{ width: `${[56, 34][r] + i * 5}%` }} /></b></div>)}
            </div>
          </li>
        ))}
      </ol>
      <p className="ga-keep">{KEEP}</p>
      <p className="ga-note">{NOTE}</p>
      {cta && (
        <div className="ga-cta">
          <a href="/get-app" className="cta-teal">Get the Plan B app</a>
          <span>Free on iPhone. Google Play coming soon.</span>
        </div>
      )}
    </div>
  )
  if (bare) return body
  return <section className="ga-sec" id="what-you-unlock" aria-label="What you unlock when you track">{body}</section>
}

/** The /get-app page body. */
export default function GetTheApp() {
  return (
    <main className="ga-page">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <section className="ga-hero">
        <div className="ga-in">
          <p className="ga-fig">Fig. 01 &middot; The app</p>
          <h1 className="ga-h1">Get the Plan B app.</h1>
          <p className="ga-lede">Thirty seconds a night, or let Minta call you. Free, and your child&rsquo;s symptoms are already loaded.</p>
          <StoreBadges />
        </div>
      </section>

      <TrackReward fig="Fig. 02 · For families who track" from="getapp-track7" storeDirect />

      <WhatYouUnlock fig="Fig. 03 · Group insights" />

      <WhyTracking fig="Fig. 04" cta={false} />

      <section className="ga-sec">
        <div className="ga-in ga-two">
          <div className="ga-panel">
            <p className="ga-fig">Fig. 05 &middot; Every night</p>
            <h2 className="ga-h2">Minta checks in every day</h2>
            <ul className="ga-list">
              {CHECKIN.map((c) => <li key={c.icon}><span className="ga-ic is-teal"><Icon name={c.icon} /></span><span className={c.icon === 'phone' ? 'ga-strong' : ''}>{c.text}</span></li>)}
            </ul>
          </div>
          <div className="ga-panel">
            <p className="ga-fig">Fig. 06 &middot; What Minta reads back</p>
            <h2 className="ga-h2">Minta&rsquo;s daily insights</h2>
            <ol className="ga-ins">
              {INSIGHTS.map((t, i) => <li key={t}><span className="ga-n">{String(i + 1).padStart(2, '0')}</span><span>{t}</span></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="ga-sec">
        <div className="ga-in">
          <p className="ga-fig">Fig. 07 &middot; Just for your family</p>
          <h2 className="ga-h2">Keep logging, and these are yours</h2>
          <div className="ga-gifts">
            <div><span className="ga-ic"><Icon name="file" /></span><h3>A free updated synthesis</h3><p>Every 3 months, with 40 nights in 90 days.</p></div>
            <div><span className="ga-ic"><Icon name="gift" /></span><h3>A thank-you bracelet</h3><p>At 90 nights, with a note from Rachel.</p></div>
          </div>
          <p className="ga-fallback">No app store? Use Plan B in your browser at <a href={`https://${WEB_APP}`}>{WEB_APP}</a>.</p>
        </div>
      </section>
    </main>
  )
}

const CSS = `
.ga-page{background:var(--cream,#fff)}
.ga-hero{padding:clamp(40px,7vw,96px) 24px clamp(28px,4vw,48px);background:linear-gradient(180deg,var(--cream-light,#F5F7F6) 0%,var(--cream,#fff) 100%);border-bottom:1px solid var(--sand)}
.ga-in{max-width:1200px;margin:0 auto}
.ga-sec{padding:clamp(48px,7vw,88px) 24px;background:var(--cream,#fff)}
.ga-sec#what-you-unlock{background:linear-gradient(180deg,#FFFDF6 0%,var(--cream,#fff) 60%)}
.ga-sec .ga-in{border-top:1px solid var(--ink);padding-top:20px}
.ga-head{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:baseline;margin:0 0 18px}
.ga-fig{font-family:var(--font-mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--teal);margin:0 0 12px}
.ga-head .ga-fig{margin:0}
.ga-by{font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--sand-dark);margin:0}
.ga-h1{font-family:var(--font-display);font-weight:400;font-size:clamp(44px,8vw,96px);line-height:.98;letter-spacing:-.025em;margin:0 0 16px;color:var(--ink)}
.ga-title{font-family:var(--font-display);font-weight:400;font-size:clamp(34px,5vw,62px);line-height:1.02;letter-spacing:-.02em;margin:0 0 14px;max-width:900px;color:var(--ink)}
.ga-h2{font-family:var(--font-display);font-weight:400;font-size:clamp(28px,3.4vw,42px);line-height:1.06;letter-spacing:-.015em;margin:0 0 18px;color:var(--ink)}
.ga-lede{font-family:var(--font-display);font-size:clamp(19px,2.4vw,24px);line-height:1.4;color:var(--ink-soft);margin:0 0 clamp(22px,3vw,34px);max-width:720px}
.ga-badges{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.ga-badge{display:inline-block;line-height:0;position:relative}
.ga-badge img{height:52px;width:auto;display:block}
.ga-badge img.ga-gimg{height:77px;margin:-12.5px -11px}
.ga-badge:focus-visible{outline:2.5px solid var(--teal);outline-offset:3px}
.ga-dim{display:block;filter:grayscale(1);opacity:.42}
.ga-badge.is-soon{display:inline-flex;flex-direction:column;align-items:center;gap:6px}
.ga-soon{font:600 10px/1.7 var(--font-mono);letter-spacing:.08em;text-transform:uppercase;background:var(--ink);color:#fff;padding:0 7px;border-radius:999px}
.ga-small{font-size:14px;line-height:1.55;color:var(--ink-soft);margin:14px 0 0;max-width:520px}
.ga-small a,.ga-fallback a{color:var(--teal);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.ga-qr{display:flex;gap:16px;align-items:center;margin-top:22px;padding:14px 16px;border:1px solid var(--sand);background:#fff;max-width:460px}
.ga-qr img{flex:none;display:block}
.ga-qr p{margin:0;font-size:15px;line-height:1.5;color:var(--ink-soft)}
.ga-qr b{color:var(--ink)}
.ga-cards{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.ga-card{border:1px solid #E7DBBC;background:#fff;padding:16px 16px 12px;animation:gaRise .7s cubic-bezier(.2,.7,.2,1) both;position:relative}
.ga-card:last-child{grid-column:1 / -1}
.ga-card-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px}
.ga-lock{display:inline-flex;align-items:center;gap:6px;font:600 11px/1 var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:#6E5212;background:#FFF7E3;padding:7px 10px;border-radius:999px;white-space:nowrap}
.ga-lock svg{width:13px;height:13px}
.ga-meter{display:grid;grid-template-columns:repeat(4,12px);gap:3px;margin-inline-start:auto}
.ga-meter i{display:block;height:5px;border-radius:3px;background:var(--sand-light)}
.ga-meter i.past{background:#D9C79A}
.ga-meter i.on{background:#9A7420}
.ga-nights{font:500 11.5px/1 var(--font-mono);letter-spacing:.04em;color:var(--sand-dark);white-space:nowrap}
.ga-card-body{display:grid;grid-template-columns:40px minmax(0,1fr);gap:14px;margin-top:14px}
.ga-card h3{font-family:var(--font-display);font-weight:500;font-size:clamp(21px,2.2vw,25px);line-height:1.15;margin:0 0 6px;color:var(--ink)}
.ga-card p{font-size:15px;line-height:1.55;color:var(--ink-soft);margin:0}
.ga-ic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:1px solid #C9A24A;color:#9A7420;flex:none}
.ga-ic svg{width:20px;height:20px;display:block}
.ga-ic.is-teal{border-color:var(--teal);color:var(--teal)}
.ga-blur{filter:blur(3px);opacity:.7;margin-top:12px;user-select:none;pointer-events:none}
.ga-blur>div{padding:8px 0;border-top:1px solid var(--sand-light)}
.ga-blur>div>i{display:block;height:9px;border-radius:5px;background:#C9D6D3}
.ga-blur b{display:block;height:6px;border-radius:3px;background:#E4EFED;margin-top:7px}
.ga-blur b i{display:block;height:6px;border-radius:3px;background:#7FA9A6}
.ga-keep{font-family:var(--font-display);font-size:clamp(20px,2.4vw,26px);color:#6E5212;background:#FFF7E3;padding:14px 18px;margin:18px 0 8px;border-inline-start:3px solid #9A7420}
.ga-note{font-size:13.5px;line-height:1.55;color:var(--sand-dark);font-style:italic;margin:0}
.ga-cta{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:clamp(22px,3vw,32px)}
.ga-cta span{font-size:14.5px;color:var(--ink-soft)}
.ga-two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,56px)}
.ga-list,.ga-ins{list-style:none;margin:0;padding:0}
.ga-list li{display:grid;grid-template-columns:40px minmax(0,1fr);gap:14px;align-items:center;padding:12px 0;border-top:1px solid var(--sand);font-size:16px;line-height:1.5;color:var(--ink)}
.ga-strong{font-weight:600}
.ga-ins li{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:baseline;padding:12px 0;border-top:1px solid var(--sand);font-size:16px;line-height:1.5;color:var(--ink)}
.ga-n{font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;color:var(--teal)}
.ga-gifts{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ga-gifts>div{background:#FFF7E3;padding:18px}
.ga-gifts h3{font-family:var(--font-display);font-weight:500;font-size:clamp(22px,2.4vw,27px);margin:12px 0 4px;color:var(--ink)}
.ga-gifts p{margin:0;font-size:15px;line-height:1.5;color:var(--ink-soft)}
.ga-fallback{margin:clamp(28px,4vw,44px) 0 0;font-size:14.5px;color:var(--ink-soft);text-align:center}
@keyframes gaRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (max-width:760px){.ga-hero,.ga-sec{padding-left:16px;padding-right:16px}.ga-cards,.ga-two,.ga-gifts{grid-template-columns:1fr}.ga-card:last-child{grid-column:auto}.ga-card-body{grid-template-columns:36px minmax(0,1fr);gap:12px}.ga-ic{width:36px;height:36px}.ga-cta .cta-teal{width:100%;text-align:center}}
@media (prefers-reduced-motion:reduce){.ga-card{animation:none}}
`
