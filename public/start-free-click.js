// Google Ads conversion "Start free click" (Ad Grants account 916-558-2142).
// Fires when a visitor clicks through from the marketing site to start for free in
// the app (/signup, /intake, /try). It gives Maximize-conversions bidding an early
// signal while "Account created" (fired in the app) is still rare. Beacon transport
// so the hit survives the navigation. Nothing about any child is sent.
// Also "App store click" (2026-11-30): a click on an App Store or Google Play link
// (the store badges on /get-app and anywhere else on the site).
(function () {
  var SEND_TO = 'AW-18556430921/CSG5COu1zbgdEMnUspBF'
  var START = /^https:\/\/app\.planbforpans\.com\/(signup|intake|try)(?:[\/?#]|$)/
  var STORE_SEND_TO = 'AW-18556430921/gs8KCNO3q8IdEMnUspBF'
  var STORE = /^https:\/\/(apps\.apple\.com|play\.google\.com)\//
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null
    if (!a) return
    var start = START.test(a.href)
    // Meta Pixel standard "Lead" on a start-free click (app/_components/MetaPixel.tsx).
    // fbq only exists when NEXT_PUBLIC_META_PIXEL_ID is set. No parameters.
    if (start && typeof window.fbq === 'function') window.fbq('track', 'Lead')
    if (typeof window.gtag !== 'function') return
    var sendTo = start ? SEND_TO : STORE.test(a.href) ? STORE_SEND_TO : null
    if (!sendTo) return
    window.gtag('event', 'conversion', { send_to: sendTo, transport_type: 'beacon' })
  }, true)
})()
