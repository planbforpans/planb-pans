import type { Metadata } from 'next'
import { allProviders, cityLine, displayCredentials } from '@/lib/directory/data'
import { APP_ORIGIN } from '@/lib/directory/shared'
import DirectorySearch from '../_components/DirectorySearch'
import s from '../directory.module.css'

export const metadata: Metadata = {
  title: 'Rate Your PANS Doctor — Plan B for PANS',
  description:
    'Seen a doctor for PANS or PANDAS? Rate them with stars and a few words, so the next family knows who helped, who takes insurance, and what each doctor is best at.',
  alternates: { canonical: '/directory/rate' },
}

// Where "Rate your doctor" leads: from the directory, the app's More menu and
// the Sunday recap email. Find the doctor, then rate them on their page.
export default function RatePage() {
  const entries = allProviders.map((p) => ({
    slug: p.slug,
    name: displayCredentials(p),
    where: cityLine(p),
    haystack: [p.name, p.practice, p.address.city, p.address.state, ...p.specialties].filter(Boolean).join(' ').toLowerCase(),
  }))

  return (
    <main className={s.page}>
      <section className={`${s.hero} graph-paper`}>
        <div className={s.heroIn}>
          <p className={s.crumbs}><a href="/directory">Directory</a> / Rate your doctor</p>
          <h1 className={s.h1}>
            Rate your <em>PANS doctor.</em>
          </h1>
          <p className={s.lede}>
            Stars and a few honest words. Did they help? Did they take insurance? What are they best at? Every review helps the
            next family find the right doctor sooner.
          </p>
        </div>
      </section>

      <div className={s.wrap}>
        <p className={s.sectionLabel}>1 · Find your doctor</p>
        <DirectorySearch entries={entries} hrefSuffix="?rate=1#reviews" placeholder="Type your doctor’s name, practice or city…" />

        <p className={s.sectionLabel} style={{ marginTop: 44 }}>2 · What you&rsquo;ll be asked</p>
        <ol className={s.prose} style={{ paddingLeft: 22, margin: 0 }}>
          <li>Stars, 1 to 5, and a few words about your experience.</li>
          <li>Did they help? Yes, somewhat, or no.</li>
          <li>Insurance: in-network, some covered, or out-of-network / cash.</li>
          <li>Their main strengths: listens, knows PANS, orders the right tests, treats infections, open to integrative, responsive, explains clearly, or your own words.</li>
          <li>In person or telehealth, and the year you were seen.</li>
        </ol>

        <div className={s.notice} style={{ marginTop: 32 }}>
          <strong>Private by design.</strong> You choose to show your first name or just your initial, plus your state. Please
          don&rsquo;t use your child&rsquo;s name. Rachel reads every review before it shows, and honest reviews stay up, good or bad.{' '}
          <a href="/directory/review-policy">Review policy</a>. You&rsquo;ll need a free Plan B account to post;{' '}
          <a href={`${APP_ORIGIN}/signup`}>create one here</a>.
        </div>
      </div>
    </main>
  )
}
