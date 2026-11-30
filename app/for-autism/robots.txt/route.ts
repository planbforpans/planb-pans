import { AUTISM_ORIGIN } from '@/lib/autism-site'

// planbforautism.com/robots.txt (middleware rewrites it here on the autism host).
export const dynamic = 'force-static'

export function GET() {
  const body = `User-agent: *\nAllow: /\nDisallow: /minta-classes\n\nHost: ${AUTISM_ORIGIN}\nSitemap: ${AUTISM_ORIGIN}/sitemap.xml\n`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
