import { AUTISM_ORIGIN, AUTISM_SLUGS } from '@/lib/autism-site'

// planbforautism.com/sitemap.xml (middleware rewrites it here on the autism host).
// Pages whose canonical stays on planbforpans.com (research, about, case-review, labs) are left out.
const CANONICAL_ELSEWHERE = new Set(['research', 'about', 'case-review', 'labs'])

export const dynamic = 'force-static'

export function GET() {
  const now = new Date().toISOString()
  const urls = ['', ...AUTISM_SLUGS.filter((s) => !CANONICAL_ELSEWHERE.has(s) && !s.endsWith('.xml'))]
    .map((s) => `  <url><loc>${AUTISM_ORIGIN}/${s}</loc><lastmod>${now}</lastmod><changefreq>weekly</changefreq><priority>${s ? '0.8' : '1.0'}</priority></url>`)
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
