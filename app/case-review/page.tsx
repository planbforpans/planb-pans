import { CASE_REVIEW_VOICES, CaseReviewLong } from '../_components/CaseReviewVoices'
import StepPage, { type HowStep } from '../_components/StepPage'
import { BirthToNowFig } from '../_components/StepFigures'
import { PACKET_CSS, PacketThumbs } from './Packet'
import HelpLadder from '../_components/HelpLadder'
import SynthesisPlusCaseReview from '../_components/SynthesisPlusCaseReview'
import ApplyNow from '../_components/ApplyNow'
import Showcase from './Showcase'
import { SHOWCASE_CSS } from './showcase-css'
import { EXTRA_SHEETS, FoundStrip, RESEARCH_CSS } from './Research'
import { EXTRA_DOCS, FAMILY_QUOTES, MONTHLY_CAPACITY, RACHEL_VIDEO_URL } from './packet-data'
import { CASE_REVIEW_APPLY, CASE_REVIEW_HONEST, CASE_REVIEW_LIMITED, CASE_REVIEW_PRICE, CASE_REVIEW_WHAT } from '@/lib/plan-b-order'
// The Case Review — what it IS. Built 28 Oct 2026.
//
// Rachel: "I can't find the case review." She was right, and it predated the
// Ad Grants edits: /case-review was a 404, /case-studies is the cohort
// research, and /packages is a price list. Nowhere on the site said what the
// thing actually is. This page is the explanation; /packages keeps the price.
//
// Constraints this page is written under:
//  - The free path is named FIRST and the paid thing is framed as what you do
//    when the free path stalls (Rachel, 2026-10-07: leading with it "feels
//    predatory").
//  - No outcome promises, no urgency, no scarcity, no cure language.
//  - Not a clinician. Everything is educational and goes to their own doctor.
//  - States where the money goes — Ad Grants requires nonprofits to explain
//    how proceeds support the mission, and /packages does not.
//  - 2026-11-28: price, what you get, the 14-day refund promise and a quiet
//    booking link sit in the first two phone screens (they were ~8 screens
//    down, under every testimonial). Most testimonials now follow "What happens".
//  - 2026-11-29 (Rachel): the old intro ("Most families never need this…") was
//    "not a good sell", and "You get it in writing" undersold it. Now: for
//    families done wasting time; Rachel works the case like a detective (her
//    approach, not a license); the parent leaves equipped to advocate. The free
//    tools get one line. The packet is shown, with an invented child (Wren).
//  - 2026-11-29 (Rachel, "the best sell it can be"): flow is hero -> who it's
//    for -> what you get -> proof -> extras -> price + contrast -> FAQ -> book.
//    "What it is not" and "Where the money goes" now live in the FAQ. The
//    quotes, video and capacity slots stay hidden until filled in packet-data.ts.
//  - 2026-12-01 (Rachel: "It should just be: apply for the free Case Review. Check a box if you want a private
//    read, by application only."): every button points to the one form. The private read is one short line here
//    (about 6 hours of Rachel's work, not recorded, $600, 14-day refund). No comparison, no upsell.
//  - 2026-12-14 (Rachel: "It's all about Minta and getting the tests we want"): Minta, the tests sheet and the tracker
//    are free; the two paid things are said plainly and quietly: a Case Review with Rachel is $600 (by application,
//    14-day refund), a written Synthesis $20. The free podcast Case Review stays as one line under the price.

export const metadata = {
  title: 'The Case Review | Plan B for PANS',
  description:
    'Want a human hand on your child’s case? Apply to work with Rachel — for when you want to turbocharge healing, leave no stone unturned, or have someone go through every record, lab and note with you. Rachel reads every record and lab herself and brings them together into the full picture, then hands you the findings in writing: a decision tree, the tests to order with codes and the words to use, doctor letters, who to see and why.',
}

const ink = '#1F2424'
const teal = '#2E6E70'
const rule = '#E1E5E4'
const soft = '#505858'

const BOOK = CASE_REVIEW_APPLY

const WHO_FOR: string[] = [
  'You have a binder of labs, and nobody has ever read them together.',
  'Every specialist looks at one piece, and the pieces don’t add up.',
  'Something helped once, then stopped, and nobody knows why.',
  'You know what your child needs tested, and nobody will order it.',
]

const HOW: HowStep[] = [
  { h: 'You send everything.', p: 'Every lab, every discharge summary, every portal screenshot. Photos of paper are fine, and nothing needs organizing. If records are missing, Rachel writes the requests for you.' },
  { h: 'Rachel researches first.', p: 'She works the case like a medical detective. Birth to now, in order, as one story: what was abnormal, what was never run, what was tried and what happened after, plus the latest studies on what she finds.' },
  { h: 'You talk.', p: 'You fill in what no record holds and ask everything you’ve been saving up.' },
  { h: 'More research, then the packet.', p: 'She chases the open questions, sends the findings in writing, and checks in afterward. Minta has the whole review loaded.' },
]

const FAQ: Array<[string, React.ReactNode]> = [
  ['Why not just my doctor?', <>Keep your doctor. Most get a short visit and one slice of the record. You walk in with the whole picture: a clear plan, the codes, and a letter written to work with them, not against them. Rachel works alongside your child&rsquo;s doctors, never instead of them.</>],
  ['We’ve already done tons of testing.', <>That&rsquo;s when a whole-case read helps most. A thick file usually hides results that were never connected, tests drawn at the wrong time, and orders that never came back. Rachel reads all of it, in order, and finds what was missed, mis-timed, or never put together.</>],
  ['What if nothing new turns up?', <>If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.</>],
  ['Is this medical advice?', <>No. &ldquo;Medical detective&rdquo; describes how I work, not a license. I&rsquo;m not a doctor, and this isn&rsquo;t medical advice &mdash; not a diagnosis, not a prescription. You take it to your child&rsquo;s own doctors, who decide what is tested and treated. Nobody can promise a child will get better; what a Case Review does is make sure the next decision is made with the whole picture in front of you.</>],
  ['How do I get a Case Review?', <>Fill out <a href={CASE_REVIEW_APPLY} style={{ color: teal }}>one short form</a> and tick the box for a private Case Review ({CASE_REVIEW_PRICE}). Rachel reads every application herself and reaches out if it&rsquo;s a fit.</>],
  ['Is there a free one?', <>Sometimes. Rachel reviews a few cases free on Plan B for PANS, the podcast, with names and details changed. Apply on the same form and leave the box unticked.</>],
  ['How long does it take?', <>About 6 hours of Rachel&rsquo;s work: research before you talk, the conversation, more research afterward on the open questions, and then the packet, in writing.</>],
  ['Where does the money go?', <>Plan B for PANS is a 501(c)(3) nonprofit. We charge for two things: Rachel&rsquo;s Case Review ({CASE_REVIEW_PRICE}) and the written Synthesis ($20, which covers what it costs to run). They help pay for everything that is free &mdash; the tests sheet, the nightly tracker and Minta&rsquo;s free messages. It funds the hours, the lab-reading and the software. Nobody takes a dividend.</>],
]

// The strongest Case Review voices go high on the page as letter cards; the
// rest stay further down. Wording is the parents' own (already published on
// the site with their permission); only trimmed with "…".
const TOP_WHO = ['E., Florida · after her Case Review', 'C., New York · after her Case Review', 'M., Florida · after her Case Review']
const TOP_VOICES = TOP_WHO.map((w) => CASE_REVIEW_VOICES.find((v) => v.who === w)).filter((v): v is (typeof CASE_REVIEW_VOICES)[number] => Boolean(v))

// 2026-11-30 (Rachel: "looks a little cheesy"): the taped, tilted notebook cards in a handwriting font are now
// plain set quotes under a teal rule. The separate "worth 10x the price / rooftops" pull-quote was dropped: the
// same mother's full letter is further down the page and says it in her own words.
function Letters() {
  return (
    <div className="crp-letters">
      {TOP_VOICES.map((v, i) => (
        <figure key={v.who} style={{ ['--d' as string]: `${i * 120}ms` }}>
          <blockquote>&ldquo;{v.quote}&rdquo;</blockquote>
          <figcaption>&mdash; {v.who}</figcaption>
          {v.who === 'E., Florida · after her Case Review' && <a href="#her-letter">Read her whole letter &darr;</a>}
        </figure>
      ))}
    </div>
  )
}

const kicker: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 12px' }
const h2: React.CSSProperties = { fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 12px', maxWidth: 860 }
const lede: React.CSSProperties = { fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '0 0 30px', maxWidth: 700 }
const sampleFlag: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: teal, margin: '4px 0 32px' }

function Capacity() {
  if (MONTHLY_CAPACITY == null) return null
  return <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0', color: soft }}>I take {MONTHLY_CAPACITY} Case Reviews a month so each one gets my full attention.</p>
}

export default function Page() {
  return (
    <StepPage
      title={<>Want Rachel on the case? <em>A Case Review is {CASE_REVIEW_PRICE}.</em></>}
      heroCta={<ApplyNow />}
      what={<>About 6 hours of Rachel&rsquo;s own work on your child&rsquo;s whole case, birth to now. By application, with a 14-day refund.</>}
      intro={<><p className="does">{CASE_REVIEW_WHAT}</p><p>{CASE_REVIEW_HONEST}</p><p style={{ border: 0, padding: 0, margin: '14px 0 0', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 18, lineHeight: 1.45, color: soft }}>{CASE_REVIEW_LIMITED}</p></>}
      afterHero={<SynthesisPlusCaseReview here="case-review" />}
      how={HOW}
      fig={<BirthToNowFig />}
      figLabel="Birth to now"
      getTitle={<>The findings, and everything you need <em>to act on them.</em></>}
      get={[
        <><b>Action items and a decision tree</b>, written for your child alone.</>,
        <><b>The tests to order</b>, with the codes and what to say when a doctor pushes back.</>,
        <><b>Doctor letters</b>, written to work with your child&rsquo;s doctors, not against them.</>,
        <><b>Your child&rsquo;s timeline</b>, and who to see and why.</>,
      ]}
      getNote={<>About thirty pages, yours to keep. <a href="/case-review/sample">See a sample packet, page by page &rarr;</a></>}
      afterGet={
        <section id="research" className="stp-detail" style={{ scrollMarginTop: 80 }}>
          <style>{PACKET_CSS + RESEARCH_CSS}</style>
          <div className="stp-in">
            <p style={kicker}>The extra research</p>
            <h2 style={h2}>When the case calls for it, Rachel keeps digging.</h2>
            <ul className="crp-extra">
              <li><b>Research, before and after</b>The current studies on what she finds, read before the call; the open questions chased down after it.</li>
              <li><b>Medications, checked</b>Current SSRIs and every other medication checked against antibiotics, steroids and supplements, with the questions for the prescriber.</li>
              <li><b>The environment around your home</b>Nearby farms and spray seasons, water, mold history and air, read for your child.</li>
              <li><b>IEP and 504 help</b>Accommodation requests written around your child&rsquo;s actual flare pattern.</li>
              <li><b>A letter to the school</b>For the teacher and the nurse: what to watch for, what helps, when to call home.</li>
            </ul>
            <p style={sampleFlag}>Sample — fictional child</p>
            <PacketThumbs docs={EXTRA_DOCS} sheets={EXTRA_SHEETS} />
          </div>
        </section>
      }
      costId="book"
      cost={
        <>
          <p className="big">{CASE_REVIEW_PRICE} <small>by application &middot; private, not recorded</small></p>
          <Capacity />
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '14px 0 0', color: soft }}>
            About 6 hours of Rachel&rsquo;s work. Or apply to have your child&rsquo;s case reviewed free on <a href="/podcast" style={{ color: teal }}>Plan B for PANS, the podcast</a>, with names and details changed. Same form.
          </p>
          <p className="promise" style={{ marginTop: 12 }}>&ldquo;If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.&rdquo; &mdash; Rachel</p>
        </>
      }
      cta={{ label: 'Apply for a Case Review', href: BOOK }}
      next={<>After the Case Review, keep troubleshooting with Minta and keep tracking until you&rsquo;re out.</>}
    >
      <style>{SHOWCASE_CSS + PAGE_CSS}</style>

      {/* Who it's for */}
      <section className="stp-detail">
        <div className="stp-in">
          <p style={kicker}>Who it&rsquo;s for</p>
          <h2 style={h2}>If this sounds like your house.</h2>
          <ul className="crp-who">
            {WHO_FOR.map((w, i) => <li key={w}><span>{`0${i + 1}`}</span>{w}</li>)}
          </ul>
        </div>
      </section>

      {/* Reviews, by initial */}
      <section className="stp-detail" style={{ background: 'var(--cream-light)' }}>
        <div className="stp-in">
          <p style={kicker}>After a Case Review, in their words</p>
          <h2 style={h2}>&ldquo;For the first time, every detail was considered together.&rdquo;</h2>
          <Letters />
        </div>
      </section>

      {/* The packet, shown */}
      <section id="packet" className="stp-detail" style={{ scrollMarginTop: 80 }}>
        <div className="stp-in">
          <p style={kicker}>What you walk away with</p>
          <h2 style={h2}>The packet, shown with an invented child.</h2>
          <p style={sampleFlag}>Sample — fictional child. &ldquo;Wren&rdquo; is invented.</p>
          <Showcase />
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: soft, fontWeight: 500, margin: '0 0 22px', borderTop: `1px solid ${ink}`, paddingTop: 14 }}>Everything in the packet</h3>
          <PacketThumbs />
        </div>
      </section>

      {/* How much help do you want? Minta and Case Review, with the full comparison collapsed. */}
      <HelpLadder here="case-review" accuracy />

      {/* Proof */}
      <section className="stp-detail">
        <div className="stp-in">
          <p style={kicker}>From real Case Reviews</p>
          <h2 style={h2}>The kind of thing a whole-case read turns up.</h2>
          <p style={lede}>Details are changed and generalized. No names, ages, places or dates, and nothing that could point to a family.</p>
          <FoundStrip />
        </div>
      </section>

      {RACHEL_VIDEO_URL && (
        <section className="stp-detail">
          <div className="stp-in">
            <p style={kicker}>Why I do this</p>
            <h2 style={h2}>60 seconds with Rachel.</h2>
            <div style={{ position: 'relative', aspectRatio: '16 / 9', maxWidth: 860, background: ink }}>
              <iframe src={RACHEL_VIDEO_URL} title="Why I do this — 60 seconds with Rachel" allow="encrypted-media; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
            </div>
          </div>
        </section>
      )}

      {FAMILY_QUOTES.length > 0 && (
        <section className="stp-detail">
          <div className="stp-in">
            <p style={kicker}>What families say</p>
            <div className="crp-quotes">
              {FAMILY_QUOTES.map((q) => (
                <figure key={q.quote}>
                  <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
                  <figcaption>{q.who} &middot; parent of a {q.childAge}-year-old</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <div id="her-letter" style={{ scrollMarginTop: 80 }}><CaseReviewLong /></div>

      {/* Questions */}
      <section className="stp-detail">
        <div className="stp-in" style={{ maxWidth: 760 }}>
          <p style={kicker}>Questions</p>
          <h2 style={{ ...h2, margin: '0 0 20px' }}>What parents ask first</h2>
          <div className="crp-faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i < 2}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${ink}`, marginTop: 40, paddingTop: 28 }}>
            <h2 style={{ ...h2, margin: 0 }}>Apply for a <em>Case Review.</em></h2>
            <ApplyNow sub="One short form. Rachel reads every application herself." />
          </div>
        </div>
      </section>
    </StepPage>
  )
}

const PAGE_CSS = `
.crp-extra { list-style: none; margin: 8px 0 40px; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1px; background: ${rule}; border: 1px solid ${rule}; }
.crp-extra li { background: #fff; padding: 18px 18px 20px; font-size: 15px; line-height: 1.5; color: ${soft}; }
.crp-extra b { display: block; font-family: var(--font-display); font-weight: 500; font-size: 20px; line-height: 1.2; color: ${ink}; margin: 0 0 6px; }
.crp-who { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: ${rule}; border: 1px solid ${rule}; }
.crp-who li { background: #fff; padding: 22px 20px 24px; font-family: var(--font-display); font-size: clamp(19px, 1.9vw, 23px); line-height: 1.3; }
.crp-who span { display: block; font-family: var(--font-mono); font-size: 11px; color: ${teal}; margin-bottom: 10px; letter-spacing: .1em; }
.crp-faq { border-top: 1px solid ${ink}; }
.crp-faq details { border-bottom: 1px solid ${rule}; }
.crp-faq summary { list-style: none; cursor: pointer; padding: 18px 36px 18px 0; position: relative; font-family: var(--font-display); font-size: var(--t-h3); font-weight: 400; min-height: 44px; }
.crp-faq summary::-webkit-details-marker { display: none; }
.crp-faq summary::after { content: '+'; position: absolute; right: 4px; top: 14px; font-family: var(--font-display); font-size: 28px; color: ${teal}; transition: transform .25s; }
.crp-faq details[open] summary::after { transform: rotate(45deg); }
.crp-faq p { margin: 0 0 20px; font-size: var(--t-body); line-height: 1.65; color: ${soft}; max-width: 680px; }
.crp-quotes { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.crp-quotes figure { margin: 0; border-top: 2px solid ${teal}; padding-top: 14px; }
.crp-quotes blockquote { margin: 0 0 10px; font-family: var(--font-display); font-size: 21px; line-height: 1.4; }
.crp-quotes figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .1em; text-transform: uppercase; color: ${soft}; }
.crp-letters { display: grid; align-items: start; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 3.4vw, 44px); margin-top: 22px; }
.crp-letters figure { margin: 0; padding-top: 16px; border-top: 2px solid ${teal}; }
.crp-letters blockquote { margin: 0 0 14px; font-family: var(--font-display); font-size: clamp(19px, 1.7vw, 21px); line-height: 1.45; color: ${ink}; }
.crp-letters figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .12em; text-transform: uppercase; color: var(--sand-dark); }
.crp-letters a { display: inline-block; margin-top: 10px; color: ${teal}; font-size: 14px; }
@media (prefers-reduced-motion: no-preference) { .crp-letters figure { animation: crpFade .8s ease both; animation-delay: var(--d, 0ms); } }
@keyframes crpFade { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 900px) { .crp-letters { grid-template-columns: 1fr; max-width: 560px; } }
@media (max-width: 900px) { .crp-who { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .crp-who { grid-template-columns: 1fr; } .crp-who li { padding: 16px 16px 18px; } }
`
