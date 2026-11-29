import { sortedResearch } from '@/content/nonspeaker-research'

// RSS for the non-speaker research feed. Reads content/nonspeaker-research.ts.
const BASE = 'https://planbforpans.com/for-autism/non-speakers'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const pubDate = (d: string) => {
  const [y, m] = d.split('-').map(Number)
  return new Date(Date.UTC(y, (m || 1) - 1, 1)).toUTCString()
}

export const dynamic = 'force-static'

export function GET() {
  const items = sortedResearch().map((r) => `    <item>
      <title>${esc(r.headline)}</title>
      <link>${esc(r.href)}</link>
      <guid isPermaLink="false">nonspeakers-${esc(r.date)}-${esc(r.headline.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}</guid>
      <pubDate>${pubDate(r.date)}</pubDate>
      <description>${esc(`What they found: ${r.found} What it could mean for your child: ${r.meaning} Evidence: ${r.kind}. Source: ${r.source}. Not medical advice.`)}</description>
    </item>`).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Plan B: new research for non-speakers</title>
    <link>${BASE}/research</link>
    <description>New studies on non-speaking and minimally verbal autistic children, in plain language. Not medical advice.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
