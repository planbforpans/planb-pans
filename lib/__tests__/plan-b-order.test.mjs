import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PLAN_B_ORDER, POSITIONING, POSITIONING_LINE, POSITIONING_WHY, checkOrder } from '../plan-b-order.ts'

// Rachel, 2026-11-30: "Also it skips the Case Review sometimes." The order is five steps, always,
// and step 4 is always the Case Review, wherever the order appears.

test('the shared order has exactly five steps, Case Review fourth', () => {
  assert.equal(PLAN_B_ORDER.length, 5)
  assert.deepEqual(PLAN_B_ORDER.map((s) => s.short), ['Tracker', 'Synthesis', 'Labs', 'Case Review', 'Minta'])
  assert.match(PLAN_B_ORDER[3].title, /^Case Review, if you want it$/)
  assert.doesNotMatch(PLAN_B_ORDER[3].line + PLAN_B_ORDER[3].cta, /\$\d/, 'the Case Review step stays quiet: no price')
})

test('checkOrder rejects a four-step order or a missing Case Review', () => {
  assert.throws(() => checkOrder(PLAN_B_ORDER.filter((_, i) => i !== 3)))
  assert.throws(() => checkOrder([...PLAN_B_ORDER.slice(0, 3), PLAN_B_ORDER[4], PLAN_B_ORDER[4]]))
})

test('hand-written five-step pages keep the Case Review as step 4', () => {
  const method = readFileSync(new URL('../../app/method/page.tsx', import.meta.url), 'utf8')
  const labels = [...method.matchAll(/^\s+label: '([^']+)'/gm)].map((m) => m[1])
  assert.equal(labels.length, 5)
  assert.match(labels[3], /^Case Review/)
  const packages = readFileSync(new URL('../../app/packages/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(packages, /Step 2/, '/packages must not call the Case Review "Step 2"')
})

test('positioning: Rachel’s words, never "no research" without "almost"', () => {
  assert.equal(POSITIONING, 'When the protocols fail, this is your Plan B. Together, we find a way out.')
  assert.equal(POSITIONING_LINE, 'Some kids get stuck. We’re finding out why.')
  assert.match(POSITIONING_WHY, /almost no research/)
})
