import type { Metadata } from 'next'
import NumberedPage from '../_components/NumberedPage'
import PrivacyPromise from '../_components/PrivacyPromise'
import { POSITIONING, POSITIONING_LINE, POSITIONING_WHY, SEEN_SO_FAR_LABEL, SEEN_HEADLINE, SEEN_LINE } from '@/lib/plan-b-order'
import { LADDER_LINE, LADDER_HOW, BEACON_LINE, RUNGS } from '@/lib/pathfinder-ladder'

// /why-track (Rachel, 2026-11-29): "We have to explain on our pages why
// behaviors lead us out, why tracking is essential, and why everyone's info,
// anonymized, will help us understand PANS, PANDAS and autism so we can pull
// each other out." Five steps, one idea each. The privacy wording in step 4
// matches the app's privacy policy (app.planbforpans.com/privacy#research) as
// published 2026-11-29; change both together.

export const metadata: Metadata = {
  title: 'Why tracking gets us out | Plan B for PANS',
  description:
    'Behaviors are symptoms. Why tracking them night after night matters, and how every family’s information, with names removed, helps us understand PANS, PANDAS and autism together.',
  alternates: { canonical: '/why-track' },
}

const APP = 'https://app.planbforpans.com'

export default function WhyTrack() {
  return (
    <NumberedPage
      tail={<PrivacyPromise />}
      kicker="Plan B for PANS · Why we track"
      title={<>Why tracking <em>gets us out.</em></>}
      lede={
        <>
          {POSITIONING} {POSITIONING_LINE}
          <span style={{ display: 'block', marginTop: 14, fontSize: 'var(--t-body)', fontFamily: 'var(--font-body)', lineHeight: 1.65, color: 'var(--ink-soft)' }}>{POSITIONING_WHY}</span>
          <span style={{ display: 'block', marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--rule)', fontFamily: 'var(--font-body)', fontSize: 'var(--t-body)', lineHeight: 1.65, color: 'var(--ink-soft)' }}>
            <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--teal)', marginBottom: 8 }}>{SEEN_SO_FAR_LABEL}</span>
            <span style={{ display: 'block', color: 'var(--ink)', marginBottom: 6 }}>{SEEN_HEADLINE}</span>
            {SEEN_LINE}
          </span>
        </>
      }
      steps={[
        {
          label: 'Behaviors are symptoms',
          title: <>Behaviors are <em>symptoms.</em></>,
          body: (
            <>
              <p>
                The rage, the sudden fears, the tics, the not sleeping, the refusing food. In PANS, these aren&rsquo;t
                &ldquo;bad behavior.&rdquo; They&rsquo;re signs of what&rsquo;s happening in your child&rsquo;s body,
                often an infection or inflammation.
              </p>
              <p>
                That makes them clues, and the unlock. When you write them down, patterns appear: the meltdowns that
                follow a cold, the bad week after a sibling&rsquo;s strep, the evenings that crash after a long school
                day, what changed when a medicine started or stopped. Labs give a snapshot. Behaviors, tracked night
                after night, show the movie.
              </p>
            </>
          ),
        },
        {
          label: 'Why behaviors lead us out',
          title: <>Behavior is the signal <em>that moves first.</em></>,
          body: (
            <>
              <p>
                It often shifts before a lab does. And it shifts between appointments, when nobody is measuring
                anything else.
              </p>
              <p>Tracked night after night, it shows what sets a flare off and what calms it:</p>
              <ul>
                <li><b>Illness at home.</b> A cold, a sibling&rsquo;s strep, a parent&rsquo;s cough.</li>
                <li><b>A medicine started or stopped.</b> And what the nights looked like after.</li>
                <li><b>Mold.</b> A new house, a wet basement, a classroom.</li>
                <li><b>Food.</b> What was eaten, what was refused, the hungry afternoons.</li>
                <li><b>Sleep.</b> How long, how broken, how hard to get there.</li>
              </ul>
              <p>We think that&rsquo;s where the way out starts: seeing what your child&rsquo;s body is reacting to.</p>
            </>
          ),
        },
        {
          label: 'Why tracking is essential',
          title: <>Memory blurs. <em>A page doesn&rsquo;t.</em></>,
          body: (
            <ul>
              <li><b>Memory blurs.</b> After a hard month, the bad nights run together and the good ones are forgotten.</li>
              <li><b>A doctor believes a pattern on a page.</b> &ldquo;Rage three nights after every cold&rdquo; lands differently with the dates next to it.</li>
              <li><b>One minute a night is enough.</b> A few taps: how today went, sleep, anything new, anyone sick at home. Or let Minta call you and just talk.</li>
              <li><b>Three nights gives a first look at your child&rsquo;s trends.</b> At seven, full analytics: what comes before flares, and what helps.</li>
            </ul>
          ),
        },
        {
          label: 'Why everyone’s information matters',
          title: <>One family sees one child. <em>Together, we see the pattern.</em></>,
          body: (
            <>
              <p>
                Hundreds of families together can show which behaviors go with which infections, and what actually
                helped: patterns no single doctor can see from one exam room. That&rsquo;s how we learn about PANS,
                PANDAS and autism, and what we learn goes back to every family.
              </p>
              <div className="np-box">
                <p className="np-box-h">How your information is protected</p>
                <p>
                  We use every family&rsquo;s information, with names and identifying details removed, to find
                  patterns and publish them as combined numbers. We never publish anything about one child, and no
                  group smaller than 5 families is shown.
                </p>
                <p>
                  &ldquo;Names and identifying details removed&rdquo; means no names, contact details, exact birth
                  dates, photos, videos or free-text notes go into the numbers.
                </p>
                <p>
                  You can leave your family out at any time: open <b>Settings</b> and choose <b>Leave my family out of
                  research numbers</b>. It applies from the next count onward.
                </p>
                <p style={{ margin: 0 }}>
                  <a href={`${APP}/privacy#research`} rel="noopener">Read the research section of our privacy policy</a>
                </p>
              </div>
            </>
          ),
        },
        {
          label: 'Together we get out',
          title: <span className="tagline" style={{ color: 'inherit' }}>Together we get out.</span>,
          body: (
            <>
              <p className="np-quote">
                &ldquo;I truly believe there&rsquo;s an unlock, and we have to find it together: through tracking,
                through Plan B, through our children&rsquo;s trial and error. Together we get everyone out.&rdquo;
                <span>Rachel</span>
              </p>
              <div className="np-box">
                <p className="np-box-h">The Pathfinder ladder</p>
                <p><b>{LADDER_LINE}</b></p>
                <p>{LADDER_HOW}</p>
                <ol className="np-ladder" aria-label="The ranks and the nights for each">
                  {RUNGS.map((r) => (
                    <li key={r.rank}><span>{'years' in r ? `${r.years} yr${r.years === 1 ? '' : 's'}` : r.nights}</span><b>{r.rank}</b></li>
                  ))}
                </ol>
                <p style={{ margin: 0 }}>{BEACON_LINE}</p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 26px', alignItems: 'center' }}>
                <a href="/get-app" className="cta-teal">Start the Tracker &mdash; free</a>
                <a href="/method" className="link-sweep">See how the Plan B Method works &rarr;</a>
              </div>
            </>
          ),
        },
      ]}
    />
  )
}
