import type { MetadataRoute } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import { allProviders, outsideUS, statesWithProviders } from '@/lib/directory/data'
import { LOCALES, LOCALIZED_PATHS, isLocalizedPath, languageAlternates, localePath } from '@/lib/locales'

const BASE = 'https://planbforpans.com'

// App Router pages (each app/<route>/page.tsx → /<route>), plus the homepage.
const ROUTES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/start', priority: 0.9 },
  { path: '/sample-synthesis', priority: 0.8 },
  { path: '/case-review/sample', priority: 0.6 },
  { path: '/learn', priority: 0.9 },
  { path: '/learning', priority: 0.8 },
  { path: '/learning/behaviors-are-a-clue', priority: 0.8 },
  { path: '/together', priority: 0.8 },
  { path: '/together/updates', priority: 0.7 },
  { path: '/tests', priority: 0.8 },
  { path: '/pricing', priority: 0.8 },
  { path: '/research', priority: 0.8 },
  { path: '/protocol', priority: 0.8 },
  { path: '/minta', priority: 0.8 },
  { path: '/daily-tracker', priority: 0.8 },
  { path: '/synthesis', priority: 0.8 },
  { path: '/add-labs', priority: 0.8 },
  { path: '/labs', priority: 0.8 },
  { path: '/get-app', priority: 0.7 },
  { path: '/about', priority: 0.7 },
  { path: '/stories', priority: 0.7 },
  { path: '/case-studies', priority: 0.7 },
  { path: '/case-review', priority: 0.9 },
  { path: '/method', priority: 0.8 },
  { path: '/why-track', priority: 0.8 },
  { path: '/case-review/apply', priority: 0.8 },
  { path: '/stay-in-touch', priority: 0.5 },
  { path: '/practitioners', priority: 0.7 },
  { path: '/directory', priority: 0.9 },
  // Plan B for Autism's pages canonicalize to planbforautism.com and are listed in its own
  // sitemap (app/for-autism/sitemap.xml), not here.
  { path: '/for-ocd', priority: 0.8 },
  { path: '/for-arfid', priority: 0.8 },
  { path: '/for-constipation', priority: 0.8 },
  { path: '/for-adhd', priority: 0.8 },
  { path: '/directory/review-policy', priority: 0.3 },
  { path: '/directory/rate', priority: 0.5 },
  { path: '/podcast', priority: 0.6 },
  // /minta-classes is password-gated — deliberately excluded from the sitemap.
  { path: '/share', priority: 0.6 },
  { path: '/donate', priority: 0.6 },
  { path: '/vote', priority: 0.5 },
  { path: '/waitlist', priority: 0.6 },
  { path: '/contact', priority: 0.6 },
  { path: '/faq', priority: 0.7 },
  { path: '/trust', priority: 0.5 },
  { path: '/disclaimer', priority: 0.3 },
  { path: '/terms', priority: 0.3 },
  { path: '/text-messages', priority: 0.2 },
]

// Field Guide HTML entries whose filename should rank 0.9 (the map + core driver pages).
const HIGH_PRIORITY_HTML = new Set([
  'tree.html',
  'deconstructing-pans.html',
  'understanding-pans.html',
  'pans-symptoms-children.html',
  'pans-vs-pandas.html',
  'pans-and-strep.html',
  'pans-treatment-options.html',
  'how-to-get-pans-diagnosis.html',
  'is-it-autism-or-pans.html',
  'methylation.html',
  'lyme.html',
  'mold-protocol.html',
  'mcas.html',
  'gut.html',
])

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  // Pages with translated versions list every language (hreflang) and each
  // translated address gets its own entry (2026-11-26).
  const pageEntries: MetadataRoute.Sitemap = ROUTES.map((r) => ({
    url: `${BASE}${r.path}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: r.priority,
    ...(isLocalizedPath(r.path) ? { alternates: { languages: languageAlternates(r.path, BASE) } } : {}),
  }))

  const localeEntries: MetadataRoute.Sitemap = LOCALIZED_PATHS.flatMap((p) =>
    LOCALES.map((l) => ({
      url: `${BASE}${localePath(l, p)}`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
      alternates: { languages: languageAlternates(p, BASE) },
    })),
  )

  // noindex redirect stubs — must never be emitted in the sitemap.
  const EXCLUDED_HTML = new Set([
    'methylation-web.html',
    'mitochondria.html',
  ])

  // Glob every Field Guide entry under public/*.html — never hardcode a stale list.
  const publicDir = path.join(process.cwd(), 'public')
  const htmlFiles = fs
    .readdirSync(publicDir)
    .filter((f) => f.endsWith('.html') && !EXCLUDED_HTML.has(f))
    .sort()

  const htmlEntries: MetadataRoute.Sitemap = htmlFiles.map((file) => ({
    url: `${BASE}/${file}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: HIGH_PRIORITY_HTML.has(file) ? 0.9 : 0.7,
  }))

  const directoryEntries: MetadataRoute.Sitemap = [
    ...statesWithProviders().map((st) => ({ url: `${BASE}/directory/${st.slug}`, lastModified, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...(outsideUS().length ? [{ url: `${BASE}/directory/international`, lastModified, changeFrequency: 'weekly' as const, priority: 0.6 }] : []),
    ...allProviders.map((p) => ({ url: `${BASE}/directory/p/${p.slug}`, lastModified: new Date(p.lastVerified), changeFrequency: 'weekly' as const, priority: 0.6 })),
  ]

  return [...pageEntries, ...localeEntries, ...htmlEntries, ...directoryEntries]
}
