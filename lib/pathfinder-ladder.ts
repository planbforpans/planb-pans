// The Pathfinder ladder (Rachel, 2026-11-30). Ranks count TOTAL nights logged,
// never a streak, so a missed night never takes anything away. Ranks are about
// participation, never outcomes. Beacon is separate: only the parent says so.
// Mirrors planb-app src/lib/pathfinder.ts (RANKS[].opens); change both together.

// Rachel, 2026-11-30: "Not sure days 7–90 should have titles." Titles only for
// Pathfinder (night 1), Mapmaker (1 year), Trailkeeper (2 years), Lighthouse
// (5 years) and Beacon (any time). Nights 3–90 are plain unlock milestones.

export const LADDER_LINE = 'Pathfinder → Mapmaker → Trailkeeper → Lighthouse, and Beacon when your child is doing much better.'

export const LADDER_HOW =
  'Your first night makes you a Pathfinder. Every night after unlocks more: a first look at your child’s trends at 3 nights, full analytics at 7, community analytics at 14, families like yours at 30. A year of nights makes you a Mapmaker; two years a Trailkeeper, five a Lighthouse. It counts total nights, so a missed night never takes anything away.'

export const LADDER_KEEP = 'It counts total nights, so a missed night never takes anything away.'

export const BEACON_LINE = 'Beacon is for when your child is doing much better. Only the parent says so; Plan B never declares recovery.'
export const BEACON_UNLOCK = 'When your child is doing much better, whether that’s month 2 or year 5: share your path and light the way for others. If you want, mentor new families or lead discussions.'
export const RANKS_NOT_RECOVERY = 'Ranks count nights tracked — not how fast your child gets better. Some families have been at this for years, and every night still counts.'

/** The titled ranks only. */
export const RUNGS = [
  { rank: 'Pathfinder', nights: 1, unlock: 'You’ve started. You’re on the map.' },
  { rank: 'Mapmaker', nights: 365, years: 1, unlock: 'Your year of nights helps map the way out. You’re invited to shape what we study next.' },
  { rank: 'Trailkeeper', nights: 730, years: 2, unlock: 'Your story shapes what Plan B studies.' },
  { rank: 'Lighthouse', nights: 1825, years: 5, unlock: 'For families who’ve carried this the longest: a letter from Rachel, and your initials in our research credits, if you want.' },
] as const

// Rewards families were already promised stay on the path: the free updated
// Synthesis every 90 days, with 40+ nights logged in that time (Rachel: "Updated
// Synthesis should come after 90 days"), and the Healing Bracelet at 90 nights.
export const PERK_UPDATE = { rank: 'A free updated Synthesis', nights: 90, every: 'Every 90 days', unlock: 'Every 90 days: a free updated Synthesis, when you’ve logged 40+ nights in that time. Rachel reviews it before you see it.' } as const
export const PERK_BRACELET = { title: 'Your Healing Bracelet', line: 'At 90 nights, mailed with a handwritten note from Rachel.' } as const

// The ONE path (Rachel, 2026-11-30: "But where do we see the tiers?"): titled ranks
// and the untitled unlocks between them, on a single ladder. Beacon closes it, at
// any time, when the parent says so.
export type PathStep = { nights: number; years?: number; every?: string; rank?: string; unlock: string; note?: string }
export const PATH: PathStep[] = [
  RUNGS[0],
  { nights: 3, unlock: 'A first look at your child’s trends.' },
  { nights: 7, unlock: 'Your child’s full analytics: what comes before flares, and what helps.' },
  { nights: 14, unlock: 'Community analytics: what’s moving families like yours.' },
  { nights: 30, unlock: 'Families like yours, and a monthly summary for the doctor.' },
  { nights: 90, every: 'Every 90 days', unlock: 'A free updated Synthesis.', note: 'log 40+ nights in that time' },
  { nights: 90, unlock: 'Your Healing Bracelet.' },
  RUNGS[1],
  RUNGS[2],
  RUNGS[3],
]
