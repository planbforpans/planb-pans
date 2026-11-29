// New research for non-speaking children (Rachel, 2026-11-29: "Parents need to read about new research to get
// these kids talking."). One object per study. To add a study, append an object: the hub, the research page and
// the RSS feed all read this list, sort it newest first, and tag anything dated in the last 30 days as New.
// Plain language. "meaning" says what a parent might do with it, never what will happen to their child.

export type Strength = 0 | 1 | 2 | 3 | 4
// 4 randomized trial or systematic review · 3 small or early-stopped trial · 2 cohort or case series
// 1 expert opinion · 0 not a study (a regulatory decision or a retraction)

export type ResearchEntry = {
  date: string // 'YYYY-MM' when the month is known, else 'YYYY'
  headline: string
  found: string
  meaning: string
  strength: Strength
  kind: string
  source: string
  href: string
  section?: string // anchor on the hub page
}

export const RESEARCH: ResearchEntry[] = [
  {
    date: '2026-03',
    headline: 'The FDA approved leucovorin, but not for autism',
    found: 'The FDA approved leucovorin for cerebral folate deficiency and declined an autism indication, saying the data were not enough to show it works for autism more broadly.',
    meaning: 'If leucovorin comes up, it is a conversation with your child’s doctor about folate and B12 testing, not an approved autism treatment.',
    strength: 0,
    kind: 'Regulatory decision',
    source: 'NBC News',
    href: 'https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597',
    section: 'leucovorin',
  },
  {
    date: '2026-01',
    headline: 'The largest leucovorin autism trial was retracted',
    found: 'The journal retracted a 77-child trial after it could not reproduce the results.',
    meaning: 'The language result for leucovorin now rests on one earlier, contested 48-child trial.',
    strength: 0,
    kind: 'Retraction',
    source: 'The Transmitter',
    href: 'https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/',
    section: 'leucovorin',
  },
  {
    date: '2026',
    headline: 'Still no test of who writes the words in facilitated spelling',
    found: 'A systematic review screened 5,856 records and found no study that adequately tested whether the child authored the messages when a partner holds the board.',
    meaning: 'A device or board your child touches on their own, with no one holding it, sits outside this question.',
    strength: 4,
    kind: 'Systematic review',
    source: 'Schlosser et al., via The Transmitter',
    href: 'https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/',
    section: 'spelling',
  },
  {
    date: '2022',
    headline: 'Sung words with drum taps improved speech accuracy',
    found: 'In 14 minimally verbal autistic children aged 5 to 10, Auditory-Motor Mapping Training improved syllable accuracy on the words it trained.',
    meaning: 'If an evaluation finds a motor-speech problem, ask your speech therapist which motor-speech approach fits your child.',
    strength: 3,
    kind: 'Small randomized trial',
    source: 'Chenausky 2022',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969',
    section: 'medical',
  },
  {
    date: '2015-08',
    headline: 'When the immune system attacks the brain, earlier treatment did better',
    found: 'In children with anti-NMDA receptor encephalitis, 78% recovered completely when diagnosed early, versus 13% when diagnosed late.',
    meaning: 'This is rare, but if words were lost along with new neurological or psychiatric changes, ask about a neurology referral promptly.',
    strength: 2,
    kind: 'Cohort study',
    source: 'Neurology: Neuroimmunology & Neuroinflammation 2015',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400',
    section: 'immune',
  },
  {
    date: '2014-06',
    headline: 'A talking device from day one led to more spontaneous communication',
    found: 'Minimally verbal children aged 5 to 8 who started with a speech-generating device inside play therapy made 61.9 spontaneous communicative utterances in a 20-minute play sample at 24 weeks, versus 40.3 with the same therapy and no device.',
    meaning: 'A device now does not mean giving up on speech. In this trial, starting with the device worked better than adding it later.',
    strength: 4,
    kind: 'Randomized trial (smaller than planned)',
    source: 'Kasari 2014',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683',
    section: 'start',
  },
  {
    date: '2013-04',
    headline: 'Most children without phrases at 4 gained them later',
    found: 'Of 535 autistic children with no phrase speech at age 4, 70% later gained phrase speech and 47% fluent speech, some after age 8.',
    meaning: 'Age four is not a cutoff. The strongest predictors were nonverbal skills and social engagement.',
    strength: 2,
    kind: 'Cohort study',
    source: 'Wodka 2013, Pediatrics',
    href: 'https://pubmed.ncbi.nlm.nih.gov/23460690/',
    section: 'later',
  },
  {
    date: '2006',
    headline: 'Using AAC did not hold speech back',
    found: 'Across 27 cases, no child lost speech after AAC began, and 89% gained some speech, though gains were modest.',
    meaning: 'You don’t have to choose between a device and speech.',
    strength: 2,
    kind: 'Pooled case series',
    source: 'Millar, Light & Schlosser 2006',
    href: 'https://pubmed.ncbi.nlm.nih.gov/16671842/',
    section: 'start',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const sortedResearch = (): ResearchEntry[] => [...RESEARCH].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))

export function formatResearchDate(d: string): string {
  const [y, m] = d.split('-')
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y
}

// New = dated within the last 30 days. Year-only dates are never New.
export function isNewResearch(d: string, now: Date = new Date()): boolean {
  const [y, m] = d.split('-').map(Number)
  if (!m) return false
  const start = Date.UTC(y, m - 1, 1)
  return now.getTime() - start < 30 * 24 * 60 * 60 * 1000 && now.getTime() >= start
}

export const STRENGTH_LABEL: Record<Strength, string> = {
  4: 'Strong design',
  3: 'Small trial',
  2: 'Cohort or case series',
  1: 'Expert opinion',
  0: 'Not a study',
}
