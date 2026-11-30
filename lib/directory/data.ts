import providersJson from '@/data/directory/providers.json'
import type { Provider } from './types'
import { APP_ORIGIN, type BrowseEntry, type Review, type Summary } from './shared'

export { APP_ORIGIN }
export type { Facts, Review, Summary } from './shared'

export const STATES: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado',
  CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas',
  KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts',
  MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana',
  NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico',
  NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma',
  OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
  PR: 'Puerto Rico',
}

export const stateSlug = (code: string) => STATES[code].toLowerCase().replace(/\s+/g, '-')

export function stateFromSlug(slug: string): string | null {
  return Object.keys(STATES).find((c) => stateSlug(c) === slug) ?? null
}

export const allProviders: Provider[] = (providersJson as Provider[])
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))

export function providersInState(code: string): Provider[] {
  return allProviders.filter((p) => p.address.state === code)
}

export function providerBySlug(slug: string): Provider | undefined {
  return allProviders.find((p) => p.slug === slug)
}

export function statesWithProviders(): { code: string; name: string; slug: string; count: number }[] {
  const counts = new Map<string, number>()
  for (const p of allProviders) {
    const s = p.address.state
    if (s && STATES[s]) counts.set(s, (counts.get(s) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([code, count]) => ({ code, name: STATES[code], slug: stateSlug(code), count }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export const outsideUS = () => allProviders.filter((p) => !p.address.state || !STATES[p.address.state])

// Reviews live in the app's database (app.planbforpans.com). Fetched on the
// server with ISR so Google indexes them; the client component refreshes them
// with the viewer's own cookie to know if they're signed in.
//
// ONE request for every provider, never one per page. On 11/29 the build
// pre-rendered all ~520 /directory/p/* pages and each called the app once; the
// burst coincided with Supabase going unreachable and every app route timing
// out. Now every page reads one bulk response (?all=1), shared through the Next
// data cache and coalesced in-module, and anything that goes wrong renders the
// page without reviews instead of failing the build or retrying.
const EMPTY_SUMMARY: Summary = { count: 0, avg: null }
const FETCH_TIMEOUT_MS = 8000
const REVALIDATE = 3600
const COALESCE_MS = 60_000
const IS_BUILD = process.env.NEXT_PHASE === 'phase-production-build'

type Bulk = { reviews: Record<string, Review[]>; summaries: Record<string, Summary> }

async function getJson<T>(path: string, tags: string[]): Promise<T | null> {
  try {
    const res = await fetch(`${APP_ORIGIN}${path}`, {
      next: { revalidate: REVALIDATE, tags },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

let bulkMemo: { at: number; p: Promise<Bulk | null> } | null = null

export function fetchAllReviews(): Promise<Bulk | null> {
  const now = Date.now()
  if (!bulkMemo || now - bulkMemo.at > COALESCE_MS) {
    bulkMemo = {
      at: now,
      p: getJson<Partial<Bulk>>('/api/directory/reviews?all=1', ['reviews:all']).then((d) =>
        d && d.reviews && typeof d.reviews === 'object' ? { reviews: d.reviews, summaries: d.summaries ?? {} } : null,
      ),
    }
  }
  return bulkMemo.p
}

// Fallback for an app that predates ?all=1: one provider at a time with a
// couple in flight at most, and never during a build.
const MAX_IN_FLIGHT = 2
let inFlight = 0
const waiting: (() => void)[] = []
async function limited<T>(fn: () => Promise<T>): Promise<T> {
  if (inFlight >= MAX_IN_FLIGHT) await new Promise<void>((r) => waiting.push(r))
  inFlight++
  try {
    return await fn()
  } finally {
    inFlight--
    waiting.shift()?.()
  }
}

export async function fetchReviews(slug: string): Promise<{ reviews: Review[]; summary: Summary }> {
  const bulk = await fetchAllReviews()
  if (bulk) return { reviews: bulk.reviews[slug] ?? [], summary: bulk.summaries[slug] ?? EMPTY_SUMMARY }
  if (IS_BUILD) return { reviews: [], summary: EMPTY_SUMMARY }
  const one = await limited(() =>
    getJson<{ reviews?: Review[]; summary?: Summary }>(
      `/api/directory/reviews?provider=${encodeURIComponent(slug)}&public=1`,
      [`reviews:${slug}`],
    ),
  )
  return { reviews: one?.reviews ?? [], summary: one?.summary ?? EMPTY_SUMMARY }
}

export async function fetchSummaries(): Promise<Record<string, Summary>> {
  const bulk = await fetchAllReviews()
  if (bulk) return bulk.summaries
  const d = await getJson<{ summaries?: Record<string, Summary> }>('/api/directory/reviews?summary=1', ['reviews:summary'])
  return d?.summaries ?? {}
}

export function displayCredentials(p: Provider) {
  return p.credentials ? `${p.name}, ${p.credentials}` : p.name
}

export function cityLine(p: Provider) {
  return [p.address.city, p.address.state].filter(Boolean).join(', ')
}

// What the directory browser needs per provider: small, no contact details.
export function browseEntries(providers: Provider[], summaries: Record<string, Summary>): BrowseEntry[] {
  return providers.map((p) => {
    const summary = summaries[p.slug] ?? null
    return {
      slug: p.slug,
      name: displayCredentials(p),
      where: [p.practice, cityLine(p)].filter(Boolean).join(' · '),
      state: p.address.state && STATES[p.address.state] ? p.address.state : null,
      telehealth: p.telehealth === true || (summary?.telehealth ?? 0) > 0,
      specialties: p.specialties.slice(0, 3).join(', '),
      summary: summary && summary.count > 0 ? summary : null,
    }
  })
}
