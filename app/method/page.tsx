import type { Metadata } from 'next'
import NumberedPage from '../_components/NumberedPage'
import CarePath from '../_components/CarePath'
import BucketSection from '../_components/BucketSection'
import DirectoryCard from '../_components/DirectoryCard'
import { POSITIONING, POSITIONING_LINE, SEEN_SO_FAR_LABEL, SEEN_HEADLINE, SEEN_LINE, FIRST_PATTERN, FREE_CASE_REVIEW, RACHEL_EMAIL, STUCK_LINE, STUCK_CTA } from '@/lib/plan-b-order'

// /method — The Plan B Method (Rachel, 2026-11-29: "We need to explain the
// method to our madness, methodically."). The same five stops as everywhere
// else (lib/plan-b-order.ts), each with the thinking behind it. The care rules
// hold: household strep + Mycoplasma swabs first, one blood draw read together,
// genetics only if that blood is off (stop 3); Phase 1 biology toward normal,
// then Phase 2 tools (stop 5). Not medical advice; everything goes to the doctor.

export const metadata: Metadata = {
  title: 'The Plan B Method | Plan B for PANS',
  description:
    'The Plan B Method, in order: the Tracker, your free Synthesis, additional labs, a Case Review if you want it, then troubleshooting with Minta and tracking until you’re out.',
  alternates: { canonical: '/method' },
}

const APP = 'https://app.planbforpans.com'

export default function Method() {
  return (
    <NumberedPage
      kicker="Plan B for PANS · The method"
      title={<>The Plan B <em>Method.</em></>}
      lede={
        <>
          {POSITIONING} {POSITIONING_LINE}
          <span style={{ display: 'block', marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--rule)', fontFamily: 'var(--font-body)', fontSize: 'var(--t-body)', lineHeight: 1.65, color: 'var(--ink-soft)' }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 8 }}>{SEEN_SO_FAR_LABEL}</span>
            <span style={{ display: 'block', color: 'var(--ink)', marginBottom: 6 }}>{SEEN_HEADLINE}</span>
            {SEEN_LINE}
          </span>
        </>
      }
      tail={
        <>
          <section className="how in-view" id="care-path">
            <div className="how-in">
              <CarePath fig="The care path" />
            </div>
          </section>
          <BucketSection />
        </>
      }
      steps={[
        {
          label: 'The Tracker',
          title: <>The <em>Tracker.</em></>,
          body: (
            <>
              <p>
                Behaviors are symptoms. The rage, the sudden fears, the tics, the not sleeping, the refusing food are
                signs of what&rsquo;s happening in your child&rsquo;s body, often an infection or inflammation.
              </p>
              <p>
                One minute a night in the Plan B app. A few taps, or let Minta call you and just talk. {FIRST_PATTERN}
              </p>
              <p><a href="/get-app">Start the Tracker</a> &middot; <a href="/why-track">Why tracking gets us out</a></p>
            </>
          ),
        },
        {
          label: 'Your free Synthesis',
          title: <>Your free <em>Synthesis.</em></>,
          body: (
            <>
              <p>
                Gather every record and every lab, the old ones too, and especially the results you were told were
                normal. Phone photos are fine. Missing records? We write the request, and it opens in your own email.
              </p>
              <p>
                Minta reads everything at once and writes your free Synthesis: what the labs show, what&rsquo;s
                missing, and why each missing test matters.
              </p>
              <p><a href={`${APP}/signup`} rel="noopener">Upload labs</a> &middot; <a href="/sample-synthesis">See a sample Synthesis</a></p>
            </>
          ),
        },
        {
          label: 'Additional labs',
          title: <>Additional labs, <em>in order.</em></>,
          body: (
            <>
              <ul>
                <li>
                  <b>Swabs first, for the whole household.</b> Strep and Mycoplasma swabs for your child and everyone at
                  home, within about a week. A parent or sibling can carry strep without feeling sick.
                </li>
                <li>
                  <b>One blood draw, read together.</b> Infection, immune, inflammation and nutrient markers on the same
                  order, so they&rsquo;re read side by side.
                </li>
                <li>
                  <b>Genetics only as a second step.</b> Only if that blood comes back off, or your child reacts badly to
                  antimicrobial herbs or methylated supplements.
                </li>
              </ul>
              <p>Each test comes with its code, why it matters, and where to get it. <a href="/tests">See every test</a></p>
            </>
          ),
        },
        {
          label: 'Case Review, if you want it',
          title: <>Case Review, <em>if you want it.</em></>,
          body: (
            <>
              <p>
                Want a human hand on your child&rsquo;s case? Book with Rachel: for when you want to turbocharge healing,
                leave no stone unturned, or need someone to go through every record, every lab, every note, with you.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 26px', alignItems: 'center', marginTop: 10 }}>
                <a href="/case-review" className="cta-teal">What a Case Review is</a>
                <a href={FREE_CASE_REVIEW} className="link-sweep">Or apply for the free Case Review of the week &rarr;</a>
              </div>
            </>
          ),
        },
        {
          label: 'Keep going until you’re out',
          title: <>Keep troubleshooting with Minta, <em>and tracking until you&rsquo;re out.</em></>,
          body: (
            <>
              <ul>
                <li>
                  <b>Phase 1: the biology.</b> Address what the labs find, with your child&rsquo;s doctor, and retest
                  until the blood markers move back toward normal.
                </li>
                <li>
                  <b>Phase 2: whatever your child needs.</b> If symptoms persist once the markers are normal, other tools
                  chosen for your child: homeopathy, behavioral therapy, biomagnetism, phage therapy, craniosacral work,
                  and more.
                </li>
                <li>
                  <b>One change at a time, tracked.</b> Each change shows up against the nights around it, so your
                  child&rsquo;s behavior steers the next step. Ask Minta whenever you&rsquo;re stumped.
                </li>
              </ul>
              <p>Always with your child&rsquo;s doctor. Never stop or change a medication on your own.</p>
              <p>
                Every family&rsquo;s information, with names removed, shows patterns no single doctor can see. Nothing is
                published about one child, and no group smaller than 5 families is shown.{' '}
                <a href="/why-track#step-4">How your information is protected</a>
              </p>
              <DirectoryCard />
            </>
          ),
        },
      ]}
      close={
        <>
          <p className="np-quote" style={{ textAlign: 'left' }}>
            &ldquo;I truly believe there&rsquo;s an unlock, and we have to find it together: through tracking,
            through Plan B, through our children&rsquo;s trial and error. Together we get everyone out.&rdquo;
            <span>Rachel</span>
          </p>
          <p style={{ fontSize: 'var(--t-h3)', fontFamily: 'var(--font-display)', margin: '0 0 20px' }}>
            {STUCK_LINE} <a href={RACHEL_EMAIL} style={{ color: 'var(--teal)' }}>{STUCK_CTA} &rarr;</a>
          </p>
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--sand-dark)', fontStyle: 'italic', lineHeight: 1.6 }}>
            We&rsquo;re not doctors, and this isn&rsquo;t medical advice. It&rsquo;s how we think it through, made to
            take to your child&rsquo;s doctor.
          </p>
          <p className="tagline" style={{ fontSize: 'var(--t-h2)', lineHeight: 1.1, margin: '28px 0 0' }}>Together we get out.</p>
        </>
      }
    />
  )
}
