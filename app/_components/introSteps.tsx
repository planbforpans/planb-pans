import type { NumberedStep } from './NumberedPage'

// The five introductions, in order (Rachel, 2026-11-29): Plan B, Minta, behaviors are
// symptoms, what tracking unlocks, the Case Review. How families then USE Plan B is
// the one order in lib/plan-b-order.ts (PlanBTrack). Each is a headline, one
// sentence and one link. Shared by the homepage and /start.
export const INTRO_STEP_CONTENT: NumberedStep[] = [
  {
    label: 'What Plan B is',
    title: <>For the kids <em>the protocol didn&rsquo;t fix.</em></>,
    body: (
      <>
        <p>PANS has a protocol, and when it works it&rsquo;s a miracle. Plan B for PANS is for the families it hasn&rsquo;t gotten all the way better.</p>
        <p><a className="go" href="/method">See how the Plan B Method works &rarr;</a></p>
      </>
    ),
  },
  {
    label: 'Meet Minta',
    title: <>Meet Minta. <em>She&rsquo;s there every day.</em></>,
    body: (
      <>
        <p>Minta, Plan B&rsquo;s AI helper, reads your child&rsquo;s labs and story, writes your free Synthesis, and troubleshoots with you every day.</p>
        <p className="fine">Minta starts free. After that you pay only for your own use: what the AI costs, plus 25% to keep Minta running.</p>
        <p><a className="go" href="https://app.planbforpans.com/try" rel="noopener">Ask Minta now &rarr;</a></p>
      </>
    ),
  },
  {
    label: 'Behaviors are symptoms',
    title: <>Behaviors are symptoms. <em>And they&rsquo;re the unlock.</em></>,
    body: (
      <>
        <p>The rage, the fears, the tics, the sleep, the food: tracked one minute a night, they show what sets a flare off and what calms it.</p>
        <p><a className="go" href="/why-track">Why tracking gets us out &rarr;</a></p>
      </>
    ),
  },
  {
    label: 'What tracking unlocks',
    title: <>Track 7 nights. <em>See your child&rsquo;s first pattern.</em></>,
    body: (
      <>
        <p>And see what we&rsquo;re finding across families before anyone else. Keep tracking to keep your access.</p>
        <p><a className="go" href="/get-app">Start tracking tonight &rarr;</a></p>
      </>
    ),
  },
  {
    label: 'The Case Review',
    title: <>The free tools get you started. <em>The Case Review gets you to the bottom of it.</em></>,
    body: (
      <>
        <p>Rachel goes through your child&rsquo;s whole record herself, birth to now.</p>
        <p><a className="go" href="/case-review">What a Case Review is &rarr;</a></p>
        <p className="fine">Or <a href="/case-review/free">apply for the free Case Review of the week</a>, walked through on the Plan B podcast.</p>
      </>
    ),
  },
]
