import type { Metadata } from 'next'
import NumberedPage from '../_components/NumberedPage'
import PlanBTrack from '../_components/PlanBTrack'
import CarePath from '../_components/CarePath'
import BucketSection from '../_components/BucketSection'
import DirectoryCard from '../_components/DirectoryCard'

// /method — The Plan B Method (Rachel, 2026-11-29: "We need to explain the
// method to our madness, methodically."). Eight steps, one per section. The
// order follows the care rules: household strep + Mycoplasma swabs first, one
// blood draw read together, genetics only if that blood is off (step 4);
// Phase 1 biology toward normal, then Phase 2 tools (step 5); behavior steers
// the next step (step 6). Not medical advice; everything goes to the doctor.

export const metadata: Metadata = {
  title: 'The Plan B Method | Plan B for PANS',
  description:
    'The Plan B Method, step by step: track the behaviors, gather everything, read it all together, find the drivers in order, treat them in order, track what moves, learn together, and the Case Review when you’re stuck.',
  alternates: { canonical: '/method' },
}

const APP = 'https://app.planbforpans.com'

export default function Method() {
  return (
    <NumberedPage
      kicker="Plan B for PANS · The method"
      title={<>The Plan B <em>Method.</em></>}
      lede="Eight steps, in order, one at a time. This is how we think through a child’s PANS. It isn’t medical advice: everything here is made to take to your child’s doctor."
      after={<PlanBTrack fig="The Plan B track · where you get on" />}
      tail={
        <>
          {/* Moved here from the homepage (2026-11-29). */}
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
          label: 'Track the behaviors',
          title: <>Track the <em>behaviors.</em></>,
          body: (
            <>
              <p>
                Behaviors are symptoms. The rage, the sudden fears, the tics, the not sleeping, the refusing food:
                in PANS they&rsquo;re signs of what&rsquo;s happening in your child&rsquo;s body, often an infection
                or inflammation.
              </p>
              <p>
                One minute a night in the Plan B app. A few taps, or let Minta call you and just talk. It&rsquo;s the
                thread that ties every other step together.
              </p>
              <p><a href="/why-track">Why tracking gets us out</a></p>
            </>
          ),
        },
        {
          label: 'Gather everything',
          title: <>Gather <em>everything.</em></>,
          body: (
            <>
              <p>
                Every record and every lab, the old ones too, and especially the results you were told were normal.
                Phone photos are fine.
              </p>
              <p>
                Then the timeline, birth to now: when things changed, what illnesses came first, what you&rsquo;ve
                already tried.
              </p>
              <p>
                Missing records? Plan B helps you ask for them. We write the records request, and it opens in your
                own email, ready to send.
              </p>
            </>
          ),
        },
        {
          label: 'Read it all together',
          title: <>Read it all <em>together.</em></>,
          body: (
            <>
              <p>
                Minta reads everything at once and writes your free Synthesis: what the labs show, what&rsquo;s
                missing, and why each missing test matters, with its code so your doctor can order it.
              </p>
              <p><a href="/sample-synthesis">See a sample Synthesis</a></p>
            </>
          ),
        },
        {
          label: 'Find the drivers, in order',
          title: <>Find the drivers, <em>in order.</em></>,
          body: (
            <>
              <p>Phase 1 starts with the biology, and the order matters:</p>
              <ul>
                <li>
                  <b>Swabs first, for the whole household.</b> Strep and Mycoplasma swabs for your child and everyone at
                  home, all within about a week. Antibodies show the body met a germ; a swab shows whether it&rsquo;s
                  still there. A parent or sibling can carry strep without feeling sick.
                </li>
                <li>
                  <b>One blood draw, read together.</b> Infection, immune and inflammation markers, plus nutrient markers,
                  on the same order, so they&rsquo;re read side by side.
                </li>
                <li>
                  <b>Genetics only as a second step.</b> Only if that blood comes back off, or your child reacts badly to
                  antimicrobial herbs or methylated supplements.
                </li>
              </ul>
            </>
          ),
        },
        {
          label: 'Treat the drivers, in order',
          title: <>Calm the immune system. <em>Treat the drivers, in order.</em></>,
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
                  <b>One change at a time.</b> So you can see what each one does.
                </li>
              </ul>
              <p>
                Always with your child&rsquo;s doctor. Never stop or change a medication on your own.
              </p>
              <DirectoryCard />
            </>
          ),
        },
        {
          label: 'Track what moves',
          title: <>Track <em>what moves.</em></>,
          body: (
            <>
              <p>
                The tracker records what helped and what didn&rsquo;t. A new medicine, a supplement, a week of illness
                at home: each one shows up against the nights around it.
              </p>
              <p>
                That&rsquo;s how we recommend as we go. Your child&rsquo;s behavior steers the next step.
              </p>
            </>
          ),
        },
        {
          label: 'Learn together',
          title: <>Learn <em>together.</em></>,
          body: (
            <>
              <p>
                One family sees one child. Every family&rsquo;s information, with names and identifying details
                removed, shows patterns no single doctor can see: which behaviors go with which infections, and what
                families tried.
              </p>
              <p>
                What we learn feeds back to every family. Nothing is ever published about one child, and no group
                smaller than 5 families is shown. <a href="/why-track#step-4">How your information is protected</a>
              </p>
            </>
          ),
        },
        {
          label: 'When you’re stuck',
          title: <>When you&rsquo;re stuck: <em>the Case Review.</em></>,
          body: (
            <>
              <p>
                The free tools get you started. The Case Review gets you to the bottom of it. Rachel goes through your
                child&rsquo;s whole record herself, birth to now, and works out the order of operations with you: what
                to do first, what can wait, and the testing to run, coded for insurance.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 26px', alignItems: 'center', marginTop: 10 }}>
                <a href="/case-review" className="cta-teal">What a Case Review is</a>
                <a href={`${APP}/signup`} rel="noopener" className="link-sweep">Or start free &rarr;</a>
              </div>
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
          <p style={{ fontSize: 'var(--t-small)', color: 'var(--sand-dark)', fontStyle: 'italic', lineHeight: 1.6 }}>
            We&rsquo;re not doctors, and this isn&rsquo;t medical advice. It&rsquo;s how we think it through, made to
            take to your child&rsquo;s doctor.
          </p>
        </>
      }
    />
  )
}
