// The one thesis, the one mission line and the ONE order of how families use Plan B
// (Rachel, 2026-11-29: "STREAMLINED is the name of the game"). Every step list on the site
// reads from here: PlanBTrack (home, /start, /method, condition pages), the autism site's
// "Start here", /why-track. Change the order here and it changes everywhere.

export const THESIS =
  'We think PANS, PANDAS, autism, ADHD, tics and ARFID are often an immune system flare. Find what’s driving it, calm it, and track what moves. Together we get out.'

export const MISSION = 'Together we get out.'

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
  { title: 'Case Review, if you want it', tag: 'Rachel, birth to now', line: 'Rachel goes through your child’s whole record herself.', cta: 'What a Case Review is', href: '/case-review', also: { cta: 'Or apply for the free Case Review of the week', href: FREE_CASE_REVIEW } },
  { title: 'Keep troubleshooting with Minta and tracking until you’re out', tag: 'Together', line: 'Track every night, add new labs as they come in, and ask Minta when you’re stumped.', cta: 'Ask Minta', href: `${APP}/try` },
]

// For pages served on another host (planbforautism.com): make site-relative links absolute.
export function absolute(href: string, origin = 'https://planbforpans.com'): string {
  return href.startsWith('/') ? `${origin}${href}` : href
}
