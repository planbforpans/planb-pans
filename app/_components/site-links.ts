// Shared external links for the site.
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  TODO: swap CALENDLY_URL to the real booking link when the scheduler   │
// │  is live. Every "Book a consult" / "Talk to Rachel" CTA — including     │
// │  the header button — reads from this ONE constant. The header button   │
// │  is hidden while this is '#', and appears site-wide the moment it's a   │
// │  real URL.                                                              │
// └──────────────────────────────────────────────────────────────────────┘
// Every "Book a consult" / "Talk to Rachel" CTA site-wide reads from this one
// constant, including the header button. Since 2026-12-01 the Case Review is
// by application (no instant booking), so this points at /case-review/apply.
// A first contact should always be the Case Review, never a generic call. The $100 follow-up hour is only offered from /packages, below
// the Case Review, and only to families who have already had one.
export const CALENDLY_URL: string = '/case-review/apply'

// The extras (Rachel, 2026-11-30: "Everything else is extra"): reachable from More and the footer, never competing
// with the five steps and the Case Review tab in the top nav. Field Guide moved here ("not totally necessary. Put it on the bottom.").
export const COMMUNITY = 'https://app.planbforpans.com/community'

export const MORE: { t: string; href: string }[] = [
  { t: 'Pricing', href: '/pricing' },
  { t: 'The Synthesis ($20)', href: '/synthesis' },
  { t: 'The Plan B Method', href: '/method' },
  { t: 'Podcast', href: '/podcast' },
  { t: 'About', href: '/about' },
  { t: 'Field Guide', href: '/learn' },
  { t: 'Practitioner directory', href: '/directory' },
  { t: 'Research', href: '/research' },
  { t: 'The Unheard Trees', href: '/unheard-trees' },
  { t: 'What we’re learning', href: '/together' },
  { t: 'Weekly updates', href: '/together/updates' },
  { t: 'Field notes', href: '/learning' },
]
