// SAMPLE ONLY. Made-up numbers for /together?demo=1 (Rachel, 2026-11-30: "Can
// you do a fake tracker map?"), a picture of what the Pathfinders map will look
// like once many families track, for pitches, the podcast and grant decks.
// Nothing here comes from a family. Every state's count is its share of the US
// population (2020 Census, thousands) with a fixed wobble so it does not look
// mechanical. It must never be shown without the SAMPLE banner and watermark.

export const SAMPLE_LABEL = 'SAMPLE — illustration, not real data'

export const SAMPLE_PATHFINDERS = 2400
export const SAMPLE_TONIGHT = 312
export const SAMPLE_THIS_WEEK = 1186
export const SAMPLE_NIGHTS = 58640
export const SAMPLE_UNKNOWN = 52
export const SAMPLE_ABROAD: Array<{ code: string; name: string; families: number }> = [
  { code: 'CA', name: 'Canada', families: 38 },
  { code: 'UK', name: 'United Kingdom', families: 17 },
  { code: 'AU', name: 'Australia', families: 10 },
  { code: 'IE', name: 'Ireland', families: 6 },
]

// 46 states: every state but AK, ND, VT and WY (and no DC or PR).
const POP: Array<[string, string, number]> = [
  ['CA', 'California', 39538], ['TX', 'Texas', 29146], ['FL', 'Florida', 21538], ['NY', 'New York', 20201], ['PA', 'Pennsylvania', 13003],
  ['IL', 'Illinois', 12812], ['OH', 'Ohio', 11799], ['GA', 'Georgia', 10712], ['NC', 'North Carolina', 10439], ['MI', 'Michigan', 10077],
  ['NJ', 'New Jersey', 9289], ['VA', 'Virginia', 8631], ['WA', 'Washington', 7705], ['AZ', 'Arizona', 7152], ['MA', 'Massachusetts', 7030],
  ['TN', 'Tennessee', 6911], ['IN', 'Indiana', 6786], ['MD', 'Maryland', 6177], ['MO', 'Missouri', 6155], ['WI', 'Wisconsin', 5894],
  ['CO', 'Colorado', 5774], ['MN', 'Minnesota', 5706], ['SC', 'South Carolina', 5119], ['AL', 'Alabama', 5024], ['LA', 'Louisiana', 4658],
  ['KY', 'Kentucky', 4506], ['OR', 'Oregon', 4237], ['OK', 'Oklahoma', 3959], ['CT', 'Connecticut', 3606], ['UT', 'Utah', 3272],
  ['IA', 'Iowa', 3190], ['NV', 'Nevada', 3105], ['AR', 'Arkansas', 3012], ['MS', 'Mississippi', 2961], ['KS', 'Kansas', 2938],
  ['NM', 'New Mexico', 2118], ['NE', 'Nebraska', 1962], ['ID', 'Idaho', 1839], ['WV', 'West Virginia', 1794], ['HI', 'Hawaii', 1455],
  ['NH', 'New Hampshire', 1377], ['ME', 'Maine', 1362], ['RI', 'Rhode Island', 1097], ['MT', 'Montana', 1084], ['DE', 'Delaware', 990],
  ['SD', 'South Dakota', 887],
]

export type SampleState = { code: string; name: string; families: number; week: number; tonight: number }

// Share `total` across weights; largest remainder so the parts add up exactly.
function share(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0)
  const raw = weights.map((w) => (w / sum) * total)
  const out = raw.map(Math.floor)
  let left = total - out.reduce((a, b) => a + b, 0)
  const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0])
  for (let k = 0; left > 0; k++, left--) out[order[k % order.length][1]]++
  return out
}

// A fixed wobble between 0.82 and 1.22, the same on every load.
const wobble = (i: number) => 0.82 + (((i * 37 + 11) % 41) / 40) * 0.4

const abroadTotal = SAMPLE_ABROAD.reduce((a, c) => a + c.families, 0)
const weights = POP.map(([, , p], i) => p * wobble(i))
const all = share(SAMPLE_PATHFINDERS - SAMPLE_UNKNOWN - abroadTotal, weights)
const week = share(SAMPLE_THIS_WEEK - 31, weights)
const tonight = share(SAMPLE_TONIGHT - 9, weights)

export const SAMPLE_STATES: SampleState[] = POP.map(([code, name], i) => ({ code, name, families: all[i], week: week[i], tonight: tonight[i] }))
  .sort((a, b) => b.families - a.families)

export const SAMPLE_STATES_COUNT = SAMPLE_STATES.length

// The twinkling-dot look: one small dot per ~4 Pathfinders, scattered inside a
// state's tile (40 x 40, below the state code). Same spots on every load.
export function sampleDots(code: string, families: number): Array<[number, number, number]> {
  let seed = [...code].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7)
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
  const n = Math.max(2, Math.min(64, Math.round(families / 4)))
  return Array.from({ length: n }, () => [4 + rnd() * 32, 15 + rnd() * 21, rnd()] as [number, number, number])
}
