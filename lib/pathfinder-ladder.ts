// The Pathfinder ladder (Rachel, 2026-11-30). Ranks count TOTAL nights logged,
// never a streak, so a missed night never takes anything away. Ranks are about
// participation, never outcomes. Beacon is separate: only the parent says so.
// Mirrors planb-app src/lib/pathfinder.ts (RANKS[].opens); change both together.

export const LADDER_LINE = 'Pathfinder → Scout → Navigator → Guide → Mapmaker → Trailkeeper → Lighthouse, and Beacon when your child is doing much better.'

export const LADDER_HOW =
  'Every night you log moves your family up the Pathfinder ladder: 1 night makes you a Pathfinder, 7 a Scout, 30 a Navigator, 90 a Guide, 365 a Mapmaker; two years makes you a Trailkeeper, five a Lighthouse. It counts total nights, so a missed night never takes anything away.'

export const LADDER_KEEP = 'It counts total nights, so a missed night never takes anything away.'

export const BEACON_LINE = 'Beacon is for when your child is doing much better. Only the parent says so; Plan B never declares recovery.'
export const BEACON_UNLOCK = 'When your child is doing much better, whether that’s month 2 or year 5: share your path and light the way for others. If you want, mentor new families or lead discussions.'
export const RANKS_NOT_RECOVERY = 'Ranks count nights tracked — not how fast your child gets better. Some families have been at this for years, and every night still counts.'

export const RUNGS = [
  { rank: 'Pathfinder', nights: 1, unlock: 'You’ve started. You’re on the map.' },
  { rank: 'Scout', nights: 7, unlock: 'Your child’s full analytics: what comes before flares, and what helps.' },
  { rank: 'Navigator', nights: 30, unlock: 'Families like yours, and a monthly summary for the doctor.' },
  { rank: 'Guide', nights: 90, unlock: 'Your Healing Bracelet, and deeper analytics.' },
  { rank: 'Mapmaker', nights: 365, unlock: 'Your year of nights helps map the way out. You’re invited to shape what we study next.' },
  { rank: 'Trailkeeper', nights: 730, years: 2, unlock: 'Your story shapes what Plan B studies.' },
  { rank: 'Lighthouse', nights: 1825, years: 5, unlock: 'For families who’ve carried this the longest: a letter from Rachel, and your initials in our research credits, if you want.' },
] as const

// Rewards families were already promised stay, as perks on the ladder (2026-11-30):
// the free updated Synthesis at 40 nights in 90 days (between Navigator and
// Guide), and the Healing Bracelet at Guide (90 nights).
export const PERK_UPDATE = { rank: 'A free updated Synthesis', nights: 40, unlock: 'At 40 nights (in 90 days): a free updated Synthesis, every 3 months. Rachel reviews it before you see it.' } as const
export const PERK_BRACELET = { title: 'Your Healing Bracelet', line: 'At Guide (90 nights), mailed with a handwritten note from Rachel.' } as const
/** The ranks with the free-update perk in its place between Navigator and Guide. */
export const LADDER_WITH_PERKS = [...RUNGS.slice(0, 3), PERK_UPDATE, ...RUNGS.slice(3)]

// The ONE path (Rachel, 2026-11-30: "But where do we see the tiers?"): ranks and
// the unlocks between them on a single ladder. Rank rows carry `rank`; the rest
// are unlocks between ranks. Beacon closes it, at any time, when the parent says so.
export type PathStep = { nights: number; years?: number; rank?: string; unlock: string; note?: string }
export const PATH: PathStep[] = [
  RUNGS[0],
  { nights: 3, unlock: 'A first look at your child’s trends.' },
  RUNGS[1],
  { nights: 14, unlock: 'Community analytics: what’s moving families like yours.' },
  RUNGS[2],
  { nights: 40, unlock: 'A free updated Synthesis.', note: 'in 90 days' },
  RUNGS[3],
  RUNGS[4],
  RUNGS[5],
  RUNGS[6],
]
