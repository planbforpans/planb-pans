const fs = require('fs')
const path = require('path')

// Every article in public/ is a static .html file. Without the extension each
// one returned 404, so an ad or link to planbforpans.com/how-to-get-pans-diagnosis
// was disapproved by Google Ads ("Destination not working", 2026-12-01). Every
// short address now redirects to its page. Built from the folder, so a new
// article is covered automatically.
const HTML_PAGES = fs
  .readdirSync(path.join(__dirname, 'public'))
  .filter((f) => f.endsWith('.html'))
  .map((f) => f.slice(0, -5))

const APP_STORE = 'https://apps.apple.com/us/app/plan-b-for-pans/id6816483159'
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.planbforpans.app'
const PLAY_LIVE = process.env.NEXT_PUBLIC_PLAY_STORE_LIVE === 'true'
const IOS = { type: 'header', key: 'user-agent', value: '.*(iPhone|iPad|iPod).*' }
const ANDROID = { type: 'header', key: 'user-agent', value: '.*Android.*' }

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // One address for Google: www → apex (Search Console "Duplicate without
      // user-selected canonical", 2026-10-10).
      { source: '/:path*', has: [{ type: 'host', value: 'www.planbforpans.com' }], destination: 'https://planbforpans.com/:path*', permanent: true },
      // /pricing and /packages were byte-identical (1,287 words, same hash) —
      // duplicate content, and it doubled the commercial footprint a reviewer
      // sees. Ad Grants rejection 2026-10-29 cited "copied text". One canonical
      // money page now: /packages. 301 so link equity and existing links follow.
      { source: '/pricing', destination: '/case-review', permanent: true },
      // One Case Review application for free (podcast) and paid (2026-12-01).
      { source: '/case-review/free', destination: '/case-review/apply', permanent: false },
      // No public Lab Review (Rachel, 2026-12-01: "Take out 'Book a Lab Review'."). Old links land on the Case Review.
      ...['/lab-review', '/lab-reviews', '/book-lab-review'].map((source) => ({ source, destination: '/case-review', permanent: false })),
      // One privacy policy (2026-11-29): the app's, at app.planbforpans.com/privacy.
      // The site's own copy had drifted from it. 308 so search engines and old
      // links move for good; /delete-my-data follows so both live in one place.
      { source: '/privacy', destination: 'https://app.planbforpans.com/privacy', permanent: true },
      { source: '/delete-my-data', destination: 'https://app.planbforpans.com/delete-my-data', permanent: true },
      ...HTML_PAGES.filter((slug) => slug !== 'tree').map((slug) => ({ source: `/${slug}`, destination: `/${slug}.html`, permanent: true })),
      { source: '/tree', destination: '/tree.html', permanent: false },
      { source: '/map', destination: '/tree.html', permanent: false },
      // THE TRACKER LINK, STRAIGHT THROUGH. Rachel, 2026-11-05: "Can you make
      // that an immediate link? Planbforpans.com/tracker" and "Its just
      // inaccessable."
      //
      // It was a 391-line marketing page about the tracker, so the shortest
      // address anyone would say out loud explained the tracker instead of
      // opening it. The measurement that settles it: 18 of 250 children have
      // ever logged a single day, median days logged is 1, and 13 families
      // logged once and stopped. Nobody needed more persuading; they needed
      // fewer steps.
      //
      // 307 not 301: the marketing copy still exists at /daily-tracker for the
      // Ad Grant (the site needs content pages, and the 2026-10-29 rejection
      // was about duplicate/thin content), and a temporary redirect keeps the
      // option of changing where this points without a cached permanent.
      { source: '/tracker', destination: 'https://app.planbforpans.com/tracker', permanent: false },
      { source: '/t', destination: 'https://app.planbforpans.com/tracker', permanent: false },
      // 6 Nov 2026, Rachel: "can we make the link simpler?" The App Store URL is
      // apps.apple.com/us/app/plan-b-for-pans/id6816483159 - unsayable. These go
      // straight to the listing so a parent can type it, or Rachel can say it on
      // a call or from a stage. 307 so the target can change (e.g. a smart
      // iOS/Android split once Google Play is live).
      // 15 Nov 2026: smart split. iPhone/iPad -> App Store.
      // 28 Nov 2026 (Rachel: replace the add-to-home-screen steps with the store
      // listings): everyone else -> /get-app, the "Get the Plan B app" page (store
      // badges, what tracking unlocks, Minta, and the browser fallback). Android
      // goes to Google Play once PLAY_LIVE is true (the listing still 404s; it is
      // on the internal track). /get-app?go=1 is the smart link the QR carries.
      ...['/app', '/download', '/get-app'].flatMap((source) => [
        { source, ...(source === '/get-app' ? { has: [{ type: 'query', key: 'go' }, IOS] } : { has: [IOS] }), destination: APP_STORE, permanent: false },
        ...(PLAY_LIVE ? [{ source, ...(source === '/get-app' ? { has: [{ type: 'query', key: 'go' }, ANDROID] } : { has: [ANDROID] }), destination: PLAY_STORE, permanent: false }] : []),
      ]),
      { source: '/app', destination: '/get-app', permanent: false },
      { source: '/download', destination: '/get-app', permanent: false },
      { source: '/ios', destination: APP_STORE, permanent: false },
      // Orlando flyer + card (Documenting Hope, Nov 2026): short, typeable address.
      // Reusable QR on the booth banner + table cover. Repoint per event (Oct 2026: Orlando bonus).
    ]
  },
}

module.exports = nextConfig
