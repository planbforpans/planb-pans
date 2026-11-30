import CaseReviewVoices, { CASE_REVIEW_VOICES, CaseReviewLong } from '../_components/CaseReviewVoices'
import { TESTIMONIALS } from '../_components/Testimonials'
import { Compare, PACKET_CSS, PacketThumbs } from './Packet'
import Showcase from './Showcase'
import { SHOWCASE_CSS } from './showcase-css'
import { EXTRA_SHEETS, FoundStrip, RESEARCH_CSS } from './Research'
import { EXTRA_DOCS, FAMILY_QUOTES, MONTHLY_CAPACITY, RACHEL_VIDEO_URL } from './packet-data'
import { hand } from './hand'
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
    'For families done wasting time who want to get to the bottom of it. Rachel works your child’s whole case the way a detective works a case — every lab, every note, birth to now — and hands you the findings in writing: a decision tree, the tests to order with codes and the words to use, doctor letters, who to see and why.',
}

const ink = '#1F2424'
const teal = '#2E6E70'
const soft = '#505858'
const rule = '#E1E5E4'
const cream = '#FFFFFF'

const BOOK = 'https://app.planbforpans.com/book/case-review?source=website-case-review'
const SIGNUP = 'https://app.planbforpans.com/signup'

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

const STEPS: [string, string][] = [
  ['You send everything', 'Every lab, every discharge summary, every portal screenshot, the protocol from two years ago. Photos of paper are fine, and you don’t need to organize anything. If records are missing, Rachel writes the requests for you.'],
  ['Rachel researches the case', 'Birth to now, in order, as one story. What was abnormal, what trended the wrong way, what was ordered and never resulted, what was tried and what happened after, and what was never run at all — plus the latest studies on what she finds.'],
  ['You talk', '90 minutes to 3 hours. You fill in what no record holds — the pregnancy, what changed and when, what helped for two weeks and then stopped — and ask everything you’ve been saving up.'],
  ['She researches again, and you get the packet', 'After the call she chases the open questions, then sends the findings in writing, with everything you need to act on them yourself. She checks in afterward, and Minta has the whole review loaded.'],
]

const FAQ: Array<[string, React.ReactNode]> = [
  ['Why not just my doctor?', <>Keep your doctor. Most get a short visit and one slice of the record. You walk in with the whole picture: a clear plan, the codes, and a letter written to work with them, not against them. Rachel works alongside your child&rsquo;s doctors, never instead of them.</>],
  ['We’ve already done tons of testing.', <>That&rsquo;s when a whole-case read helps most. A thick file usually hides results that were never connected, tests drawn at the wrong time, and orders that never came back. Rachel reads all of it, in order, and finds what was missed, mis-timed, or never put together.</>],
  ['What if nothing new turns up?', <>If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.</>],
  ['Is this medical advice?', <>No. &ldquo;Medical detective&rdquo; describes how I work, not a license. I&rsquo;m not a doctor, and this isn&rsquo;t medical advice &mdash; not a diagnosis, not a prescription. You take it to your child&rsquo;s own doctors, who decide what is tested and treated. Nobody can promise a child will get better; what a Case Review does is make sure the next decision is made with the whole picture in front of you.</>],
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
const wide: React.CSSProperties = { maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px 0' }
const sampleFlag: React.CSSProperties = { fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--signal)', margin: '-14px 0 36px' }

function Contrast() {
  return (
    <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0' }}>
      <strong>Less than one hour with most specialists</strong>{" "}&mdash; and I&rsquo;ve already read everything before we talk.
    </p>
  )
}

function Capacity() {
  if (MONTHLY_CAPACITY == null) return null
  return <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0', color: soft }}>I take {MONTHLY_CAPACITY} Case Reviews a month so each one gets my full attention.</p>
}

export default function Page() {
  return (
    <main className={hand.variable} style={{ background: cream, color: ink, fontFamily: 'var(--font-body)', overflowX: 'clip' }}>
      <style>{PACKET_CSS + SHOWCASE_CSS + RESEARCH_CSS + PAGE_CSS}</style>

      {/* 1 · hero + price */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(36px, 7vw, 86px) 24px 10px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-small)', letterSpacing: '.22em', textTransform: 'uppercase', color: soft, marginBottom: 18 }}>
          The Case Review
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 68px)', lineHeight: 1.06, fontWeight: 500, margin: 0 }}>
          For families who are done wasting time and want to get to the bottom of&nbsp;it.
        </h1>
        <div style={{ marginTop: 26, maxWidth: 660, borderInlineStart: `2px solid ${teal}`, paddingInlineStart: 20 }}>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: 0 }}>
            I work your child&rsquo;s case the way a detective works a case: what fits, what
            doesn&rsquo;t, what was never checked, and why. I take the whole thing &mdash; every
            lab, every note, every record, the birth-to-now timeline, everything that was tried
            and what happened after.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '14px 0 0' }}>
            Then I hand you the findings in writing and teach you to use them: which tests to ask
            for, the codes, the reason for each, the words to use when a doctor pushes back, who to
            see and why, and the options beyond the standard &mdash; phage, homeopathy,
            biomagnetism, supplements &mdash; in the order they make sense. You walk out able to
            advocate for your child, not dependent on us.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '14px 0 0', color: soft }}>
            I walked this road with my own children. &mdash; <span style={{ color: ink }}>Rachel</span>
          </p>
        </div>
        <div style={{ marginTop: 24, maxWidth: 640, background: '#FFFFFF', border: `1px solid ${rule}`, borderInlineStart: `4px solid ${teal}`, padding: '20px 22px' }}>
          <p style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', lineHeight: 1, fontWeight: 500 }}>$400</span>
            <span style={{ fontSize: 'var(--t-body)', color: soft }}>one Case Review, everything included</span>
          </p>
          <ol className="crp-time">
            {TIME.map(([k, big, small]) => (
              <li key={k}><span className="k">{k}</span><span className="b">{big}</span><span className="s">{small}</span></li>
            ))}
          </ol>
          <Contrast />
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0' }}>
            You leave with the full packet: action items, a decision tree, the tests to order with codes and what to say, doctor letters, your timeline, who to see and why. <a href="#packet" style={{ color: teal }}>See what&rsquo;s in it</a>.
          </p>
          <Capacity />
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0', color: teal }}>
            &ldquo;If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.&rdquo; &mdash; Rachel
          </p>
          <p style={{ margin: '14px 0 0', fontSize: 'var(--t-body)' }}>
            <a href={BOOK} style={{ color: teal, fontWeight: 600 }}>Book a Case Review &rarr;</a>
          </p>
        </div>
        <p style={{ fontSize: 'var(--t-small)', margin: '12px 0 0', color: soft }}>
          Each week Rachel does one free Case Review on the Plan B podcast. <a href="/case-review/free" style={{ color: teal }}>Apply for the free Case Review of the week &rarr;</a>
        </p>
        <MorningAfter />
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.6vw, 28px)', lineHeight: 1.3, marginTop: 22, maxWidth: 640 }}>
          <a href={SIGNUP} style={{ color: ink, textDecorationColor: rule }}>The free tools</a> get you started. The Case Review gets you to the bottom of it.
        </p>
      </section>

      {/* 2 · who it's for */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(40px, 6vw, 72px) 16px 0' }}>
        <p style={kicker}>Who it&rsquo;s for</p>
        <h2 style={h2}>If this sounds like your house.</h2>
        <ul className="crp-who">
          {WHO_FOR.map((w, i) => <li key={w}><span>{`0${i + 1}`}</span>{w}</li>)}
        </ul>
      </section>

      {/* 2b · the strongest voices, high on the page */}
      <section style={wide}>
        <p style={kicker}>After a Case Review, in their words</p>
        <h2 style={h2}>&ldquo;For the first time, every detail was considered together.&rdquo;</h2>
        <Letters />
      </section>

      {/* 3 · what happens + what you get */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(48px, 7vw, 80px) 24px 0' }}>
        <h2 style={{ ...h2, margin: '0 0 26px' }}>What happens</h2>
        {STEPS.map(([h, b], i) => (
          <div key={h} style={{ display: 'flex', gap: 20, paddingBottom: 24, marginBottom: 24, borderBottom: i < STEPS.length - 1 ? `1px solid ${rule}` : 'none' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-small)', color: teal, paddingTop: 4, minWidth: 28 }}>{`0${i + 1}`}</div>
            <div>
              <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 700, margin: '0 0 7px' }}>{h}</h3>
              <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: 0 }}>{b}</p>
            </div>
          </div>
        ))}
      </section>

      <section id="packet" style={{ background: 'var(--cream-light)', borderTop: `1px solid ${rule}`, borderBottom: `1px solid ${rule}`, margin: '28px 0 0', scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px' }}>
          <p style={kicker}>What you walk away with</p>
          <h2 style={h2}>The findings, and everything you need to fight for your child with them.</h2>
          <p style={lede}>About thirty pages, written for your child alone. Yours to keep, and to hand to any doctor.</p>
          <p style={sampleFlag}>Sample — fictional child. &ldquo;Wren&rdquo; is invented.</p>
          <Showcase />
          <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: soft, fontWeight: 500, margin: '0 0 22px', borderTop: `1px solid ${ink}`, paddingTop: 14 }}>Everything in the packet</h3>
          <PacketThumbs />
          <p style={{ margin: '44px 0 0' }}>
            <a href="/case-review/sample" style={{ display: 'inline-block', padding: '14px 26px', border: `1px solid ${ink}`, color: ink, textDecoration: 'none', fontSize: 'var(--t-body)', fontWeight: 600, background: '#fff' }}>
              See a sample packet, page by page &rarr;
            </a>
          </p>
        </div>
      </section>

      <section style={wide}>
        <p style={kicker}>Two different things</p>
        <h2 style={h2}>The free synthesis reads your labs. The Case Review works the whole case.</h2>
        <p style={lede}>
          The synthesis is a good first read, and it is free. The Case Review is a person &mdash; one who has done this for her own family and does it for families every week &mdash; reading everything, finding what is missing, and handing you a plan you can carry into any office.
        </p>
        <Compare />
      </section>

      {/* 4 · proof */}
      <section style={wide}>
        <p style={kicker}>From real Case Reviews</p>
        <h2 style={h2}>The kind of thing a whole-case read turns up.</h2>
        <p style={lede}>Details are changed and generalized. No names, ages, places or dates, and nothing that could point to a family.</p>
        <FoundStrip />
      </section>

      {RACHEL_VIDEO_URL && (
        <section style={wide}>
          <p style={kicker}>Why I do this</p>
          <h2 style={h2}>60 seconds with Rachel.</h2>
          <div style={{ position: 'relative', aspectRatio: '16 / 9', maxWidth: 860, background: ink }}>
            <iframe src={RACHEL_VIDEO_URL} title="Why I do this — 60 seconds with Rachel" allow="encrypted-media; picture-in-picture" allowFullScreen style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
          </div>
        </section>
      )}

      {FAMILY_QUOTES.length > 0 && (
        <section style={wide}>
          <p style={kicker}>What families say</p>
          <div className="crp-quotes">
            {FAMILY_QUOTES.map((q) => (
              <figure key={q.quote}>
                <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption>{q.who} &middot; parent of a {q.childAge}-year-old</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div id="her-letter" style={{ scrollMarginTop: 80 }}><CaseReviewLong /></div>
      <CaseReviewVoices withoutLong exclude={TOP_VOICES.map((v) => v.quote)} title="More from families, after a Case Review" />
      <section style={{ maxWidth: 980, margin: '0 auto', padding: '8px 24px 0' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: soft, margin: '0 0 14px', textAlign: 'center' }}>And on Plan B&rsquo;s free tools</p>
        <div className="crp-quotes">
          {TESTIMONIALS.filter((t) => !t.detail.includes('Case Review')).map((t) => (
            <figure key={t.name}>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>{t.name} &middot; {t.detail}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5 · extras */}
      <section id="research" style={{ ...wide, scrollMarginTop: 80 }}>
        <p style={kicker}>The extra research</p>
        <h2 style={h2}>When the case calls for it, Rachel keeps digging.</h2>
        <p style={lede}>
          Before the call she reads the studies on what she finds. After it, she chases the open questions. And when a child needs it, the packet grows: medications checked against each other, the environment around your home, the school.
        </p>
        <p style={sampleFlag}>Sample — fictional child</p>
        <PacketThumbs docs={EXTRA_DOCS} sheets={EXTRA_SHEETS} />
      </section>

      {/* 6 · price + contrast */}
      <section id="book" style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(56px, 8vw, 96px) 24px 0', scrollMarginTop: 80 }}>
        <div style={{ border: `1px solid ${ink}`, background: '#FFFFFF', padding: '30px 28px', boxShadow: '10px 10px 0 var(--cream-soft)' }}>
          <p style={{ margin: 0, display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6vw, 64px)', lineHeight: 1 }}>$400</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: soft }}>one Case Review, everything included</span>
          </p>
          <Contrast />
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '12px 0 0' }}>
            Research before and after, the 90-minute-to-3-hour session, and the whole packet. After your Case Review, going over new labs is a <a href="https://calendly.com/rachel-planbforpans/new-meeting" style={{ color: teal }}><strong>Lab Review, $250</strong></a>.{' '}
            <a href="/packages" style={{ color: teal }}>What everything costs</a>.
          </p>
          <Capacity />
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '12px 0 20px', color: teal }}>
            If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.
          </p>
          <a href={BOOK} style={{ display: 'inline-block', padding: '14px 26px', background: teal, color: '#fff', textDecoration: 'none', fontSize: 'var(--t-body)', fontWeight: 600 }}>
            Book a Case Review
          </a>
        </div>
      </section>

      {/* 7 · FAQ */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(56px, 8vw, 88px) 24px 0' }}>
        <p style={kicker}>Questions</p>
        <h2 style={{ ...h2, margin: '0 0 20px' }}>What parents ask first</h2>
        <div className="crp-faq">
          {FAQ.map(([q, a], i) => (
            <details key={q} open={i < 3}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 8 · book */}
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(48px, 7vw, 80px) 24px 96px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px, 3.4vw, 38px)', lineHeight: 1.25, margin: '0 0 22px' }}>
          The free tools get you started. The Case Review gets you to the bottom of it.
        </p>
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 26px', alignItems: 'center', margin: 0 }}>
          <a href={BOOK} style={{ display: 'inline-block', padding: '14px 26px', background: teal, color: '#fff', textDecoration: 'none', fontSize: 'var(--t-body)', fontWeight: 600 }}>
            Book a Case Review
          </a>
          <a href={SIGNUP} style={{ color: teal, fontSize: 'var(--t-body)' }}>Start your free synthesis</a>
        </p>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: soft, margin: '18px 0 0' }}>
          Everything you upload to the free tools is ready for Rachel when you book.
        </p>
        <p className="tagline" style={{ fontSize: 'var(--t-h2)', lineHeight: 1.1, margin: '40px 0 0' }}>Together we get out.</p>
      </section>
    </main>
  )
}

const PAGE_CSS = `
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
