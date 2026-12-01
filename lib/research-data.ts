import { APP_ORIGIN } from './directory/data'

// Research hub data, fetched from the app's public endpoints (ISR). Every
// fetch fails soft: the page renders its fallback instead of breaking.

export type Finding = { id: string; title: string; headline: string; body: string; n: number; unit?: string; label?: string }
export type FindingsWeek = { week_start: string; findings: Finding[] }
export type Counter = { families_tracking: number; nights_logged: number } | null
export type Study = { slug: string; title: string; kicker: string; status: string; question: string; who: string; how: string; href: string; join: string }
export type Trial = { nct: string; title: string; status: string; phase: string; location: string; ages: string; topics: string[]; url: string; pinned?: boolean }

async function get<T>(path: string, revalidate: number): Promise<T | null> {
  try {
    const res = await fetch(`${APP_ORIGIN}${path}`, { next: { revalidate }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

export async function fetchFindings(): Promise<{ weeks: FindingsWeek[]; counter: Counter }> {
  const d = await get<{ weeks?: FindingsWeek[]; counter?: Counter; public_counts_visible?: boolean }>('/api/public/findings?limit=3', 600)
  // No counts until the app says so (500+ Pathfinders).
  return { weeks: d?.weeks ?? [], counter: d?.public_counts_visible === true ? d.counter ?? null : null }
}

export async function fetchStudies(): Promise<Study[] | null> {
  const d = await get<{ studies?: Study[] }>('/api/public/studies', 3600)
  return d?.studies?.length ? d.studies : null
}

// Published research papers (Rachel ticks Publish in the app's research library).
export type Paper = {
  slug: string
  title: string
  journal: string | null
  year: number | null
  authors_short: string | null
  link: string | null
  pubmed_url: string | null
  doi: string | null
  study_type: string | null
  participants: number | null
  finding: string | null
  what_it_could_mean: string | null
  evidence_strength: string | null
  tags: string[]
  published_at: string | null
  url: string
}

export async function fetchPapers(): Promise<Paper[]> {
  const d = await get<{ papers?: Paper[] }>('/api/public/research?limit=200', 3600)
  return d?.papers ?? []
}

export async function fetchPaper(slug: string): Promise<Paper | null> {
  if (!/^[a-z0-9-]{3,120}$/.test(slug)) return null
  const d = await get<{ papers?: Paper[] }>(`/api/public/research?slug=${slug}`, 3600)
  return d?.papers?.[0] ?? null
}

export const STRENGTH_WORDS: Record<string, { label: string; line: string }> = {
  strong: { label: 'Strong evidence', line: 'Well-run randomized trials, or a careful pooling of them.' },
  moderate: { label: 'Moderate evidence', line: 'A controlled study or a small randomized trial.' },
  limited: { label: 'Limited evidence', line: 'An early study: uncontrolled, small, or a survey. Worth knowing, not settled.' },
  'very limited': { label: 'Very limited evidence', line: 'Lab or animal work, a single case or a review. A clue for researchers, not yet about your child.' },
}

const STUDY_WORDS: Record<string, string> = {
  'meta-analysis': 'Meta-analysis',
  'systematic review': 'Systematic review',
  RCT: 'Randomized trial',
  cohort: 'Cohort study',
  'case-control': 'Case-control study',
  'cross-sectional': 'Cross-sectional study',
  'case series': 'Case series',
  'case report': 'Case report',
  review: 'Review',
  guideline: 'Guideline',
  lab: 'Lab study',
  animal: 'Animal study',
  other: 'Study',
}

export function firstSentence(s: string | null): [string, string] {
  const t = (s || '').trim()
  const m = t.match(/^(.+?[.!?])\s+([\s\S]*)$/)
  return m ? [m[1], m[2]] : [t, '']
}

export function studyLine(p: Pick<Paper, 'study_type' | 'participants'>): string {
  const t = STUDY_WORDS[p.study_type || ''] || 'Study'
  return p.participants ? `${t} · ${p.participants.toLocaleString('en-US')} people` : t
}

export async function fetchTrials(): Promise<{ trials: Trial[]; topics: Record<string, string>; updated_at: string | null } | null> {
  const d = await get<{ trials?: Trial[]; topics?: Array<{ id: string; label: string }>; updated_at?: string | null }>('/api/public/trials', 3600)
  if (!d?.trials?.length) return null
  return { trials: d.trials, topics: Object.fromEntries((d.topics ?? []).map((t) => [t.id, t.label])), updated_at: d.updated_at ?? null }
}
