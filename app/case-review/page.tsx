import { CASE_REVIEW_VOICES, CaseReviewLong } from '../_components/CaseReviewVoices'
import StepPage, { type HowStep } from '../_components/StepPage'
import { BirthToNowFig } from '../_components/StepFigures'
import { Compare, PACKET_CSS, PacketThumbs } from './Packet'
import Showcase from './Showcase'
import { SHOWCASE_CSS } from './showcase-css'
import { EXTRA_SHEETS, FoundStrip, RESEARCH_CSS } from './Research'
import { EXTRA_DOCS, FAMILY_QUOTES, MONTHLY_CAPACITY, RACHEL_VIDEO_URL } from './packet-data'
import { hand } from './hand'
import { CASE_REVIEW_HONEST, CASE_REVIEW_WHAT } from '@/lib/plan-b-order'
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

export const metadata = {
  title: 'The Case Review | Plan B for PANS',
  description:
    'Want a human hand on your child’s case? Book with Rachel — for when you want to turbocharge healing, leave no stone unturned, or have someone go through every record, lab and note with you. Rachel brings your Synthesis and every lab together into the full picture, then hands you the findings in writing: a decision tree, the tests to order with codes and the words to use, doctor letters, who to see and why.',
}

const ink = '#1F2424'
const teal = '#2E6E70'
const rule = '#E1E5E4'
const soft = '#505858'

const BOOK = 'https://app.planbforpans.com/book/case-review?source=website-case-review'

const TIME: [string, string, string][] = [
  ['Before', 'Research', 'I read everything and look up the latest studies on what I find'],
  ['The session', '90 min – 3 hours', 'You and me, on your child’s case'],
  ['After', 'More research', 'On the open questions, then follow-up in writing'],
]

const WHO_FOR: string[] = [
  'You have a binder of labs, and nobody has ever read them together.',
  'Every specialist looks at one piece, and the pieces don’t add up.',
  'Something helped once, then stopped, and nobody knows why.',
  'You know what your child needs tested, and nobody will order it.',
]

const HOW: HowStep[] = [
  { h: 'You send everything.', p: 'Every lab, every discharge summary, every portal screenshot. Photos of paper are fine, and nothing needs organizing. If records are missing, Rachel writes the requests for you.' },
  { h: 'Rachel researches first.', p: 'She works the case like a medical detective. Birth to now, in order, as one story: what was abnormal, what was never run, what was tried and what happened after, plus the latest studies on what she finds.' },
  { h: 'You talk, 90 minutes to 3 hours.', p: 'You fill in what no record holds and ask everything you’ve been saving up.' },
  { h: 'More research, then the packet.', p: 'She chases the open questions, sends the findings in writing, and checks in afterward. Minta has the whole review loaded.' },
]

const FAQ: Array<[string, React.ReactNode]> = [
  ['Why not just my doctor?', <>Keep your doctor. Most get a short visit and one slice of the record. You walk in with the whole picture: a clear plan, the codes, and a letter written to work with them, not against them. Rachel works alongside your child&rsquo;s doctors, never instead of them.</>],
  ['We’ve already done tons of testing.', <>That&rsquo;s when a whole-case read helps most. A thick file usually hides results that were never connected, tests drawn at the wrong time, and orders that never came back. Rachel reads all of it, in order, and finds what was missed, mis-timed, or never put together.</>],
  ['What if nothing new turns up?', <>If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.</>],
  ['Is this medical advice?', <>No. &ldquo;Medical detective&rdquo; describes how I work, not a license. I&rsquo;m not a doctor, and this isn&rsquo;t medical advice &mdash; not a diagnosis, not a prescription. You take it to your child&rsquo;s own doctors, who decide what is tested and treated. Nobody can promise a child will get better; what a Case Review does is make sure the next decision is made with the whole picture in front of you.</>],
  ['Is there a free option?', <>Each week Rachel does one free Case Review as a Case File on Plan B for PANS, the podcast. <a href="/case-review/free" style={{ color: teal }}>Apply to be a Case File</a>.</>],
  ['How long does it take?', <>Research before we talk, a session of 90 minutes to 3 hours, more research afterward on the open questions, and then the packet, in writing.</>],
  ['Where does the money go?', <>Plan B for PANS is a 501(c)(3) nonprofit. The Case Review is the only thing we charge for, and it pays for everything that is free &mdash; the vault, the daily tracker, Minta, and the synthesis every family gets without being asked for anything. It funds the hours, the lab-reading and the software. Nobody takes a dividend.</>],
]

// The strongest Case Review voices go high on the page as letter cards; the
// rest stay further down. Wording is the parents' own (already published on
// the site with their permission); only trimmed with "…".
const TOP_WHO = ['E., Florida · after her Case Review', 'C., New York · after her Case Review', 'M., Florida · after her Case Review']
const TOP_VOICES = TOP_WHO.map((w) => CASE_REVIEW_VOICES.find((v) => v.who === w)).filter((v): v is (typeof CASE_REVIEW_VOICES)[number] => Boolean(v))

// E., Florida, the morning after her Case Review. Shared with her permission
// (recorded in the grant materials, Nov 2026). Separate from her full letter.
function MorningAfter() {
  return (
    <figure className="crp-pull">
      <blockquote>&ldquo;That was an incredible experience and worth 10&times; the price. I can&rsquo;t wait to shout it from the rooftops to every mom I know&hellip;&rdquo;</blockquote>
      <figcaption>E., Florida &mdash; the morning after her Case Review</figcaption>
    </figure>
  )
}

function Letters() {
  return (
    <div className="crp-letters">
      {TOP_VOICES.map((v, i) => (
        <figure key={v.who} style={{ ['--r' as string]: `${[-1.2, 0.8, -0.5][i]}deg`, ['--d' as string]: `${i * 120}ms` }}>
          <span className="tape" aria-hidden="true" />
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
const sampleFlag: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--signal)', margin: '-14px 0 36px' }

function Capacity() {
  if (MONTHLY_CAPACITY == null) return null
  return <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0', color: soft }}>I take {MONTHLY_CAPACITY} Case Reviews a month so each one gets my full attention.</p>
}

export default function Page() {
  return (
    <StepPage
      n={4}
      className={hand.variable}
      title={<>Want a human hand <em>on your child’s case?</em></>}
      what="Book with Rachel — for when you want to turbocharge healing, leave no stone unturned, or have someone go through every record, lab and note with you."
      intro={<><p className="does">{CASE_REVIEW_WHAT}</p><p>{CASE_REVIEW_HONEST}</p></>}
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
          <p className="big">$400 <small>one Case Review, everything included</small></p>
          <ol className="crp-time">
            {TIME.map(([k, big, small]) => (
              <li key={k}><span className="k">{k}</span><span className="b">{big}</span><span className="s">{small}</span></li>
            ))}
          </ol>
          <Capacity />
          <p className="promise" style={{ marginTop: 16 }}>&ldquo;If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.&rdquo; &mdash; Rachel</p>
        </>
      }
      cta={{ label: 'Book a Case Review', href: BOOK }}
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
          <MorningAfter />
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

      {/* Synthesis vs Case Review */}
      <section className="stp-detail" style={{ background: 'var(--cream-light)' }}>
        <div className="stp-in">
          <p style={kicker}>Two different things</p>
          <h2 style={h2}>The free Synthesis reads your labs. The Case Review works the whole case.</h2>
          <Compare />
        </div>
      </section>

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
        </div>
      </section>
    </StepPage>
  )
}

const PAGE_CSS = `
.crp-extra { list-style: none; margin: 8px 0 40px; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1px; background: ${rule}; border: 1px solid ${rule}; }
.crp-extra li { background: #fff; padding: 18px 18px 20px; font-size: 15px; line-height: 1.5; color: ${soft}; }
.crp-extra b { display: block; font-family: var(--font-display); font-weight: 500; font-size: 20px; line-height: 1.2; color: ${ink}; margin: 0 0 6px; }
.crp-time { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1px; background: ${rule}; border: 1px solid ${rule}; }
.crp-time li { background: var(--cream-light); padding: 10px 12px; }
.crp-time span { display: block; }
.crp-time .k { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .14em; text-transform: uppercase; color: ${soft}; }
.crp-time .b { font-family: var(--font-display); font-size: clamp(20px, 2.4vw, 26px); line-height: 1.15; color: ${teal}; margin: 3px 0 2px; }
.crp-time .s { font-size: 14px; line-height: 1.4; color: ${soft}; }
.crp-who { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: ${rule}; border: 1px solid ${rule}; }
.crp-who li { background: #fff; padding: 22px 20px 24px; font-family: var(--font-display); font-size: clamp(19px, 1.9vw, 23px); line-height: 1.3; }
.crp-who span { display: block; font-family: var(--font-mono); font-size: 11px; color: ${teal}; margin-bottom: 10px; letter-spacing: .1em; }
.crp-faq { border-top: 1px solid ${ink}; }
.crp-faq details { border-bottom: 1px solid ${rule}; }
.crp-faq summary { list-style: none; cursor: pointer; padding: 18px 36px 18px 0; position: relative; font-size: var(--t-h3); font-weight: 700; min-height: 44px; }
.crp-faq summary::-webkit-details-marker { display: none; }
.crp-faq summary::after { content: '+'; position: absolute; right: 4px; top: 14px; font-family: var(--font-display); font-size: 28px; color: ${teal}; transition: transform .25s; }
.crp-faq details[open] summary::after { transform: rotate(45deg); }
.crp-faq p { margin: 0 0 20px; font-size: var(--t-body); line-height: 1.65; color: ${soft}; max-width: 680px; }
.crp-quotes { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; }
.crp-quotes figure { margin: 0; border-top: 2px solid ${teal}; padding-top: 14px; }
.crp-quotes blockquote { margin: 0 0 10px; font-family: var(--font-display); font-size: 21px; line-height: 1.4; }
.crp-quotes figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .1em; text-transform: uppercase; color: ${soft}; }
.crp-pull { margin: 30px 0 0; max-width: 640px; position: relative; padding: 4px 0 0 26px; }
.crp-pull::before { content: '“'; position: absolute; left: -6px; top: -22px; font-family: var(--font-display); font-size: 96px; line-height: 1; color: rgba(46,110,112,.28); }
.crp-pull blockquote { margin: 0 0 10px; font-family: var(--f-hand), cursive; font-size: clamp(24px, 3vw, 31px); line-height: 1.3; color: #1F2D3A; transform: rotate(-1deg); }
.crp-pull figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .1em; text-transform: uppercase; color: ${teal}; }
.crp-letters { display: grid; align-items: start; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 36px); margin-top: 18px; }
.crp-letters figure { position: relative; margin: 0; padding: 34px 26px 24px; background-color: #FFFEF8; background-image: repeating-linear-gradient(transparent 0 31px, rgba(46,110,112,.13) 31px 32px); background-position: 0 22px; border: 1px solid #ECE8DA; box-shadow: 0 18px 30px -22px rgba(31,36,36,.45), 0 1px 0 #fff inset; transform: rotate(var(--r, 0deg)); transition: transform .35s cubic-bezier(.2,.7,.2,1); }
.crp-letters figure:hover { transform: rotate(0deg) translateY(-4px); }
.crp-letters .tape { position: absolute; top: -11px; left: 50%; width: 92px; height: 24px; transform: translateX(-50%) rotate(-3deg); background: rgba(156,199,195,.55); box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.crp-letters blockquote { margin: 0 0 14px; font-family: var(--f-hand), cursive; font-size: 19px; line-height: 32px; color: #1F2D3A; }
.crp-letters figcaption { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .1em; text-transform: uppercase; color: ${teal}; }
.crp-letters a { display: inline-block; margin-top: 10px; color: ${teal}; font-size: 14px; }
@media (prefers-reduced-motion: no-preference) { .crp-letters figure { animation: crpFade .8s ease both; animation-delay: var(--d, 0ms); } }
@keyframes crpFade { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 900px) { .crp-letters { grid-template-columns: 1fr; max-width: 560px; } }
@media (max-width: 900px) { .crp-who { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .crp-who { grid-template-columns: 1fr; } .crp-who li { padding: 16px 16px 18px; } }
`
