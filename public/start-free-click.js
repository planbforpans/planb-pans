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
    if (!a || typeof window.gtag !== 'function') return
    var sendTo = START.test(a.href) ? SEND_TO : STORE.test(a.href) ? STORE_SEND_TO : null
    if (!sendTo) return
    window.gtag('event', 'conversion', { send_to: sendTo, transport_type: 'beacon' })
  }, true)
})()

// Signed-in parents (2026-11-30): the app sets pb_signed_in=1 on .planbforpans.com
// while a parent is signed in. On the static article pages, sign-in / sign-up links
// then go straight into the app (Next pages do this in app/_components/SignedIn.tsx).
;(function () {
  if (!/(?:^|;\s*)pb_signed_in=1(?:;|$)/.test(document.cookie)) return
  if (document.querySelector('script[src*="/_next/"]')) return
  var ENTRY = /^https:\/\/app\.planbforpans\.com\/(sign-in|signup)\/?(?:[?#]|$)/
  var links = document.querySelectorAll('a[href^="https://app.planbforpans.com/"]')
  for (var i = 0; i < links.length; i++) {
    var a = links[i]
    var href = a.getAttribute('href')
    if (!ENTRY.test(href)) continue
    var next = new URL(href).searchParams.get('next')
    a.setAttribute('href', 'https://app.planbforpans.com' + (next && /^\/(?![\/\\])/.test(next) ? next : '/minta'))
    if (a.textContent.trim() === 'Sign in') a.textContent = 'Open my Plan B \u2192'
  }
})()
