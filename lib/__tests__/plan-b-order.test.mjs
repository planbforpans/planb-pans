import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PLAN_B_ORDER, POSITIONING, POSITIONING_LINE, POSITIONING_WHY, STEP_PAGES, CASE_REVIEW_TAB, checkOrder } from '../plan-b-order.ts'

// Rachel, 2026-11-30: "Skip step 4 and put the Case Review in a tab." The order is four steps, always
// (Tracker, Synthesis, Labs, Minta), and the Case Review is never one of them: it is its own nav tab.

test('the shared order has exactly four steps: Tracker, Synthesis, Labs, Minta', () => {
  assert.equal(PLAN_B_ORDER.length, 4)
  assert.deepEqual(PLAN_B_ORDER.map((s) => s.short), ['Tracker', 'Synthesis', 'Labs', 'Minta'])
  assert.deepEqual(STEP_PAGES, ['/daily-tracker', '/synthesis', '/labs', '/minta'])
})

test('the Case Review is not a step; it is its own tab', () => {
  for (const s of PLAN_B_ORDER) assert.doesNotMatch(`${s.title} ${s.short}`, /Case Review/)
  assert.ok(!STEP_PAGES.includes('/case-review'))
  assert.deepEqual(CASE_REVIEW_TAB, { label: 'Case Review', href: '/case-review' })
})

test('checkOrder rejects five steps, a Case Review step, or a drifted order', () => {
  const cr = { title: 'Case Review, if you want it', short: 'Case Review' }
  assert.throws(() => checkOrder([...PLAN_B_ORDER.slice(0, 3), cr, PLAN_B_ORDER[3]]))
  assert.throws(() => checkOrder([...PLAN_B_ORDER.slice(0, 3), cr]))
  assert.throws(() => checkOrder(PLAN_B_ORDER.slice(0, 3)))
  assert.throws(() => checkOrder([PLAN_B_ORDER[1], PLAN_B_ORDER[0], PLAN_B_ORDER[2], PLAN_B_ORDER[3]]))
  assert.doesNotThrow(() => checkOrder())
})

test('hand-written step pages: four steps, no "of 5", Case Review not a step', () => {
  const method = readFileSync(new URL('../../app/method/page.tsx', import.meta.url), 'utf8')
  const labels = [...method.matchAll(/^\s+label: '([^']+)'/gm)].map((m) => m[1])
  assert.equal(labels.length, 4)
  assert.ok(labels.every((l) => !/Case Review/.test(l)))
  const packages = readFileSync(new URL('../../app/packages/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(packages, /badge: 'Step 4'|Steps 3 and 4/, '/packages must not call the Case Review a step')
  const caseReview = readFileSync(new URL('../../app/case-review/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(caseReview, /\bn=\{\d\}/, '/case-review is a standalone page, not a numbered step')
  for (const f of ['app/page.tsx', 'app/_components/StepPage.tsx', 'app/_components/SiteNav.tsx', 'app/_components/SiteChrome.tsx', 'app/_components/PlanBTrack.tsx']) {
    const src = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
    assert.doesNotMatch(src, /of 5\b|five steps|Five stops|5 steps/i, `${f} still says five`)
  }
})

test('positioning: Rachel’s words, never "no research" without "almost"', () => {
  assert.equal(POSITIONING, 'When the protocols fail, this is your Plan B for PANS. Together, we find a way out.')
  assert.equal(POSITIONING_LINE, 'Some kids get stuck. We’re finding out why.')
  assert.match(POSITIONING_WHY, /almost no research/)
})
