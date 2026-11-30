import CaseReviewVoices, { CaseReviewLong } from '../_components/CaseReviewVoices'
import { Compare, PACKET_CSS, PacketThumbs } from './Packet'
import Showcase from './Showcase'
import { SHOWCASE_CSS } from './showcase-css'
import { EXTRA_SHEETS, FoundStrip, RESEARCH_CSS } from './Research'
import { EXTRA_DOCS } from './packet-data'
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
//    families done wasting time; Rachel works as a medical investigator (her
//    approach, not a license); the parent leaves equipped to advocate. The free
//    tools get one line. The packet is shown, with an invented child (Wren).

export const metadata = {
  title: 'The Case Review | Plan B for PANS',
  description:
    'For families done wasting time who want to get to the bottom of it. Rachel works your child’s whole case like a medical investigator — every lab, every note, birth to now — and hands you the findings in writing: a decision tree, the tests to order with codes and the words to use, doctor letters, who to see and why.',
}

const ink = '#1F2424'
const teal = '#2E6E70'
const soft = '#505858'
const rule = '#E1E5E4'
const cream = '#FFFFFF'

const BOOK = 'https://app.planbforpans.com/book/case-review?source=website-case-review'
const SIGNUP = 'https://app.planbforpans.com/signup'

const TIME: [string, string, string][] = [
  ['Before', 'Research', 'She reads everything and looks up the latest studies on what she finds'],
  ['The session', '90 min – 3 hours', 'With Rachel, on your child’s case'],
  ['After', 'More research', 'On the open questions, then follow-up in writing'],
]

const STEPS: [string, string][] = [
  ['You send everything', 'Every lab, every discharge summary, every portal screenshot, the protocol someone put your child on two years ago. Photographs of paper are fine. There is no tidy format and you do not need to organize it first. If records are missing, Rachel writes the requests for you.'],
  ['Rachel researches the case', 'Birth to now, in order, as one story rather than a stack of appointments. What was abnormal, what was trending the wrong way, what was ordered and never resulted, what was tried and what happened after, and what has never been run at all. She looks up the latest studies on what she finds.'],
  ['You talk', '90 minutes to 3 hours, with Rachel. You fill in what no record holds — what the pregnancy was like, what changed and when, what helped for two weeks and then stopped. You ask everything you have been saving up.'],
  ['Rachel researches again, and you get the packet', 'After the call she researches the open questions, then sends the findings in writing, with everything you need to act on them yourself. She checks in afterward, and Minta has the whole review loaded.'],
]

export default function Page() {
  return (
    <main className={hand.variable} style={{ background: cream, color: ink, fontFamily: 'var(--font-body)', overflowX: 'clip' }}>
      <style>{PACKET_CSS + SHOWCASE_CSS + RESEARCH_CSS}</style>
      <section style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(36px, 7vw, 86px) 24px 10px' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-small)', letterSpacing: '.22em', textTransform: 'uppercase', color: soft, marginBottom: 18 }}>
          The Case Review
        </p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 68px)', lineHeight: 1.06, fontWeight: 500, margin: 0 }}>
          For families who are done wasting time and want to get to the bottom of&nbsp;it.
        </h1>
        <div style={{ marginTop: 26, maxWidth: 660, borderInlineStart: `2px solid ${teal}`, paddingInlineStart: 20 }}>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: 0 }}>
            I work as a medical investigator. I take your child&rsquo;s whole case &mdash; every
            lab, every note, every record, the birth-to-now timeline, everything that was tried
            and what happened after &mdash; and work it the way an investigator works a case:
            what fits, what doesn&rsquo;t, what was never checked, and why. I research it
            before we talk, we spend 90 minutes to 3 hours on it together, and I research
            the open questions again afterward.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '14px 0 0' }}>
            Then I hand you the findings in writing, and I teach you to use them: exactly which
            tests to ask for, the codes, the reason for each one, the words to use when a doctor
            pushes back, who to see and why, and the options beyond the standard &mdash; phage,
            homeopathy, biomagnetism, supplements &mdash; in the order they make sense. You walk
            out able to advocate for your child, not dependent on us.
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
          <ol style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 1, background: rule, border: `1px solid ${rule}` }}>
            {TIME.map(([k, big, small]) => (
              <li key={k} style={{ background: 'var(--cream-light)', padding: '10px 12px' }}>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: soft }}>{k}</span>
                <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 2.4vw, 26px)', lineHeight: 1.15, color: teal, margin: '3px 0 2px' }}>{big}</span>
                <span style={{ display: 'block', fontSize: 14, lineHeight: 1.4, color: soft }}>{small}</span>
              </li>
            ))}
          </ol>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0' }}>
            Rachel researches the whole case, you talk for 90 minutes to 3 hours, and you leave with the full packet: action items, a decision tree, the tests to order with codes and what to say, doctor letters, your timeline, who to see and why. <a href="#packet" style={{ color: teal }}>See what&rsquo;s in it</a>.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.55, margin: '12px 0 0', color: teal }}>
            &ldquo;If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.&rdquo; &mdash; Rachel
          </p>
          <p style={{ margin: '14px 0 0', fontSize: 'var(--t-body)' }}>
            <a href={BOOK} style={{ color: teal, fontWeight: 600 }}>Book a Case Review &rarr;</a>
          </p>
        </div>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, marginTop: 18, color: soft, maxWidth: 640 }}>
          For many families, <a href={SIGNUP} style={{ color: teal }}>the free synthesis, tracker and Minta</a> are enough. This is the deeper read.
        </p>
      </section>

      <section style={{ maxWidth: 760, margin: '0 auto', padding: '48px 24px 0' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 26px' }}>What happens</h2>
        {STEPS.map(([h, b], i) => (
          <div key={h} style={{ display: 'flex', gap: 20, paddingBottom: 26, marginBottom: 26, borderBottom: i < STEPS.length - 1 ? `1px solid ${rule}` : 'none' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-small)', color: teal, paddingTop: 4, minWidth: 28 }}>{`0${i + 1}`}</div>
            <div>
              <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 700, margin: '0 0 7px' }}>{h}</h3>
              <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: 0 }}>{b}</p>
            </div>
          </div>
        ))}
      </section>

      <CaseReviewVoices withoutLong />

      <section id="packet" style={{ background: 'var(--cream-light)', borderTop: `1px solid ${rule}`, borderBottom: `1px solid ${rule}`, margin: '20px 0 0', scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 12px' }}>What you walk away with</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 12px', maxWidth: 820 }}>The findings, and everything you need to fight for your child with them.</h2>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '0 0 12px', maxWidth: 700 }}>
            About thirty pages, written for your child alone. Yours to keep, and to hand to any doctor. Every page is built so that you can act on it yourself.
          </p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--signal)', margin: '0 0 36px' }}>Sample — fictional child. &ldquo;Wren&rdquo; is invented.</p>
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

      <section id="research" style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px 0', scrollMarginTop: 80 }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 12px' }}>The extra research</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 12px', maxWidth: 860 }}>When the case calls for it, Rachel keeps digging.</h2>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '0 0 12px', maxWidth: 700 }}>
          Before the call she reads the studies on what she finds. After it, she chases the open questions. And when a child needs it, the packet grows: the medications checked against each other, the environment around your home, the school.
        </p>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--signal)', margin: '0 0 36px' }}>Sample — fictional child</p>
        <PacketThumbs docs={EXTRA_DOCS} sheets={EXTRA_SHEETS} />
      </section>

      <section style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px 0' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 12px' }}>From real Case Reviews</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 12px', maxWidth: 860 }}>The kind of thing a whole-case read turns up.</h2>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '0 0 30px', maxWidth: 700 }}>
          Details are changed and generalized. No names, ages, places or dates, and nothing that could point to a family.
        </p>
        <FoundStrip />
      </section>

      <section style={{ maxWidth: 1180, margin: '0 auto', padding: 'clamp(48px, 7vw, 88px) 16px 0' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.2em', textTransform: 'uppercase', color: teal, margin: '0 0 12px' }}>Two different things</p>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 12px', maxWidth: 820 }}>The free synthesis reads your labs. The Case Review works the whole case.</h2>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '0 0 30px', maxWidth: 700 }}>
          The synthesis is a good first read, and it is free. The Case Review is a person &mdash; one who has done this for her own family and does it for families every week &mdash; reading everything, finding what is missing, and handing you a plan you can carry into any office.
        </p>
        <Compare />
      </section>

      <CaseReviewLong />

      <section style={{ maxWidth: 760, margin: '0 auto', padding: '56px 24px 0' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 20px' }}>What it is not</h2>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.65, color: soft }}>
          Rachel is not a doctor. A Case Review is not a diagnosis, not a prescription and
          not a second opinion from a physician. &ldquo;Medical investigator&rdquo; describes how she
          works, not a license. Nothing in it is medical advice. It is a
          careful read of a record and a set of questions worth asking, written so that you
          can take them to your child&rsquo;s own clinicians &mdash; who remain the people who
          decide what is tested and what is treated.
        </p>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.65, color: soft, marginTop: 16 }}>
          It also will not tell you your child will get better. Nobody can tell you that.
          What it can do is make sure the next decision is being made with the whole
          picture in front of you instead of a slice of it.
        </p>
      </section>

      <section style={{ maxWidth: 760, margin: '0 auto', padding: '46px 24px 0' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--t-h2)', fontWeight: 500, margin: '0 0 20px' }}>Where the money goes</h2>
        <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.65, color: soft }}>
          Plan B for PANS is a 501(c)(3) nonprofit. The Case Review is the only thing we
          charge for, and it is what pays for everything that is free &mdash; the vault, the
          daily tracker, Minta, and the synthesis every family gets without being asked
          for anything. It funds the hours, the lab-reading and the software. Nobody takes
          a dividend.
        </p>
      </section>

      <section style={{ maxWidth: 760, margin: '0 auto', padding: '46px 24px 96px' }}>
        <div style={{ border: `1px solid ${rule}`, background: '#FFFFFF', padding: '30px 28px' }}>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '0 0 18px' }}>
            A Case Review is <strong>$400</strong>, and includes the research before and after, the 90-minute-to-3-hour
            session, and the whole packet. After your Case Review, going over new labs is a <a href="https://calendly.com/rachel-planbforpans/new-meeting" style={{ color: teal }}><strong>Lab Review, $250</strong></a>.{' '}
            <a href="/packages" style={{ color: teal }}>What everything costs</a>.
          </p>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, margin: '0 0 18px', color: teal }}>
            If it isn&rsquo;t worth it to you, tell me within 14 days and I&rsquo;ll refund you in full.
          </p>
          <a href={BOOK} style={{ display: 'inline-block', padding: '14px 26px', background: teal, color: '#fff', textDecoration: 'none', fontSize: 'var(--t-body)', fontWeight: 600 }}>
            Book a Case Review
          </a>
          <p style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: soft, margin: '20px 0 0' }}>
            Not sure yet? <a href={SIGNUP} style={{ color: teal }}>Start with the free synthesis</a> &mdash;
            it costs nothing and it is the same record we would read.
          </p>
        </div>
      </section>
    </main>
  )
}
