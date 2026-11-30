// The Pathfinder ladder, final (Rachel, 2026-11-30: "I don't think we need a new name until kids are getting
// better. We see that in the logs… give the name as symptoms get better.") Two simple parts:
//   1. What unlocks as you track: time-based unlocks, counted in TOTAL nights (never a streak), no titles.
//   2. Names you earn as nights get better: Pathfinder, Trailblazer, Beacon, read from the child's own logs.
//      Names never go backward; a flare never removes one. Per child. Never "cured"/"recovered".
// Years of nights are quiet anniversaries, not titles.
// Mirrors planb-app src/lib/pathfinder.ts; change both together.

export const NAMES_LINE = 'Your name changes when your child’s nights get better — never because of a calendar. Every night still counts.'

export const NAMES = [
  { name: 'Pathfinder', when: 'From night 1', line: 'Everyone, from your first night, for as long as it takes.' },
  { name: 'Trailblazer', when: 'As nights get better', line: 'When your child’s logs show steady improvement: eight weeks clearly better than where you started.' },
  { name: 'Beacon', when: 'Mostly calm nights', line: 'When the logs show eight weeks of mostly calm nights, or any time you say your child is doing much better. Share your path, if you want.' },
] as const

export const LADDER_LINE = 'Pathfinder from your first night. Trailblazer as your child’s nights get better. Beacon when they’re mostly calm.'

export const LADDER_HOW =
  'Every night unlocks more: a first look at your child’s trends at 3 nights, full analytics at 7, community analytics at 14, families like yours at 30, your Healing Bracelet at 90. It counts total nights, so a missed night never takes anything away.'

export const LADDER_KEEP = 'It counts total nights, so a missed night never takes anything away.'

export const BEACON_LINE = 'Beacon comes when your child’s logs show eight weeks of mostly calm nights, or any time you say your child is doing much better. Plan B never declares recovery.'

// Rewards families were already promised stay on the path: the free updated Synthesis every 90 days (40+ nights
// logged in that time) and the Healing Bracelet at 90 nights.
export const PERK_UPDATE = { title: 'A free updated Synthesis', every: 'Every 90 days', line: 'Every 90 days, when you’ve logged 40+ nights in that time. Rachel reviews it before you see it.' } as const
export const PERK_BRACELET = { title: 'Your Healing Bracelet', line: 'At 90 nights, mailed with a handwritten note from Rachel.' } as const

export type Unlock = { nights: number; every?: string; unlock: string; note?: string }
export const UNLOCKS: Unlock[] = [
  { nights: 1, unlock: 'You’re on the map.' },
  { nights: 3, unlock: 'A first look at your child’s trends.' },
  { nights: 7, unlock: 'Your child’s full analytics: what comes before flares, and what helps.' },
  { nights: 14, unlock: 'Community analytics: what’s moving families like yours — open while you keep tracking.' },
  { nights: 30, unlock: 'Families like yours, and a monthly summary for the doctor.' },
  { nights: 90, unlock: 'Your Healing Bracelet.' },
  { nights: 90, every: PERK_UPDATE.every, unlock: 'A free updated Synthesis.', note: '40+ nights in that time' },
]

// Rachel: community analytics stay open only while a family keeps tracking (no log for 2 weeks pauses them;
// 7 nights reopens them). The child's own analytics never close.
export const COMMUNITY_PAUSE =
  'Pause for two weeks and community analytics pause too; track a week to reopen them. Your child’s own analytics are always yours.'

export const ANNIVERSARIES =
  'At 1, 2 and 5 years of nights, a quiet thank-you. At 5 years, a letter from Rachel and your initials in our research credits, if you want.'
