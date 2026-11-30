// Reading time for a Field Guide page, counted at build from the page's own text
// (public/<slug>.html, or the rendered words of a site page listed in MINUTES).
// 230 words a minute, rounded up, at least 1.

import fs from 'node:fs'
import path from 'node:path'

const WPM = 230
// Site pages that aren't static HTML: counted once by hand from the rendered page.
const MINUTES: Record<string, number> = { '/why-track': 3 }

const cache = new Map<string, number | null>()

export function readingMinutes(href: string): number | null {
  const key = href.split('#')[0]
  if (cache.has(key)) return cache.get(key)!
  let out: number | null = MINUTES[key] ?? null
  const m = key.match(/^\/([a-z0-9-]+)\.html$/)
  if (m && !href.includes('#')) {
    try {
      const html = fs.readFileSync(path.join(process.cwd(), 'public', `${m[1]}.html`), 'utf8')
      const body = (html.split(/<body[^>]*>/i)[1] ?? html)
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<iframe[\s\S]*?<\/iframe>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z#0-9]+;/gi, ' ')
      const words = body.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length
      out = Math.max(1, Math.ceil(words / WPM))
    } catch {
      out = null
    }
  }
  cache.set(key, out)
  return out
}
