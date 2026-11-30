import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { browse, DEFAULT_FILTERS, insuranceLine } from '../directory/shared.ts'

// Rachel, 2026-11-30: parents rate PANS doctors with stars and comments, plus
// did they help, insurance and strengths. The directory list sorts and filters by them.

const sum = (avg, count, helpedPct, ins = {}) => ({
  count,
  avg,
  helped: { yes: 0, somewhat: 0, no: 0, answered: helpedPct == null ? 0 : 4, pct: helpedPct },
  insurance: { in_network: 0, some: 0, out_of_network: 0, answered: 1, ...ins },
  topStrengths: [],
})
const e = (slug, state, summary, telehealth = false) => ({ slug, name: slug, where: '', state, telehealth, specialties: '', summary })

const entries = [
  e('alpha', 'CO', sum(4.8, 5, 80, { out_of_network: 5 }), true),
  e('bravo', 'CO', sum(3.0, 2, 25, { in_network: 2 })),
  e('charlie', 'TX', null),
  e('delta', 'TX', sum(4.8, 9, 60, { some: 3 })),
]
const slugs = (f) => browse(entries, { ...DEFAULT_FILTERS, ...f }).map((x) => x.slug)

test('highest rated first, more reviews breaking ties, unrated last', () => {
  assert.deepEqual(slugs({}), ['delta', 'alpha', 'bravo', 'charlie'])
})

test('sort by helped and by number of reviews', () => {
  assert.deepEqual(slugs({ sort: 'helped' }), ['alpha', 'delta', 'bravo', 'charlie'])
  assert.deepEqual(slugs({ sort: 'reviews' }), ['delta', 'alpha', 'bravo', 'charlie'])
})

test('filters: state, stars, helped, insurance, telehealth', () => {
  assert.deepEqual(slugs({ state: 'TX' }), ['delta', 'charlie'])
  assert.deepEqual(slugs({ minStars: 4 }), ['delta', 'alpha'])
  assert.deepEqual(slugs({ helped: true }), ['delta', 'alpha'])
  assert.deepEqual(slugs({ insurance: 'in_network' }), ['bravo'])
  assert.deepEqual(slugs({ insurance: 'any_coverage' }), ['delta', 'bravo'])
  assert.deepEqual(slugs({ telehealth: true }), ['alpha'])
})

test('insurance mix reads plainly', () => {
  assert.equal(insuranceLine(sum(4, 3, 50, { in_network: 1, out_of_network: 2 })), 'In-network 1 · Out-of-network / cash 2')
  assert.equal(insuranceLine(null), null)
})

test('review pages never say "hope", and use American spelling', () => {
  for (const f of ['app/directory/_components/Reviews.tsx', 'app/directory/_components/RateBand.tsx', 'app/directory/rate/page.tsx', 'app/directory/review-policy/page.tsx']) {
    const src = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
    assert.ok(!/\bhope/i.test(src), f)
    assert.ok(!/\b(colour|behaviour|favour|organis|mould)/i.test(src), f)
  }
})
