import { NextRequest, NextResponse } from 'next/server'
import { autoLang, isLang, parseAcceptLanguage } from './lib/languages'
import { isLocalizedPath, localeFromSlug, localePath, splitLocale } from './lib/locales'
import { AUTISM_HOSTS, AUTISM_OWN_SLUGS, AUTISM_SLUGS } from './lib/autism-site'

// Password-gate the private "classes Minta should take" page.
// HTTP Basic Auth: the browser shows its native password prompt and the page
// content is only served after a correct password. Username can be anything.
// Override the default by setting MINTA_CLASSES_PASSWORD in the environment.
const TREE_HOSTS = new Set(['unheardtrees.org', 'www.unheardtrees.org', 'unheardtrees.com', 'www.unheardtrees.com', 'theunheardtreesproject.com', 'www.theunheardtreesproject.com'])

// Plan B for Autism's pages (lib/autism-site.ts). OWN: short address redirects to /for-autism/<page>
// on every other host. ALL: served at the short address on planbforautism.com.
const AUTISM_SUBPAGES = new Set(AUTISM_OWN_SLUGS.map((s) => `/${s}`))
const AUTISM_PAGES = new Set(AUTISM_SLUGS.map((s) => `/${s}`))

const OCD_HOSTS = new Set(['planbforocd.com', 'www.planbforocd.com', 'planbforocd.org', 'www.planbforocd.org'])

const ARFID_HOSTS = new Set(['planbforarfid.com', 'www.planbforarfid.com', 'planbforarfid.org', 'www.planbforarfid.org'])

const ADHD_HOSTS = new Set(['planbforadhd.com', 'www.planbforadhd.com', 'planbforadhd.org', 'www.planbforadhd.org'])

// planbforconstipation.com bought and attached to the Vercel project 2026-11-26 (apex + www). No .org yet.
const CONSTIPATION_HOSTS = new Set(['planbforconstipation.com', 'www.planbforconstipation.com'])

// Translated pages (2026-11-26). /es, /fr, ... /ar serve the page already in that
// language (app/[locale]). An old ?lang=xx link to one of those pages moves to
// its address (308, other query parameters such as gclid and utm_* kept), and a
// parent who picked a language before lands on that language's page. Pages
// without a translated version keep ?lang and the in-page translation.
//
// 2026-11-27 (Rachel: "Wherever browser people are in should automatically
// switch language"): with no saved choice at all, a browser whose first
// supported language is not English goes straight to that language's page (307,
// query kept). Crawlers and preview bots never move (lib/languages.ts isBot).
// Nothing is saved, so a new device follows its own browser; the page's banner
// saves a choice once the parent makes one.
// `home` is the page a condition domain serves at its root
// (planbforautism.com/es -> /es/for-autism).
function localeRouting(req: NextRequest, home = '/'): NextResponse | null {
  const url = req.nextUrl
  const { locale, path } = splitLocale(url.pathname)
  const target = path === '/' ? home : path
  if (!isLocalizedPath(target)) return null
  const asked = url.searchParams.get('lang')
  if (asked !== null) {
    const want = asked.toLowerCase() === 'en' ? 'en' : localeFromSlug(asked)
    if (want) {
      const to = url.clone()
      to.searchParams.delete('lang')
      to.pathname = localePath(want, path)
      const res = to.pathname !== url.pathname || to.search !== url.search ? NextResponse.redirect(to, 308) : null
      // Remember the choice like the picker does (shared with app.planbforpans.com),
      // so ?lang=en is not undone by an earlier choice.
      const host = (req.headers.get('host') || '').toLowerCase().split(':')[0]
      const domain = /(^|\.)planbforpans\.com$/.test(host) ? '.planbforpans.com' : undefined
      res?.cookies.set('pb_lang', want, { path: '/', maxAge: 31536000, sameSite: 'lax', domain })
      if (res) return res
      if (want === 'en') return null
    }
  }
  if (!locale && asked === null) {
    const cookie = req.cookies.get('pb_lang')?.value
    const saved = localeFromSlug(cookie)
    if (saved) {
      const to = url.clone()
      to.pathname = localePath(saved, path)
      return NextResponse.redirect(to, 307)
    }
    const auto = !isLang(cookie) && (req.method === 'GET' || req.method === 'HEAD')
      ? autoLang(parseAcceptLanguage(req.headers.get('accept-language')), req.headers.get('user-agent'))
      : null
    if (auto) {
      const to = url.clone()
      to.pathname = localePath(auto, path)
      const res = NextResponse.redirect(to, 307)
      res.headers.set('Vary', 'Accept-Language, Cookie, User-Agent')
      res.headers.set('Cache-Control', 'private, no-store')
      return res
    }
  }
  if (home !== '/' && path === '/') return NextResponse.rewrite(new URL(localePath(locale || 'en', home) + url.search, req.url))
  return null
}

export function middleware(req: NextRequest) {
  // The Unheard Trees (2026-11-19): its own site, served from this app.
  const host = (req.headers.get('host') || '').toLowerCase()
  if (TREE_HOSTS.has(host)) {
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/unheard-trees', req.url))
    return NextResponse.next()
  }
  // Pages under /for-autism/ get short addresses on planbforautism.com (planbforautism.com/non-speakers),
  // and the long address redirects there. On every other host the short address goes to /for-autism/<page>.
  const pathname = req.nextUrl.pathname
  if (AUTISM_HOSTS.has(host) ? AUTISM_PAGES.has(pathname) : AUTISM_SUBPAGES.has(pathname)) {
    const to = req.nextUrl.clone()
    to.pathname = `/for-autism${pathname}`
    return AUTISM_HOSTS.has(host) ? NextResponse.rewrite(to) : NextResponse.redirect(to, 308)
  }
  // planbforautism.com has its own robots.txt and sitemap.
  if (AUTISM_HOSTS.has(host) && (pathname === '/robots.txt' || pathname === '/sitemap.xml')) {
    return NextResponse.rewrite(new URL(`/for-autism${pathname}`, req.url))
  }
  if (AUTISM_HOSTS.has(host) && pathname.startsWith('/for-autism/') && AUTISM_PAGES.has(pathname.slice('/for-autism'.length))) {
    const to = req.nextUrl.clone()
    to.pathname = pathname.slice('/for-autism'.length)
    return NextResponse.redirect(to, 308)
  }
  if (AUTISM_HOSTS.has(host)) {
    const routed = localeRouting(req, '/for-autism')
    if (routed) return routed
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/for-autism', req.url))
    return NextResponse.next()
  }
  if (OCD_HOSTS.has(host)) {
    const routed = localeRouting(req, '/for-ocd')
    if (routed) return routed
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/for-ocd', req.url))
    return NextResponse.next()
  }
  if (ARFID_HOSTS.has(host)) {
    const routed = localeRouting(req, '/for-arfid')
    if (routed) return routed
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/for-arfid', req.url))
    return NextResponse.next()
  }
  if (ADHD_HOSTS.has(host)) {
    const routed = localeRouting(req, '/for-adhd')
    if (routed) return routed
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/for-adhd', req.url))
    return NextResponse.next()
  }
  if (CONSTIPATION_HOSTS.has(host)) {
    const routed = localeRouting(req, '/for-constipation')
    if (routed) return routed
    if (req.nextUrl.pathname === '/') return NextResponse.rewrite(new URL('/for-constipation', req.url))
    return NextResponse.next()
  }
  const routed = localeRouting(req)
  if (routed) return routed
  if (!req.nextUrl.pathname.startsWith('/minta-classes')) return NextResponse.next()
  const expected = process.env.MINTA_CLASSES_PASSWORD || 'MintaLearns26'
  const auth = req.headers.get('authorization')
  if (auth) {
    const [scheme, encoded] = auth.split(' ')
    if (scheme === 'Basic' && encoded) {
      try {
        const decoded = atob(encoded)
        const pass = decoded.slice(decoded.indexOf(':') + 1)
        if (pass === expected) return NextResponse.next()
      } catch {
        // fall through to 401
      }
    }
  }
  return new NextResponse('Authentication required.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Plan B — private", charset="UTF-8"' },
  })
}

export const config = {
  matcher: [
    '/',
    '/minta-classes',
    '/minta-classes/:path*',
    // Pages with a translated version (lib/locales.ts LOCALIZED_PATHS), plus
    // condition pages that may join them, and every /{locale} address.
    '/for-autism',
    '/for-autism/:path*',
    // Plan B for Autism short addresses (lib/autism-site.ts AUTISM_SLUGS) and its robots/sitemap.
    '/non-speakers',
    '/stimming',
    '/head-banging',
    '/nonverbal',
    '/pans-and-autism',
    '/arfid',
    '/free-tracker',
    '/labs',
    '/about',
    '/case-review',
    '/robots.txt',
    '/sitemap.xml',
    '/non-speakers/research',
    '/non-speakers/research/feed.xml',
    '/for-ocd',
    '/for-arfid',
    '/for-adhd',
    '/for-constipation',
    '/research',
    '/learning/behaviors-are-a-clue',
    '/:locale(es|fr|de|pt|it|zh-hans|zh-hant|ja|ar)',
    '/:locale(es|fr|de|pt|it|zh-hans|zh-hant|ja|ar)/:path*',
  ],
}
