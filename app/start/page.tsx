import type { Metadata } from 'next'
import StepPage from '../_components/StepPage'
import { MintaChatFig } from '../_components/StepFigures'
import { SIGNUP_FREE } from '@/lib/plan-b-order'

// Step 1 of 5: sign up free (Rachel, 2026-12-14). One minute, no intake form: sign-up goes straight to Minta.
// Every signup button is the app's /signup link (SIGNUP_FREE).

export const metadata: Metadata = {
  title: 'Step 1: Sign up free | Plan B for PANS',
  description:
    'Step 1 of Plan B for PANS: sign up free in a minute. No intake form. You go straight to Minta, a PANS medical detective who remembers everything about your child and tells you which tests to get, free.',
  alternates: { canonical: '/start' },
}

export default function Page() {
  return (
    <StepPage
      n={1}
      title={<>Sign up free. <em>No intake form.</em></>}
      what="One minute. Then you go straight to Minta, and she learns about your child as you talk."
      how={[
        { h: 'Make a free account.', p: 'About a minute. No questionnaire to get through first.' },
        { h: 'Straight to Minta.', p: 'She asks what you have. Labs are the best place to start; a phone photo of the paper is fine.' },
        { h: 'Talk the way you talk.', p: 'Type it or say it out loud. She keeps every detail, so you never have to tell the story twice.' },
      ]}
      fig={<MintaChatFig />}
      figLabel="An example, made-up child"
      get={[
        <><b>Minta</b>, a PANS medical detective who remembers everything about your child.</>,
        <><b>The tests your child still needs</b>, free, as soon as you add labs: what, where, and why.</>,
        <><b>A one-minute nightly tracker</b>, so she can see what comes before the flares.</>,
      ]}
      getNote={<>Your child’s data is yours: never sold, deleted on request, shared only if you opt in. <a href="https://app.planbforpans.com/privacy">Privacy</a></>}
      cost={<p><b style={{ color: 'var(--ink)' }}>Free.</b> The tests sheet and the tracker are always free, and Minta is free to start.</p>}
      cta={{ label: 'Sign up free', href: `${SIGNUP_FREE}&from=start-page`, ext: true }}
      next={<>Next, add any labs you have. A phone photo is fine.</>}
    />
  )
}
