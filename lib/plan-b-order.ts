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

// The homepage hero (Rachel, 2026-12-14: "It's all about Minta and getting the tests we want" and "troubleshooting
// with her"). HERO_HEAD is her proposed hero; HERO_LINE is the one supporting line: tonight's problem, worked through
// together. Minta is a PANS medical detective, never a doctor, an expert or an investigator.
export const HERO_HEAD = 'Talk to Minta tonight. She remembers everything about your child — and tells you exactly which tests to get, free.'
export const HERO_LINE = 'Bring her what’s hard right now: a meltdown, a new tic, a child who won’t eat, a flare after strep, what to ask the doctor. Troubleshoot it together, back and forth, any hour.'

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

// What's free and what isn't (Rachel, 2026-12-14). The tests sheet and the tracker are always free; Minta is free to start
// (a free allowance of messages, then families can buy credits: never say unlimited free Minta). Two paid things,
// always quiet, never a hard sell: a written Synthesis ($20; Rachel reviews every one before the family sees it, and the
// price covers what it costs to run) and a Case Review with Rachel ($600).
export const SYNTHESIS_PRICE = '$20'
export const CASE_REVIEW_PRICE = '$600'
export const MINTA_COST = 'Minta is free to start; the tests your child needs are always free.'
export const FREE_EXCEPT_ONE = 'Minta is free to start; the tests sheet and the tracker are always free. A written Synthesis is $20, reviewed by Rachel. A Case Review with Rachel is $600.'
// The one quiet line under the steps, everywhere the steps appear.
export const PAID_QUIET = {
  synthesis: { ask: 'Want it all written up?', say: 'A Synthesis is $20, reviewed by Rachel.', href: '/synthesis' },
  caseReview: { ask: 'Want Rachel on the case?', say: 'A Case Review is $600.', href: '/case-review' },
} as const

// The homepage Case Review band (Rachel, 2026-12-15: "we should make the case review more prominent"). Visible and
// calm, never a step and never a pop-up: it sits under the Plan B track, in place of the Case Review half of PAID_QUIET.
// Her voice, the price and the refund, one link to book, one to read more. No countdowns, no spot counts.
// Rachel, 2026-12-15: the button goes STRAIGHT to her Calendly booking ($600), through the app's /book-case-review
// redirect so the click is counted by source.
export const CASE_REVIEW_BAND = {
  kicker: 'Work with Rachel · Case Review',
  title: 'Want Rachel on the case?',
  quote: 'I read everything myself: the whole history, every lab, every note. Then I map who to see, and why.',
  detail: 'A medical detective on your child’s case: 90 minutes to 3 hours of Rachel’s own time, plus research.',
  price: CASE_REVIEW_PRICE,
  refund: 'refunded in full within 14 days if it isn’t worth it to you.',
  cta: 'Book a Case Review',
  href: 'https://app.planbforpans.com/book-case-review?source=website-home',
  more: 'What you get',
} as const

export const FIRST_PATTERN = 'Track 3 nights → a first look at your child’s trends; 7 → full analytics.'

export const RACHEL_EMAIL = 'mailto:rachel@planbforpans.com'
export const STUCK_LINE = 'Stuck, or want to turbocharge healing?'
export const STUCK_CTA = 'Reach out to Rachel'

// Rachel, 2026-12-01: "Make the paid case studies limited and by application. I offer the free ones for the podcast
// online." One application form for both: the free podcast Case Review, and a box to tick to be considered for a paid
// one ("It's just a box to tick. Case studies that are paid are $600."). No instant booking for the paid Case Review.
export const CASE_REVIEW_APPLY = '/case-review/apply'
export const FREE_CASE_REVIEW = CASE_REVIEW_APPLY

const APP = 'https://app.planbforpans.com'

// Every "Start free" / "Sign up free" on the website is the same app /signup link (so the Ads "Start free click"
// conversion still fires). After sign-up the app takes the parent straight to Minta; there is no intake form.
export const TRACKER_START = `${APP}/signup?next=/tracker`
export const SIGNUP_FREE = TRACKER_START

export type OrderStep = {
  title: string
  short: string
  tag: string
  line: string
  cta: string
  href: string
  also?: { cta: string; href: string }
}

// The five steps (Rachel, 2026-12-14): sign up, add labs, get the tests, troubleshoot with Minta, track. The paid
// Synthesis and the Case Review are never steps; they are one quiet line under the steps (PAID_QUIET).
export const PLAN_B_ORDER: OrderStep[] = [
  { title: 'Sign up free', short: 'Sign up', tag: 'Free · one minute', line: 'No intake form. You go straight to Minta.', cta: 'Sign up free', href: `${SIGNUP_FREE}&from=track-signup` },
  { title: 'Add any labs', short: 'Labs', tag: 'A phone photo is fine', line: 'Old or new, paper or portal. Snap a photo or upload the PDF. No labs yet? Start anyway.', cta: 'Add your labs', href: `${SIGNUP_FREE}&from=track-labs` },
  { title: 'Get the tests your child still needs', short: 'Tests', tag: 'Free · printable', line: 'What to ask for, with the code, where to get it, and why. One sheet to hand your doctor.', cta: 'Get your test list', href: `${SIGNUP_FREE}&from=track-tests` },
  { title: 'Troubleshoot with Minta', short: 'Minta', tag: 'Free to start · any hour', line: 'Tell her what’s hard right now and work through it together. She learns as you talk, and gets sharper every time.', cta: 'Talk to Minta', href: `${APP}/try` },
  { title: 'Track one minute a night', short: 'Track', tag: 'Free', line: 'One minute. Minta watches for what comes before the flares, and what helps.', cta: 'Start tracking', href: `${SIGNUP_FREE}&from=track-nightly` },
]

// The Case Review and the Synthesis are never steps. This fails the build (and lib/__tests__/plan-b-order.test.mjs) if
// the order drifts.
export const STEP_SHORTS = ['Sign up', 'Labs', 'Tests', 'Minta', 'Track'] as const
export function checkOrder(order: readonly { title: string; short?: string }[] = PLAN_B_ORDER): void {
  if (order.length !== STEP_SHORTS.length) throw new Error(`PLAN_B_ORDER must have exactly ${STEP_SHORTS.length} steps, has ${order.length}`)
  order.forEach((s, i) => {
    if (/Case Review|Synthesis/.test(s.title) || /Case Review|Synthesis/.test(s.short ?? '')) throw new Error(`The Case Review and the Synthesis are not steps: "${s.title}"`)
    if (s.short !== undefined && s.short !== STEP_SHORTS[i]) throw new Error(`PLAN_B_ORDER step ${i + 1} must be ${STEP_SHORTS[i]}, is "${s.short}"`)
  })
}
checkOrder()

// For pages served on another host (planbforautism.com): make site-relative links absolute.
export function absolute(href: string, origin = 'https://planbforpans.com'): string {
  return href.startsWith('/') ? `${origin}${href}` : href
}

// Each step's own page, in order. /minta and /daily-tracker keep their URLs; /tracker stays the straight-through link
// into the app (next.config.js).
export const STEP_PAGES: readonly string[] = ['/start', '/add-labs', '/labs', '/minta', '/daily-tracker']

// The Case Review's own top-nav tab: not numbered, right after the steps.
export const CASE_REVIEW_TAB = { label: 'Case Review', href: '/case-review' }

export const STEP_NAV = PLAN_B_ORDER.map((s, i) => ({ n: i + 1, label: s.short, href: STEP_PAGES[i] }))

// How the Case Review is pitched, everywhere (Rachel, 2026-11-30: "If you need a human hand, if you want to
// turbocharge healing, if you want to leave no stone unturned, book with me. Once AI catches up to the Case Review
// they will no longer be offered, but right now, it's still better."). Never undersell it, never a hard sell.
export const CASE_REVIEW_LEAD =
  'Want a human hand on your child’s case? Apply to work with Rachel — for when you want to turbocharge healing, leave no stone unturned, or have someone go through every record, lab and note with you.'
export const CASE_REVIEW_WHAT =
  'Rachel reads every record and lab herself and brings it together into the full picture: what’s going on, why, and a clear path forward.'
// Rachel, 2026-11-30: "Case reviews are limited and will eventually not be offered once AI catches up." Stated
// plainly, never as urgency: no spot counts, no timers.
export const CASE_REVIEW_LIMITED =
  'Case Reviews are limited and by application — Rachel reads each one herself. When AI catches up, we’ll stop offering them, and everything we learn goes into Minta.'
export const CASE_REVIEW_HONEST =
  'AI is getting close. It isn’t there yet. When you want the most accurate read on your child’s case, a Case Review with Rachel is still the better choice.'
