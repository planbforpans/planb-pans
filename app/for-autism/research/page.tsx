import type { Metadata } from 'next'
import ResearchClient from '../../research/ResearchClient'
import { fetchFindings, fetchStudies, fetchTrials } from '../../../lib/research-data'

export const revalidate = 600

// Same research page as planbforpans.com/research, in the autism site's chrome. Canonical stays on planbforpans.com.
export const metadata: Metadata = {
  title: 'New research',
  description: 'Weekly findings from families tracking together, Plan B studies you can join, and recruiting pediatric trials on autism, PANS, PANDAS and tics.',
  alternates: { canonical: 'https://planbforpans.com/research' },
}

export default async function Page() {
  const [findings, studies, trials] = await Promise.all([fetchFindings(), fetchStudies(), fetchTrials()])
  return <ResearchClient findings={findings} studies={studies} trials={trials} />
}
