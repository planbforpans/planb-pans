import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PLAN_B_ORDER, POSITIONING, POSITIONING_LINE, POSITIONING_WHY, STEP_PAGES, CASE_REVIEW_TAB, checkOrder, MEET_MINTA, HERO_LINE, HERO_HEAD, PAID_QUIET, SYNTHESIS_PRICE, CASE_REVIEW_PRICE } from '../plan-b-order.ts'

// Rachel, 2026-12-14: "It's all about Minta and getting the tests we want." Five steps, always: sign up, add labs,
// get the tests, troubleshoot with Minta, track. The Synthesis ($20) and the Case Review ($600) are never steps.

test('the shared order has exactly five steps: Sign up, Labs, Tests, Minta, Track', () => {
  assert.equal(PLAN_B_ORDER.length, 5)
  assert.deepEqual(PLAN_B_ORDER.map((s) => s.short), ['Sign up', 'Labs', 'Tests', 'Minta', 'Track'])
  assert.deepEqual(STEP_PAGES, ['/start', '/add-labs', '/labs', '/minta', '/daily-tracker'])
})

test('prices: Synthesis $20, Case Review $600, said quietly', () => {
  assert.equal(SYNTHESIS_PRICE, '$20')
  assert.equal(CASE_REVIEW_PRICE, '$600')
  assert.match(PAID_QUIET.synthesis.say, /\$20, reviewed by Rachel/)
  assert.match(PAID_QUIET.caseReview.say, /\$600/)
})

test('the Case Review is not a step; it is its own tab', () => {
  for (const s of PLAN_B_ORDER) assert.doesNotMatch(`${s.title} ${s.short}`, /Case Review/)
  assert.ok(!STEP_PAGES.includes('/case-review'))
  assert.deepEqual(CASE_REVIEW_TAB, { label: 'Case Review', href: '/case-review' })
})

test('checkOrder rejects six steps, a Case Review or Synthesis step, or a drifted order', () => {
  const cr = { title: 'Case Review, if you want it', short: 'Case Review' }
  const syn = { title: 'Your Synthesis', short: 'Tests' }
  assert.throws(() => checkOrder([...PLAN_B_ORDER, cr]))
  assert.throws(() => checkOrder([...PLAN_B_ORDER.slice(0, 4), cr]))
  assert.throws(() => checkOrder([...PLAN_B_ORDER.slice(0, 2), syn, ...PLAN_B_ORDER.slice(3)]))
  assert.throws(() => checkOrder(PLAN_B_ORDER.slice(0, 4)))
  assert.throws(() => checkOrder([PLAN_B_ORDER[1], PLAN_B_ORDER[0], ...PLAN_B_ORDER.slice(2)]))
  assert.doesNotThrow(() => checkOrder())
})

test('hand-written step pages: five steps, no "four steps", Case Review and Synthesis not steps', () => {
  for (const f of ['app/case-review/page.tsx', 'app/synthesis/page.tsx']) {
    const src = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8')
    assert.doesNotMatch(src, /\bn=\{\d\}/, `${f} is a standalone page, not a numbered step`)
  }
  for (const f of ['app/page.tsx', 'app/_components/HomeSteps.tsx', 'app/_components/StepPage.tsx', 'app/_components/SiteNav.tsx', 'app/_components/SiteChrome.tsx', 'app/_components/PlanBTrack.tsx']) {
    const src = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, '')
    assert.doesNotMatch(src, /of 4\b|four steps|Four stops|4 steps/i, `${f} still says four`)
  }
})

test('no old model left: free Synthesis, intake form, old prices', () => {
  for (const f of ['app/page.tsx', 'app/_components/HomeSteps.tsx', 'app/_components/PlanBTrack.tsx', 'app/synthesis/page.tsx', 'app/minta/page.tsx', 'app/start/page.tsx', 'app/add-labs/page.tsx', 'app/labs/page.tsx', 'app/daily-tracker/page.tsx', 'app/pricing/page.tsx', 'app/case-review/page.tsx', 'app/_components/ConditionHome.tsx', 'app/_components/HelpLadder.tsx', 'app/faq/faqs.ts', 'app/about/AboutClient.tsx', 'lib/plan-b-order.ts']) {
    const src = readFileSync(new URL(`../../${f}`, import.meta.url), 'utf8').replace(/\/\/.*$/gm, '')
    assert.doesNotMatch(src, /free Synthesis|Synthesis is free|short intake|intake form to|Minta is free\.|Minta, the tests sheet and the tracker are free|app\.planbforpans\.com\/intake|\$(397|400|200)\b|own usage|plus 25%/i, `${f} still has old-model copy`)
  }
})

test('positioning: Rachel’s words, never "no research" without "almost"', () => {
  assert.equal(POSITIONING, 'When the protocols fail, this is your Plan B for PANS. Together, we find a way out.')
  assert.equal(POSITIONING_LINE, 'Some kids get stuck. We’re finding out why.')
  assert.match(POSITIONING_WHY, /almost no research/)
})

test('Meet Minta: Rachel’s words, before the steps, never "trained on", never a doctor or expert', () => {
  assert.equal(MEET_MINTA.head, 'Meet Minta.')
  assert.equal(MEET_MINTA.who, 'Plan B’s AI, built on everything we’ve learned about PANS, PANDAS and autism. She’s named for Araminta “Minta” Ross, the girl who became Harriet Tubman.')
  assert.match(MEET_MINTA.ask, /up at 3 AM when you’re trying to figure it out\.$/)
  assert.equal(MEET_MINTA.notAlone, 'You’re not alone anymore.')
  const home = readFileSync(new URL('../../app/page.tsx', import.meta.url), 'utf8')
  assert.ok(home.indexOf('HERO_HEAD') > 0 && home.indexOf('HERO_HEAD') < home.indexOf('<HomeSteps'), 'Minta is introduced in the hero, before the steps')
  const steps = readFileSync(new URL('../../app/_components/HomeSteps.tsx', import.meta.url), 'utf8')
  const all = [Object.values(MEET_MINTA).join(' '), HERO_HEAD, HERO_LINE, PLAN_B_ORDER.map((s) => `${s.title} ${s.line}`).join(' '), steps.replace(/\/\/.*$/gm, '')].join(' ')
  assert.doesNotMatch(all, /trained on|\bexpert\b|investigator|\bhope|overnight|MiraLAX|vaccin|mould|sudden/i)
  assert.doesNotMatch(HERO_LINE, /3 AM/, 'the 3 AM line lives in Meet Minta only')
})

test('homepage Case Review band (Rachel 2026-12-15): visible, calm, her voice, $600, under the track, not a step', async () => {
  const { CASE_REVIEW_BAND } = await import('../plan-b-order.ts')
  const all = Object.values(CASE_REVIEW_BAND).join(' ')
  assert.equal(CASE_REVIEW_BAND.price, '$600')
  assert.match(CASE_REVIEW_BAND.quote, /^I read everything myself/)
  assert.match(CASE_REVIEW_BAND.quote, /who to see, and why/)
  assert.match(all, /medical detective/)
  assert.equal(CASE_REVIEW_BAND.cta, 'Book a Case Review')
  assert.equal(CASE_REVIEW_BAND.href, 'https://app.planbforpans.com/book-case-review?source=website-home')
  assert.doesNotMatch(all, /investigat|\bhope|hurry|spots? left|only \d|today only|limited time/i)
  const home = readFileSync(new URL('../../app/page.tsx', import.meta.url), 'utf8')
  assert.match(home, /<PlanBTrack[^>]*caseReview/)
  assert.ok(home.indexOf('<PlanBTrack') > home.indexOf('<HomeSteps') && home.indexOf('<PlanBTrack') < home.indexOf('className="hv voices"'), 'hero, steps, track (with the band), reviews')
})
