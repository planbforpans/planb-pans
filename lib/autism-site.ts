// Plan B for Autism as its own site (Rachel, 2026-11-29: "Treat this as a separate site").
// Every page lives in app/for-autism/<slug>. On planbforautism.com/.org it is served at /<slug>
// (middleware rewrite); everywhere else at /for-autism/<slug>.
export const AUTISM_HOSTS = new Set(['planbforautism.com', 'www.planbforautism.com', 'planbforautism.org', 'www.planbforautism.org'])
export const AUTISM_ORIGIN = 'https://planbforautism.com'

// Short addresses that no planbforpans.com page uses: on any other host they redirect to /for-autism/<slug>.
export const AUTISM_OWN_SLUGS = ['non-speakers', 'non-speakers/research', 'non-speakers/research/feed.xml', 'stimming', 'head-banging', 'nonverbal', 'pans-and-autism']
// Short addresses that ARE planbforpans.com pages (or would read oddly there): short only on the autism host.
export const AUTISM_HOST_SLUGS = ['arfid', 'free-tracker', 'labs', 'research', 'about', 'case-review']
export const AUTISM_SLUGS = [...AUTISM_OWN_SLUGS, ...AUTISM_HOST_SLUGS]

export function isAutismHost(host: string | null | undefined): boolean {
  return AUTISM_HOSTS.has((host || '').toLowerCase().split(':')[0])
}

// The autism share image (app/for-autism/opengraph-image.tsx). Pages that set their own openGraph list it,
// because a page's openGraph replaces the segment's.
export const AUTISM_OG_IMAGE = { url: 'https://planbforpans.com/for-autism/opengraph-image', width: 1200, height: 630 }
