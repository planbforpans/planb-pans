// "Wren" is INVENTED. Every name, date and number below is made up to show what a
// Plan B synthesis looks like. No real child's record is used here (Rachel's rule:
// never reference other people's kids, and never our own).

export const KID = { name: 'Wren', age: 9, born: '2017-03-14', today: '2026-11-28' }

export type Kind = 'exposure' | 'illness' | 'behavior' | 'treatment' | 'test' | 'turn'
export type StoryEvent = { when: string; age: string; kind: Kind; what: string; after?: string; approx?: boolean; date: string; short: string }

export const KINDS: Record<Kind, { color: string; label: string }> = {
  exposure: { color: '#B7791F', label: 'Exposure' },
  illness: { color: '#A3242F', label: 'Illness' },
  behavior: { color: '#6B46C1', label: 'Behavior' },
  treatment: { color: '#2E6E70', label: 'Treatment' },
  test: { color: '#2B6CB0', label: 'Test' },
  turn: { color: '#1F2424', label: 'Turning point' },
}

export const STORY: StoryEvent[] = [
  { date: '2016-12-15', short: 'Musty basement', when: 'Pregnancy', age: 'before birth', kind: 'exposure', what: 'Musty basement apartment in the third trimester', after: 'Mom only remembered it when Minta asked.', approx: true },
  { date: '2017-03-14', short: 'Born, easy baby', when: 'Mar 2017', age: '0', kind: 'turn', what: 'Born full term, easy baby', after: 'Slept well, ate everything.' },
  { date: '2018-06-01', short: 'Constipation', when: 'Age 1–2', age: '1', kind: 'behavior', what: 'Constipation starts with whole milk', after: 'On a stool softener for a year. Can be an early sign, not a cause.', approx: true },
  { date: '2019-05-01', short: '4 ear infections', when: 'Age 2', age: '2', kind: 'illness', what: 'Four ear infections, three rounds of amoxicillin', after: 'Ear tubes at 2½.' },
  { date: '2021-06-01', short: 'Beige foods only', when: 'Age 4', age: '4', kind: 'behavior', what: 'Food list narrows to beige foods', after: 'Down to 11 safe foods by age 5.', approx: true },
  { date: '2022-09-15', short: 'Leaking rental', when: 'Fall 2022', age: '5', kind: 'exposure', what: 'Moves into a rental with a slow roof leak', after: 'Stained ceiling in her bedroom closet.' },
  { date: '2023-01-09', short: 'Strep throat', when: 'Jan 2023', age: '5', kind: 'illness', what: 'Strep throat, 10 days of amoxicillin', after: 'Over the next months, hand-washing and "did I touch it?" questions creep in. Not sudden.' },
  { date: '2024-02-06', short: 'Croup + steroid', when: 'Feb 2024', age: '6', kind: 'illness', what: 'Croup and an oral steroid burst', after: 'Two weeks later, her worst stretch yet: rage, bedwetting back, cannot separate.' },
  { date: '2024-08-20', short: 'ASO high', when: 'Aug 2024', age: '7', kind: 'test', what: 'First strep antibodies: ASO high', after: 'Told it was "post-strep" and would pass.' },
  { date: '2024-10-07', short: 'Azithromycin', when: 'Oct 2024', age: '7', kind: 'treatment', what: 'Azithromycin from a PANS-aware doctor', after: 'Rage eases by about half within three weeks.' },
  { date: '2025-03-15', short: 'Moves out', when: 'Mar 2025', age: '8', kind: 'turn', what: 'Family moves out of the leaking rental', after: 'Sleep improves over the summer.' },
  { date: '2026-01-12', short: 'Brother’s strep', when: 'Jan 2026', age: '8', kind: 'illness', what: 'Brother brings home strep; Wren flares in 48 hours', after: 'Eye-blinking tic appears for the first time.' },
  { date: '2026-09-03', short: 'Tracking starts', when: 'Sep 2026', age: '9', kind: 'turn', what: 'Starts nightly tracking with Minta', after: '88 nights logged so far.' },
]

// ---- the showcase timeline: how hard things were, and what ran alongside ----
// INTENSITY is the parent's recollection (0 calm, 10 hardest) until tracking starts in Sep 2026, then the
// tracked nights. It creeps in after the 2023 strep (PANS doesn't have to be sudden) and spikes with infections.
export const INTENSITY: Array<{ d: string; v: number }> = [
  { d: '2017-03-14', v: 0.4 }, { d: '2018-06-01', v: 1.2 }, { d: '2019-05-01', v: 1.6 }, { d: '2020-06-01', v: 1.3 },
  { d: '2021-06-01', v: 1.9 }, { d: '2022-09-15', v: 2.0 }, { d: '2023-01-09', v: 2.3 }, { d: '2023-06-01', v: 3.5 },
  { d: '2023-12-01', v: 4.4 }, { d: '2024-02-01', v: 4.8 }, { d: '2024-02-24', v: 8.6 }, { d: '2024-05-01', v: 7.0 },
  { d: '2024-09-15', v: 6.2 }, { d: '2024-11-10', v: 3.9 }, { d: '2025-03-15', v: 3.4 }, { d: '2025-09-01', v: 2.8 },
  { d: '2026-01-05', v: 3.0 }, { d: '2026-01-20', v: 7.4 }, { d: '2026-03-01', v: 5.0 }, { d: '2026-06-01', v: 4.3 },
  { d: '2026-09-03', v: 4.6 }, { d: '2026-10-07', v: 7.8 }, { d: '2026-10-20', v: 4.4 }, { d: '2026-11-20', v: 6.1 },
  { d: '2026-11-28', v: 4.0 },
]
export type Span = { lane: 'home' | 'care'; row?: number; start: string; end: string; label: string }
export const SPANS: Span[] = [
  { lane: 'home', start: '2016-10-15', end: '2017-03-14', label: 'Musty basement' },
  { lane: 'home', start: '2022-09-15', end: '2025-03-15', label: 'Leaking rental' },
  { lane: 'care', start: '2018-06-01', end: '2019-06-01', label: 'Stool softener' },
  { lane: 'care', start: '2024-10-07', end: '2024-12-20', label: 'Azithromycin' },
  { lane: 'care', start: '2026-11-02', end: '2026-11-28', label: 'Protein' },
  { lane: 'care', row: 1, start: '2024-09-01', end: '2026-11-28', label: 'Iron + vitamin D' },
]

// ---- the nights (tracker) -------------------------------------------------
export type Night = { d: string; s: number | null }
export type ChartEvent = { d: string; tone: 'ill' | 'change'; label: string }
export type Flare = { start: string; end: string; peak: number; days: number }

const day = (start: string, n: number) => new Date(Date.parse(start + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10)
const NIGHT0 = '2026-09-03'
const N = 87
const SKIP = new Set([11, 12, 27, 40, 41, 58, 73])

export const FLARES: Flare[] = [
  { start: '2026-10-04', end: '2026-10-13', peak: 7.8, days: 10 },
  { start: '2026-11-19', end: '2026-11-22', peak: 6.1, days: 4 },
]

export const NIGHTS: Night[] = Array.from({ length: N }, (_, i) => {
  const d = day(NIGHT0, i)
  if (SKIP.has(i)) return { d, s: null }
  const drift = i < 60 ? 4.6 - i * 0.004 : 4.36 - (i - 60) * 0.045
  const wobble = Math.sin(i * 1.7) * 0.55 + Math.sin(i * 0.61 + 1) * 0.35
  let s = drift + wobble
  for (const f of FLARES) {
    const a = Date.parse(f.start), b = Date.parse(f.end), t = Date.parse(d)
    if (t >= a && t <= b) {
      const k = (t - a) / Math.max(1, b - a)
      s = Math.max(s, f.peak - Math.abs(k - 0.3) * (f.peak - 4.2) * 1.15)
    }
  }
  return { d, s: Math.round(Math.min(9.6, Math.max(0.8, s)) * 10) / 10 }
})

export const CHART_EVENTS: ChartEvent[] = [
  { d: '2026-09-03', tone: 'change', label: 'Tracking starts' },
  { d: '2026-10-02', tone: 'ill', label: 'Brother: sore throat' },
  { d: '2026-11-02', tone: 'change', label: 'Protein at breakfast' },
  { d: '2026-11-17', tone: 'ill', label: 'Cold going around school' },
]

// ---- labs -----------------------------------------------------------------
export type Draw = { date: string; count: number; flagged: number; labs: string }
export const DRAWS: Draw[] = [
  { date: '2019-08-12', count: 8, flagged: 0, labs: 'CBC before ear tubes' },
  { date: '2023-01-09', count: 1, flagged: 1, labs: 'Rapid strep (positive)' },
  { date: '2024-08-20', count: 24, flagged: 4, labs: 'Pediatrician panel + strep antibodies' },
  { date: '2025-02-11', count: 14, flagged: 2, labs: 'Recheck after azithromycin' },
  { date: '2026-02-03', count: 18, flagged: 3, labs: 'After brother’s strep' },
  { date: '2026-07-15', count: 11, flagged: 1, labs: 'Summer recheck' },
]

export type TrendStatus = 'back_in_range' | 'now_out' | 'still_out'
export type Trend = { name: string; unit: string; lo: number; hi: number; yMax: number; status: TrendStatus; points: Array<{ date: string; v: number }>; note: string }
export const TRENDS: Trend[] = [
  { name: 'ASO (strep antibody)', yMax: 500, unit: 'IU/mL', lo: 0, hi: 200, status: 'back_in_range', note: 'Came down after the azithromycin and stayed down.', points: [{ date: '2024-08-20', v: 412 }, { date: '2025-02-11', v: 268 }, { date: '2026-07-15', v: 176 }] },
  { name: 'Vitamin D, 25-OH', yMax: 60, unit: 'ng/mL', lo: 30, hi: 100, status: 'back_in_range', note: 'Up from 18 since the drops started.', points: [{ date: '2024-08-20', v: 18 }, { date: '2025-02-11', v: 27 }, { date: '2026-07-15', v: 41 }] },
  { name: 'Anti-DNase B', yMax: 500, unit: 'U/mL', lo: 0, hi: 375, status: 'now_out', note: 'Rose after her brother’s strep. A second strep antibody, read on its own range.', points: [{ date: '2024-08-20', v: 120 }, { date: '2026-02-03', v: 395 }] },
  { name: 'Ferritin (iron stores)', yMax: 60, unit: 'ng/mL', lo: 20, hi: 200, status: 'still_out', note: 'Barely moving in two years on an iron supplement.', points: [{ date: '2024-08-20', v: 14 }, { date: '2025-02-11', v: 17 }, { date: '2026-07-15', v: 19 }] },
]

// ---- theories (exactly one leading) ---------------------------------------
export type Theory = { name: string; level: 'Leading' | 'Possible' | 'Less likely'; w: number; why: string; test: string; ifYes: string; ifNo: string }
export const THEORIES: Theory[] = [
  {
    name: 'Strep keeps coming back into the house',
    level: 'Leading', w: 100,
    why: 'Each of her three biggest flares followed an infection at home, and her second strep antibody rose after her brother’s strep.',
    test: 'Throat PCR swab for Wren and everyone at home, on the same day',
    ifYes: 'Treat whoever carries it, then re-swab. The flares have a source to close.',
    ifNo: 'Strep moves down the list and Mycoplasma moves up.',
  },
  {
    name: 'Mycoplasma was never checked',
    level: 'Possible', w: 62,
    why: 'A cough every winter, and azithromycin (which also covers Mycoplasma) helped more than amoxicillin did.',
    test: 'Mycoplasma IgM + IgG, with a PCR swab',
    ifYes: 'A second infection to sequence with her doctor.',
    ifNo: 'One less thing to wonder about.',
  },
  {
    name: 'Low iron and blood-sugar dips make every flare louder',
    level: 'Possible', w: 55,
    why: 'Ferritin has stayed low for two years, and the tracker shows the hard evenings come long after she last ate.',
    test: 'Ferritin + iron panel, and meal times in the tracker',
    ifYes: 'Not the cause, an amplifier. Easier to fix than most of the rest.',
    ifNo: 'Look elsewhere for why evenings are hardest.',
  },
  {
    name: 'The leaking rental is still driving it',
    level: 'Less likely', w: 28,
    why: 'Sleep got better after the move, but the flares kept following infections.',
    test: 'No test first. Revisit if the swabs and iron come back clean.',
    ifYes: '—',
    ifNo: '—',
  },
]

// ---- what's missing, and why (the source ledger) --------------------------
export type GapState = 'never' | 'ordered' | 'unread' | 'parent' | 'stale'
export const GAP_STATES: Record<GapState, { label: string; verb: string; color: string }> = {
  never: { label: 'Never done', verb: 'Order it', color: '#A3242F' },
  ordered: { label: 'Ordered, never resulted', verb: 'Chase the order, don’t re-order', color: '#B7791F' },
  unread: { label: 'Uploaded, not read yet', verb: 'We read the file', color: '#2B6CB0' },
  parent: { label: 'You told us, no page yet', verb: 'Get the page', color: '#6B46C1' },
  stale: { label: 'Done, but old', verb: 'Recheck on the next draw', color: '#2E6E70' },
}
export const GAPS: Array<{ what: string; state: GapState; detail: string }> = [
  { what: 'Strep throat PCR, Wren + household', state: 'never', detail: 'Only a rapid strep in 2023. Nobody at home has been swabbed.' },
  { what: 'Mycoplasma IgM / IgG / PCR', state: 'never', detail: 'Not in any file you uploaded.' },
  { what: 'IgG subclasses + pneumococcal titers', state: 'ordered', detail: 'On the February 2026 requisition, but no result came back. Call the lab first.' },
  { what: '2025 allergist letter', state: 'unread', detail: 'It’s a locked PDF. Try her birthday as the password and re-upload.' },
  { what: 'Zinc', state: 'parent', detail: 'You remember it was “low” at a naturopath last year. Real, but we won’t quote a number we haven’t seen.' },
  { what: 'CBC with differential', state: 'stale', detail: 'Last run August 2024.' },
]

// ---- tests to ask for ------------------------------------------------------
export type Test = { name: string; tier: 'Essential' | 'Recommended'; codes: string; icd: string; finding: string; changes: string; say: string }
export const TESTS: Test[] = [
  {
    name: 'Strep A throat PCR — Wren and everyone at home', tier: 'Essential',
    codes: 'Labcorp 180800 · CPT 87651', icd: 'Z20.818 · A49.1',
    finding: 'Flared within 48 hours of her brother’s strep (Jan 2026). Anti-DNase B rose to 395 that February.',
    changes: 'A positive in anyone at home explains why the flares keep re-lighting.',
    say: '“Her strep antibody went up after her brother had strep. I’d like a PCR swab for her and the household so we aren’t guessing.”',
  },
  {
    name: 'Mycoplasma IgM + IgG, with respiratory PCR', tier: 'Essential',
    codes: 'Labcorp 139845 · CPT 86738 ×2, 87581', icd: 'A49.3',
    finding: 'Winter cough every year; azithromycin helped more than amoxicillin.',
    changes: 'Names a second infection, or rules it out.',
    say: '“Azithromycin helped her and amoxicillin didn’t. I’d like to know whether Mycoplasma is part of this.”',
  },
  {
    name: 'Ferritin + iron + TIBC', tier: 'Essential',
    codes: 'CPT 82728, 83540, 83550', icd: 'E61.1 · D50.9',
    finding: 'Ferritin 14 → 17 → 19 over two years, on an iron supplement.',
    changes: 'If it’s still low, ask why the supplement isn’t absorbing.',
    say: '“She’s taken iron for two years and her ferritin has barely moved. Can we look at why?”',
  },
  {
    name: 'IgG subclasses + pneumococcal titers', tier: 'Recommended',
    codes: 'CPT 82787 ×4, 86317 ×23', icd: 'D80.3 · D89.9',
    finding: 'Ordered in February 2026 and never resulted. Chase it before ordering again.',
    changes: 'Shows whether her immune system makes enough antibody to clear infections.',
    say: '“This was ordered in February and never ran. Can we find the requisition and get it drawn?”',
  },
  {
    name: 'Plasma zinc + copper + ceruloplasmin', tier: 'Recommended',
    codes: 'CPT 84630, 82525, 82390', icd: 'E60 · E61.0',
    finding: 'A zinc result you remember as low, with no page yet.',
    changes: 'Zinc runs low in many kids with picky eating; it’s simple to correct.',
    say: '“A past zinc was low but I don’t have the report. Could we add it to the same draw?”',
  },
]

// ---- decision tree (starts from what you SEE) ------------------------------
export const TREE = {
  trunk: 'What you’re seeing this week',
  branches: [
    { see: 'A flare within 2–3 days of a sore throat or a sick sibling', do: 'Swab Wren and the household the same day. Bring the tracker chart.', then: 'Positive → treat with her doctor, re-swab after. Negative → ask about the Mycoplasma panel.' },
    { see: 'Meltdowns 3+ hours after eating, or right after sports', do: 'Protein at every meal and a snack before activity. Log meal times.', then: 'Not diabetes, and the A1c will probably be normal. The tracker is the test here.' },
    { see: 'A slow creep: more checking, more hand-washing, no illness', do: 'Look at her tonsils with a flashlight for stones or deep pockets. Check iron.', then: 'Bring what you see, and the last 30 nights, to her doctor.' },
    { see: 'A good stretch', do: 'Write down what changed this week, even small things.', then: 'What helped is data too. Minta looks for it across months.' },
  ],
}

export const STEPS = [
  'This week: swab Wren and everyone at home for strep (PCR)',
  'Call the lab about the February immune order before re-ordering',
  'Protein at breakfast and a snack before sports; log meal times',
  'Look at her tonsils and note what you see',
  'One blood draw, one stick: iron, Mycoplasma, zinc and copper, CBC',
  'Bring this page and the tracker chart to her doctor',
]

export const TRACK = [
  { k: 'Rage', scale: '0–10', tells: 'The flare signal' },
  { k: 'Checking / hand-washing', scale: '0–10', tells: 'Slow creep vs. a flare' },
  { k: 'Hours since she last ate, at the hardest moment', scale: 'hours', tells: 'Blood-sugar dips' },
  { k: 'Anyone sick at home?', scale: 'yes / no', tells: 'The strep re-light' },
  { k: 'Eye-blinking tic', scale: '0–10', tells: 'Whether it fades with the flare' },
]
