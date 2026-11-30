// The Pathfinder ladder (Rachel, 2026-11-30). Ranks count TOTAL nights logged,
// never a streak, so a missed night never takes anything away. Ranks are about
// participation, never outcomes. Beacon is separate: only the parent says so.
// Mirrors planb-app src/lib/pathfinder.ts (RANKS[].opens); change both together.

export const LADDER_LINE = 'Pathfinder → Scout → Navigator → Guide → Mapmaker, and Beacon when your child is doing much better.'

export const LADDER_HOW =
  'Every night you log moves your family up the Pathfinder ladder: 1 night makes you a Pathfinder, 7 a Scout, 30 a Navigator, 90 a Guide, 365 a Mapmaker. It counts total nights, so a missed night never takes anything away.'

export const LADDER_KEEP = 'It counts total nights, so a missed night never takes anything away.'

export const BEACON_LINE = 'Beacon is for when your child is doing much better. Only the parent says so; Plan B never declares recovery.'

export const RUNGS = [
  { rank: 'Pathfinder', nights: 1, unlock: 'Your place in the community, with families walking the same road.' },
  { rank: 'Scout', nights: 7, unlock: 'Your child’s first pattern: what moves together on the rough days.' },
  { rank: 'Navigator', nights: 30, unlock: 'A monthly “What changed” summary for the doctor, and what families like yours are learning.' },
  { rank: 'Guide', nights: 90, unlock: 'Your Healing Bracelet, mailed with a handwritten note from Rachel. A Guide badge in the community, and, if you like, helping newer families find their footing.' },
  { rank: 'Mapmaker', nights: 365, unlock: 'Credit by initial in our research notes, and a say in what we study next, if you want them.' },
] as const

// Rewards families were already promised stay, as perks on the ladder (2026-11-30):
// the free updated Synthesis at 40 nights in 90 days (between Navigator and
// Guide), and the Healing Bracelet at Guide (90 nights).
export const PERK_UPDATE = { rank: 'A free updated Synthesis', nights: 40, unlock: 'At 40 nights (in 90 days): a free updated Synthesis, every 3 months. Rachel reviews it before you see it.' } as const
export const PERK_BRACELET = { title: 'Your Healing Bracelet', line: 'At Guide (90 nights), mailed with a handwritten note from Rachel.' } as const
/** The ranks with the free-update perk in its place between Navigator and Guide. */
export const LADDER_WITH_PERKS = [...RUNGS.slice(0, 3), PERK_UPDATE, ...RUNGS.slice(3)]
