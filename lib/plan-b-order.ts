// The one thesis, the one mission line and the ONE order of how families use Plan B
// (Rachel, 2026-11-29: "STREAMLINED is the name of the game"). Every step list on the site
// reads from here: PlanBTrack (home, /start, /method, condition pages), the autism site's
// "Start here", /why-track. Change the order here and it changes everywhere.

// Plan B's positioning (Rachel, 2026-11-30): "What we are saying isn't anything new. It's just that when kids
// get stuck, there's no research as to why and how to get them out." POSITIONING leads everywhere; where only one
// line fits, use POSITIONING alone. POSITIONING_LINE is the smaller line beneath it when space allows.
export const POSITIONING =
  'When kids get stuck, there’s no research on why, or how to get them out. Plan B is where we figure it out, together.'

export const POSITIONING_LINE = 'Track your child. Read every lab. Find what’s driving it. Together we get out.'

export const THESIS = `${POSITIONING} ${POSITIONING_LINE}`

// "What we've seen so far": supporting, never the headline. Only on /method and /why-track.
export const SEEN_SO_FAR_LABEL = 'What we’ve seen so far'

export const SEEN_HEADLINE =
  'Behind PANS, PANDAS, OCD, autism, ADHD, tics and ARFID, we keep finding the same thing in many kids: an infection the body hasn’t cleared, and an immune system stuck fighting it.'

export const SEEN_LINE =
  'We think it often starts with an infection, like strep, mycoplasma, Lyme or mold, that sets off the immune system. Find it, calm it, and track what moves. Together we get out.'

export const MISSION = 'Together we get out.'

// Rachel, 2026-11-30: the Case Review is the one paid service; Minta is pay-only-for-your-own-usage. Say it plainly
// wherever tools or prices are listed (homepage showcase, /start, /packages).
export const FREE_EXCEPT_ONE = 'Everything here is free, except a Case Review with Rachel — and Minta, where you pay only for your own usage.'

export const FIRST_PATTERN = 'Track 7 nights → your child’s first pattern.'

export const RACHEL_EMAIL = 'mailto:rachel@planbforpans.com'
export const STUCK_LINE = 'Stuck, or want to turbocharge healing?'
export const STUCK_CTA = 'Reach out to Rachel'

export const FREE_CASE_REVIEW = '/case-review/free'

const APP = 'https://app.planbforpans.com'

export type OrderStep = {
  title: string
  tag: string
  line: string
  cta: string
  href: string
  also?: { cta: string; href: string }
}

export const PLAN_B_ORDER: OrderStep[] = [
  { title: 'The Tracker', tag: 'Free', line: `One minute a night. Behaviors are symptoms. ${FIRST_PATTERN}`, cta: 'Start tracking', href: '/get-app' },
  { title: 'Your free Synthesis', tag: 'Free', line: 'Upload your child’s labs and records. Minta reads them all together and writes what she sees.', cta: 'Upload labs', href: `${APP}/signup` },
  { title: 'Additional labs', tag: 'Codes + reasons', line: 'Order the missing tests. Each comes with its code, why it matters, and where to get it.', cta: 'See a sample', href: '/sample-synthesis' },
  { title: 'Case Review, if you want it', tag: 'Rachel, birth to now', line: 'Rachel goes through your child’s whole record herself.', cta: 'What a Case Review is', href: '/case-review' },
  { title: 'Keep troubleshooting with Minta and tracking until you’re out', tag: 'Together', line: 'Track every night, add new labs as they come in, and ask Minta when you’re stumped.', cta: 'Ask Minta', href: `${APP}/try` },
]

// For pages served on another host (planbforautism.com): make site-relative links absolute.
export function absolute(href: string, origin = 'https://planbforpans.com'): string {
  return href.startsWith('/') ? `${origin}${href}` : href
}
