import type { Metadata } from 'next'
import StartSteps from '../StartSteps'
import { PA_CSS } from '../_css'
import { AUTISM_OG_IMAGE } from '@/lib/autism-site'
import { SIGNUP } from '../_site'

// Same store links as app/_components/GetTheApp.tsx (a client module, so not imported here).
const APP_STORE_URL = 'https://apps.apple.com/us/app/plan-b-for-pans/id6816483159'
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.planbforpans.app'
const DESC = 'A free one-minute nightly tracker and app for autism families: log words, signs, sleep, meltdowns, the gut and illness at home, add labs to get the tests still needed, free, and ask Minta anytime. Private; parents control what is shared.'
export const metadata: Metadata = {
  title: 'Free tracker & app',
  description: DESC,
  alternates: { canonical: 'https://planbforautism.com/free-tracker' },
  openGraph: { title: 'Free tracker & app · Plan B for Autism', description: DESC, url: 'https://planbforautism.com/free-tracker', siteName: 'Plan B for Autism', type: 'website', images: [AUTISM_OG_IMAGE] },
}

export default function Page() {
  return (
    <div className="pa">
      <style dangerouslySetInnerHTML={{ __html: PA_CSS }} />
      <StartSteps h="h1" />
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="cols">
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>Why a minute a night</span><h3>Patterns you can show</h3><ul><li>What came before a meltdown, a bad night or lost words</li><li>Which colds, foods or treatments line up with a change</li><li>A chart you can bring to the doctor</li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>On your phone</span><h3>The Plan B app</h3><ul><li><a href={APP_STORE_URL} style={{ color: 'var(--teal)' }}>Download on the App Store</a></li><li><a href={PLAY_STORE_URL} style={{ color: 'var(--teal)' }}>Get it on Google Play</a></li><li>Or <a href={SIGNUP} style={{ color: 'var(--teal)' }}>start free in your browser</a></li></ul></div>
            <div className="col"><span className="mono" style={{ color: 'var(--dusk2)' }}>Private</span><h3>Your child’s file is yours</h3><ul><li>Free, from a nonprofit</li><li>You choose what is shared, and with whom</li><li>Research uses patterns, never names</li></ul></div>
          </div>
          <p className="frame">Plan B is not a doctor. The tracker and Minta are education, not medical advice. Bring what you see to your child’s doctor.</p>
        </div>
      </section>
    </div>
  )
}
