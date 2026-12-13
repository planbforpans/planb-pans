// The one thesis, the one mission line and the ONE order of how families use Plan B
// (Rachel, 2026-11-29: "STREAMLINED is the name of the game"). Every step list on the site
// reads from here: PlanBTrack (home, /start, /method, condition pages), the autism site's
// "Start here", /why-track. Change the order here and it changes everywhere.

// Plan B's positioning (Rachel, 2026-11-30, her own words): the headline plays on the name. POSITIONING leads
// everywhere; POSITIONING_LINE is the one supporting line beneath it. POSITIONING_WHY is the longer explanation,
// used at most once per page where a second line fits ("almost no research", never "no research").
export const POSITIONING = 'When the protocols fail, this is your Plan B for PANS. Together, we find a way out.'

export const POSITIONING_LINE = 'Some kids get stuck. We’re finding out why.'

export const POSITIONING_WHY =
  'There’s almost no research on why kids get stuck, or how they get out. Every family who tracks helps us find out.'

export const THESIS = `${POSITIONING} ${POSITIONING_LINE}`

// The homepage hero's one line (2026-12-11): what Plan B is, in plain words. Minta's own introduction comes right
// after it (MEET_MINTA), so the hero doesn't repeat her lines.
export const HERO_LINE = 'A free nonprofit for PANS, PANDAS and autism families. We help you find what’s driving your child’s symptoms, one step at a time.'

// Meet Minta (Rachel, 2026-12-11, her exact words). Minta is introduced BEFORE anything she does, everywhere a parent
// first meets Plan B ("no one knows who minta is"). "Built on everything we've learned", never "trained on". She is
// never a doctor or an expert; "detective" is fine. notAlone is verbatim.
export const MEET_MINTA = {
  head: 'Meet Minta.',
  who: 'Plan B’s AI, built on everything we’ve learned about PANS, PANDAS and autism. She’s named for Araminta “Minta” Ross, the girl who became Harriet Tubman.',
  does: 'Minta keeps track of everything for you: your child’s behaviors, the infections we suspect, the tests still missing, and how it all changes, day to day and over the years.',
  ask: 'Ask her anything, anytime. She’s your child’s detective, up at 3 AM when you’re trying to figure it out.',
  notAlone: 'You’re not alone anymore.',
} as const

// "What we've seen so far": supporting, never the headline. Only on /method and /why-track.
export const SEEN_SO_FAR_LABEL = 'What we’ve seen so far'

export const SEEN_HEADLINE =
  'Behind PANS, PANDAS, OCD, autism, ADHD, tics and ARFID, we keep finding the same thing in many kids: an infection the body hasn’t cleared, and an immune system stuck fighting it.'

export const SEEN_LINE =
  'We think it often starts with an infection, like strep, mycoplasma, Lyme or mold, that sets off the immune system. Find it, calm it, and track what moves. Together we get out.'

export const MISSION = 'Together we get out.'

// Rachel, 2026-12-01: "Take out 'Book a Lab Review'." The tools are free; Rachel's Case Review ($600, by application)
// is the human read (Lab Reviews are booked only after a private Case Review, inside the app); Minta is pay-only-for-your-own-usage. Say it plainly wherever tools or prices are listed
// (homepage showcase, /start, /packages).
export const FREE_EXCEPT_ONE = 'The tools are free. Rachel’s Case Review is there when you want a human read — and Minta, where you pay only for your own usage.'

export const FIRST_PATTERN = 'Track 3 nights → a first look at your child’s trends; 7 → full analytics.'

export const RACHEL_EMAIL = 'mailto:rachel@planbforpans.com'
export const STUCK_LINE = 'Stuck, or want to turbocharge healing?'
export const STUCK_CTA = 'Reach out to Rachel'

// Rachel, 2026-12-01: "Make the paid case studies limited and by application. I offer the free ones for the podcast
// online." One application form for both: the free podcast Case Review, and a box to tick to be considered for a paid
// one ("It's just a box to tick. Case studies that are paid are $600."). No instant booking for the paid Case Review.
export const CASE_REVIEW_APPLY = '/case-review/apply'
export const FREE_CASE_REVIEW = CASE_REVIEW_APPLY
export const CASE_REVIEW_PRICE = 'By application'

const APP = 'https://app.planbforpans.com'

// Every "Start free" on the website starts at step 1, telling Minta about tonight (sign up, then straight to the tracker),
// never at step 2. It is an app /signup link, so the Ads "Start free click" conversion still fires.
export const TRACKER_START = `${APP}/signup?next=/tracker`

export type OrderStep = {
  title: string
  short: string
  tag: string
  line: string
  cta: string
  href: string
  also?: { cta: string; href: string }
}

export const PLAN_B_ORDER: OrderStep[] = [
  { title: 'Tell Minta about your day', short: 'Minta', tag: 'Free', line: 'Type it, say it, or let her call you. She keeps track of everything. No charts to fill out.', cta: 'Start with Minta', href: '/get-app' },
  { title: 'Your free Synthesis', short: 'Synthesis', tag: 'Free', line: 'Upload your child’s labs and records. Minta reads them all together and writes what she sees.', cta: 'Upload labs', href: `${APP}/signup` },
  { title: 'Get the labs done', short: 'Labs', tag: 'Codes + reasons', line: 'Get every test from your Synthesis done and uploaded, so we see the full picture of what’s going on.', cta: 'See a sample', href: '/sample-synthesis' },
  { title: 'Minta’s working hypothesis', short: 'Hypothesis', tag: 'Updated as you go', line: 'What we think is driving it, what to test next, and what to watch tonight. It changes as new labs and nights come in.', cta: 'Ask Minta', href: `${APP}/try` },
]

// Rachel, 2026-11-30: "Skip step 4 and put the Case Review in a tab." 2026-12-11: "minta is the tracker means nothing
// to people", "no one knows who minta is": Minta is introduced first (Meet Minta), and tracking IS talking to her, so the
// order is Minta, Synthesis, Labs, Hypothesis (Minta's working hypothesis). The Case Review is never one of them; it has its own top-nav tab (CASE_REVIEW_TAB). This fails
// the build (and lib/__tests__/plan-b-order.test.mjs) if the order drifts.
export const STEP_SHORTS = ['Minta', 'Synthesis', 'Labs', 'Hypothesis'] as const
export function checkOrder(order: readonly { title: string; short?: string }[] = PLAN_B_ORDER): void {
  if (order.length !== STEP_SHORTS.length) throw new Error(`PLAN_B_ORDER must have exactly ${STEP_SHORTS.length} steps, has ${order.length}`)
  order.forEach((s, i) => {
    if (/Case Review/.test(s.title) || /Case Review/.test(s.short ?? '')) throw new Error(`The Case Review is a tab, not a step: "${s.title}"`)
    if (s.short !== undefined && s.short !== STEP_SHORTS[i]) throw new Error(`PLAN_B_ORDER step ${i + 1} must be ${STEP_SHORTS[i]}, is "${s.short}"`)
  })
}
checkOrder()

// For pages served on another host (planbforautism.com): make site-relative links absolute.
export function absolute(href: string, origin = 'https://planbforpans.com'): string {
  return href.startsWith('/') ? `${origin}${href}` : href
}

// Each step's own page (Rachel, 2026-11-30: "We want parents to fully understand how the steps work.
// Everything else is extra."). The top nav is these four, numbered, in this order, then the Case Review tab; every
// step page links to the one before and after it (Labs -> Hypothesis, never through the Case Review). /tracker stays the
// straight-through link into the app, so step 1 (telling Minta about your day) lives at /daily-tracker, and step 4
// (Minta's working hypothesis) at /minta, so the URLs people already have keep working.
export const STEP_PAGES: readonly string[] = ['/daily-tracker', '/synthesis', '/labs', '/minta']

// The Case Review's own top-nav tab: not numbered, right after the steps.
export const CASE_REVIEW_TAB = { label: 'Case Review', href: '/case-review' }

export const STEP_NAV = PLAN_B_ORDER.map((s, i) => ({ n: i + 1, label: s.short, href: STEP_PAGES[i] }))

// How the Case Review is pitched, everywhere (Rachel, 2026-11-30: "If you need a human hand, if you want to
// turbocharge healing, if you want to leave no stone unturned, book with me. Once AI catches up to the Case Review
// they will no longer be offered, but right now, it's still better."). Never undersell it, never a hard sell.
export const CASE_REVIEW_LEAD =
  'Want a human hand on your child’s case? Apply to work with Rachel — for when you want to turbocharge healing, leave no stone unturned, or have someone go through every record, lab and note with you.'
export const CASE_REVIEW_WHAT =
  'Rachel brings your Synthesis and every lab together into the full picture: what’s going on, why, and a clear path forward.'
// Rachel, 2026-11-30: "Case reviews are limited and will eventually not be offered once AI catches up." Stated
// plainly, never as urgency: no spot counts, no timers.
export const CASE_REVIEW_LIMITED =
  'Case Reviews are limited and by application — Rachel reads each one herself. When AI catches up, we’ll stop offering them, and everything we learn goes into the free Synthesis.'
export const CASE_REVIEW_HONEST =
  'AI is getting close. It isn’t there yet. When you want the most accurate read on your child’s case, a Case Review with Rachel is still the better choice.'
