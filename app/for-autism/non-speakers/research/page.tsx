import type { Metadata } from 'next'
import ResearchFeed from '../ResearchFeed'
import { Signup, hubCss } from '../NonSpeakersHub'
import { RESEARCH } from '@/content/nonspeaker-research'

const URL = 'https://planbforpans.com/for-autism/non-speakers/research'
const DESC = 'New research on non-speaking and minimally verbal autistic children, in plain language: what each study found, what it could mean for your child, and how strong the evidence is.'

export const metadata: Metadata = {
  title: 'New research for non-speakers · Plan B for Autism',
  description: DESC,
  alternates: { canonical: URL, types: { 'application/rss+xml': `${URL}/feed.xml` } },
  openGraph: { title: 'New research for non-speakers', description: DESC, url: URL, siteName: 'Plan B for Autism', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'New research for non-speakers', description: DESC },
}

export default function Page() {
  return (
    <main className="ns">
      <style dangerouslySetInnerHTML={{ __html: hubCss }} />
      <header className="hero" style={{ paddingBottom: 40 }}>
        <div className="w">
          <p className="crumb"><a href="/for-autism">Plan B for Autism</a> / <a href="/for-autism/non-speakers">Interventions for non-speakers</a> / Research</p>
          <h1 style={{ marginTop: 30, fontSize: 'clamp(46px,9vw,96px)' }}>New research <span>for non-speakers</span></h1>
          <p className="hub">Every study we add to the hub, newest first: what it found, what it could mean for your child, and how strong it is.</p>
          <p className="crumb" style={{ marginTop: 10 }}>{RESEARCH.length} studies. <a href="/for-autism/non-speakers/research/feed.xml">Follow by RSS</a></p>
        </div>
      </header>
      <section style={{ paddingTop: 40 }}>
        <div className="w">
          <ResearchFeed hubHref="/for-autism/non-speakers" />
          <Signup />
          <p className="nma" style={{ maxWidth: 720, margin: '30px 0 90px' }}><b>Not medical advice.</b> A map to build with your child’s doctor and speech therapist. Found a study we should add? <a href="/contact">Tell us</a>.</p>
        </div>
      </section>
    </main>
  )
}
