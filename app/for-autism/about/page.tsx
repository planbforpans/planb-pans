import type { Metadata } from 'next'
import AboutClient from '../../about/AboutClient'

// Same About page as planbforpans.com/about, in the autism site's chrome. Canonical stays on planbforpans.com.
export const metadata: Metadata = {
  title: 'About Rachel',
  description: 'The mom behind Plan B: Rachel Johnson taught herself the field at 2am to help her own three children when the system couldn’t. Why she built Minta, and who Plan B is for.',
  alternates: { canonical: 'https://planbforpans.com/about' },
}

export default function Page() {
  return <AboutClient />
}
