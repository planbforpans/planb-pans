// Client-safe pieces of the directory: types, labels and the pure filtering
// used by the browser. Kept apart from data.ts so client components don't pull
// the whole providers.json into the page bundle.

export const APP_ORIGIN = process.env.NEXT_PUBLIC_APP_ORIGIN || 'https://app.planbforpans.com'

export type Facts = {
  acceptingNew: boolean | null
  telehealth: boolean | null
  takesInsurance: boolean | null
  waitWeeks: number | null
}

export type Helped = 'yes' | 'somewhat' | 'no'
export type Insurance = 'in_network' | 'some' | 'out_of_network'
export type VisitType = 'in_person' | 'telehealth'

export const STRENGTHS = {
  listens: 'Listens',
  knows_pans: 'Knows PANS',
  right_tests: 'Orders the right tests',
  treats_infections: 'Treats infections',
  integrative: 'Open to integrative',
  responsive: 'Responsive',
  explains: 'Explains clearly',
} as const
export type Strength = keyof typeof STRENGTHS

export const HELPED_LABEL: Record<Helped, string> = { yes: 'Yes', somewhat: 'Somewhat', no: 'No' }
export const INSURANCE_LABEL: Record<Insurance, string> = {
  in_network: 'In-network',
  some: 'Some covered',
  out_of_network: 'Out-of-network / cash',
}

export type Review = {
  id: string
  providerSlug: string
  displayName: string
  planBFamily?: boolean
  rating: number
  body: string
  helped?: Helped | null
  insurance?: Insurance | null
  strengths?: Strength[]
  strengthsOther?: string | null
  visitType?: VisitType | null
  yearSeen?: number | null
  facts: Facts
  createdAt: string
  updatedAt: string
}

// The app's summary. Everything past count/avg is optional so an app that
// predates the breakdowns still renders.
export type Summary = {
  count: number
  avg: number | null
  helped?: { yes: number; somewhat: number; no: number; answered: number; pct: number | null }
  insurance?: { in_network: number; some: number; out_of_network: number; answered: number }
  topStrengths?: { key: Strength; label: string; count: number }[]
  telehealth?: number
  inPerson?: number
}

export const US_STATE_CODES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME',
  'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'PR',
  'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
] as const

// ── The directory list: filter + sort by what parents said ────────────────

export type BrowseEntry = {
  slug: string
  name: string
  where: string
  state: string | null
  telehealth: boolean
  specialties: string
  summary: Summary | null
}

export type BrowseFilters = {
  state: string
  minStars: number
  helped: boolean
  insurance: '' | Insurance | 'any_coverage'
  telehealth: boolean
  sort: 'stars' | 'helped' | 'reviews' | 'name'
}

export const DEFAULT_FILTERS: BrowseFilters = { state: '', minStars: 0, helped: false, insurance: '', telehealth: false, sort: 'stars' }

const helpedPct = (e: BrowseEntry) => e.summary?.helped?.pct ?? -1
const avg = (e: BrowseEntry) => e.summary?.avg ?? -1
const count = (e: BrowseEntry) => e.summary?.count ?? 0

export function browse(entries: BrowseEntry[], f: BrowseFilters): BrowseEntry[] {
  const out = entries.filter((e) => {
    if (f.state && e.state !== f.state) return false
    if (f.minStars && avg(e) < f.minStars) return false
    // "Helped": most parents who answered said yes.
    if (f.helped && helpedPct(e) < 50) return false
    if (f.telehealth && !e.telehealth) return false
    if (f.insurance) {
      const ins = e.summary?.insurance
      if (!ins) return false
      if (f.insurance === 'any_coverage' ? ins.in_network + ins.some === 0 : ins[f.insurance] === 0) return false
    }
    return true
  })
  const byName = (a: BrowseEntry, b: BrowseEntry) => a.name.localeCompare(b.name)
  const sorters: Record<BrowseFilters['sort'], (a: BrowseEntry, b: BrowseEntry) => number> = {
    stars: (a, b) => avg(b) - avg(a) || count(b) - count(a) || byName(a, b),
    helped: (a, b) => helpedPct(b) - helpedPct(a) || count(b) - count(a) || byName(a, b),
    reviews: (a, b) => count(b) - count(a) || avg(b) - avg(a) || byName(a, b),
    name: byName,
  }
  return out.sort(sorters[f.sort])
}

export function insuranceLine(s: Summary | null | undefined): string | null {
  const i = s?.insurance
  if (!i || !i.answered) return null
  return (Object.keys(INSURANCE_LABEL) as Insurance[])
    .filter((k) => i[k] > 0)
    .map((k) => `${INSURANCE_LABEL[k]} ${i[k]}`)
    .join(' · ')
}
