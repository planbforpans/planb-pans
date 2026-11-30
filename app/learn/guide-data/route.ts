// /learn/guide-data: the Field Guide's order, for the article pages. Every
// public/*.html chapter loads this, then /field-guide/skin.js, which reads
// window.PB_FG to draw the chapter header, the part, the icon and Next chapter.
// Built once at deploy from app/learn/guide.ts, so the order lives in one place.

import { ICON_ATTRS, ICONS } from '../icons'
import { PARTS, START, numbered } from '../guide'
import { readingMinutes } from '../reading'
import { SUMMARIES } from '../summaries'

export const dynamic = 'force-static'

export function GET() {
  const chapters = numbered()
  const pages: Record<string, unknown> = {}
  chapters.forEach((c, i) => {
    const next = chapters[i + 1]
    pages[c.href] = {
      n: c.n,
      part: c.part,
      title: c.title,
      icon: c.icon,
      min: readingMinutes(c.href),
      sum: SUMMARIES[c.href] ?? null,
      start: START.findIndex((x) => x.href === c.href) + 1 || null,
      next: next ? { href: next.href, title: next.title, n: next.n, part: next.part } : null,
    }
  })
  PARTS.forEach((p, pi) => (p.also ?? []).forEach(([title, href]) => {
    if (!pages[href]) pages[href] = { part: pi, title, icon: p.icon, min: readingMinutes(href), sum: SUMMARIES[href] ?? null, next: null }
  }))
  const data = {
    total: chapters.length,
    parts: PARTS.map((p) => ({ id: p.id, short: p.short, icon: p.icon })),
    pages,
    icons: ICONS,
    attrs: ICON_ATTRS,
  }
  return new Response(`window.PB_FG=${JSON.stringify(data)};\n`, {
    headers: {
      'content-type': 'application/javascript; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
