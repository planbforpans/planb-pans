// Trust & Safety: the plain-words version of who runs Plan B, what is free,
// and what happens to a family's data. Rachel, 2026-12-12. Every line here is
// a summary of app.planbforpans.com/privacy and /terms; keep them in step.

export const metadata = {
  title: 'Trust & Safety · Plan B for PANS',
  description:
    'Who runs Plan B for PANS, what is free and what is paid, which companies handle your child’s information, how Minta uses AI, and how to delete everything in one step.',
  alternates: { canonical: 'https://planbforpans.com/trust' },
  robots: { index: true, follow: true },
}

const ink = '#1F2424'
const teal = '#2E6E70'
const soft = '#505858'
const muted = '#7C8585'
const rule = '#d4cbb6'

const h2: React.CSSProperties = {
  fontFamily: 'var(--font-cormorant)',
  fontWeight: 400,
  fontSize: 'clamp(26px, 3.6vw, 34px)',
  color: ink,
  letterSpacing: '-0.01em',
  margin: '0 0 14px',
}
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.85, color: soft, margin: '0 0 14px', fontWeight: 300 }
const strong: React.CSSProperties = { color: ink, fontWeight: 600 }
const li: React.CSSProperties = { fontSize: 16, lineHeight: 1.75, color: soft, margin: '0 0 10px', fontWeight: 300 }
const link: React.CSSProperties = { color: teal, textDecoration: 'underline' }

const PROVIDERS: Array<[string, string]> = [
  ['Supabase', 'stores your account and your child’s file'],
  ['Vercel', 'runs the website and the app'],
  ['Anthropic', 'runs Minta (Minta is built on Claude)'],
  ['Groq or OpenAI', 'turn voice notes into text; the recording is not kept'],
  ['Twilio', 'texts and the optional nightly phone call'],
  ['Resend', 'sends email'],
  ['Stripe', 'payments and donations; Plan B never sees your card number'],
]

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section style={{ borderTop: `1px solid ${rule}`, padding: '40px 0 8px' }}>
      <p style={{ fontSize: 11, letterSpacing: '0.3em', color: muted, margin: '0 0 10px', fontWeight: 500 }}>{n}</p>
      <h2 style={h2}>{title}</h2>
      {children}
    </section>
  )
}

export default function TrustPage() {
  return (
    <main style={{ background: 'var(--cream)', color: ink }}>
      <section style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(56px, 9vw, 104px) 24px 32px' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.36em', textTransform: 'uppercase', color: muted, marginBottom: 16, fontWeight: 500 }}>
          Trust &amp; Safety
        </p>
        <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(38px, 7vw, 62px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.04, margin: '0 0 20px' }}>
          Your child&rsquo;s story is safe here.
        </h1>
        <p style={{ ...p, fontSize: 18 }}>
          Plain answers to the questions parents ask before they trust anyone with their child&rsquo;s
          health: who runs Plan B, what it costs, where the information goes, and how to take it all back.
        </p>
      </section>

      <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px 120px' }}>
        <Block n="01" title="Who runs Plan B">
          <p style={p}>
            Plan B for PANS is a <span style={strong}>registered 501(c)(3) nonprofit</span> (EIN 42-2258077),
            based in Boulder, Colorado. It was founded by <span style={strong}>Rachel Johnson</span>, a parent
            who has walked the PANS road, and it is governed by a board of directors.
          </p>
          <p style={p}>
            Plan B has no investors and no owners. It never shows ads inside the app or website, and it never sells anything about your
            family. Questions go straight to Rachel at{' '}
            <a href="mailto:rachel@planbforpans.com" style={link}>rachel@planbforpans.com</a>.
          </p>
        </Block>

        <Block n="02" title="What’s free, and what’s paid">
          <ul style={{ paddingLeft: 20, margin: '0 0 14px' }}>
            <li style={li}><span style={strong}>Free:</span> the Field Guide, the testing map, the daily Tracker, the phone apps, and your child&rsquo;s Synthesis.</li>
            <li style={li}><span style={strong}>Minta:</span> starts with free messages. After that you pay only for what you use, because the AI costs real money to run. No subscription, and the price is shown before you buy.</li>
            <li style={li}><span style={strong}>Case Review with Rachel:</span> paid, by application only, with a 14-day refund if it isn&rsquo;t worth it to you.</li>
          </ul>
        </Block>

        <Block n="03" title="Your child’s information is yours">
          <ul style={{ paddingLeft: 20, margin: '0 0 14px' }}>
            <li style={li}><span style={strong}>Never sold or rented.</span> Not to advertisers, data brokers, insurers, schools or employers.</li>
            <li style={li}><span style={strong}>Only you decide who sees it.</span> A parent or guardian holds the account. Caregivers see the file only if you invite them, and a shared page can be turned off at any time.</li>
            <li style={li}><span style={strong}>Read by people only when you ask.</span> Rachel and the small Plan B team read a child&rsquo;s file only when you ask for a Synthesis, a Case Review or help, and they keep it confidential.</li>
            <li style={li}><span style={strong}>Research is your choice.</span> Families can choose to be counted in combined numbers with names and details removed. No group smaller than 5 families is shown, and nothing is ever published about one child.</li>
          </ul>
        </Block>

        <Block n="04" title="The companies that help run Plan B">
          <p style={p}>
            A short list of companies does the technical work. They work for Plan B under contracts or terms
            that do not let them use your family&rsquo;s information for their own purposes.
          </p>
          <div style={{ border: `1px solid ${rule}`, borderRadius: 4, margin: '6px 0 14px' }}>
            {PROVIDERS.map(([k, v], i) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 34%) 1fr', gap: 16, padding: '12px 16px', borderTop: i ? `1px solid ${rule}` : 'none' }}>
                <span style={{ ...strong, fontSize: 15 }}>{k}</span>
                <span style={{ fontSize: 15, lineHeight: 1.6, color: soft, fontWeight: 300 }}>{v}</span>
              </div>
            ))}
          </div>
          <p style={p}>
            The complete list, with what each one receives, is in the{' '}
            <a href="https://app.planbforpans.com/privacy" style={link}>privacy policy</a>.
          </p>
        </Block>

        <Block n="05" title="Minta and AI">
          <p style={p}>
            Minta is built on <span style={strong}>Claude, made by Anthropic</span>. When you ask Minta a
            question, the parts of your child&rsquo;s file Minta needs are sent to Anthropic to write the answer.
            Anthropic&rsquo;s commercial terms <span style={strong}>do not allow it to train its AI on your
            child&rsquo;s information</span>.
          </p>
          <p style={p}>
            Minta explains and organizes. Minta is not a doctor, does not diagnose or prescribe, and can be wrong.
            Always check with your child&rsquo;s clinicians.
          </p>
        </Block>

        <Block n="06" title="Delete everything, any time">
          <p style={p}>
            In the phone app, open <span style={strong}>Me</span> and tap{' '}
            <span style={strong}>Delete my account and all data</span>. Or go to{' '}
            <a href="https://app.planbforpans.com/delete-my-data" style={link}>app.planbforpans.com/delete-my-data</a>,
            signed in or not. It happens right away, and no one will ask you why.
          </p>
          <p style={p}>
            You can also delete single entries, files or recordings, or ask Rachel for a copy of everything Plan B
            holds about your family.
          </p>
        </Block>

        <Block n="07" title="How it’s protected">
          <ul style={{ paddingLeft: 20, margin: '0 0 14px' }}>
            <li style={li}>Everything travels encrypted, and the database and files are encrypted where they are stored.</li>
            <li style={li}>Files open only through short-lived private links. Every request is checked against who is signed in.</li>
            <li style={li}>Voice-note recordings and plate photos are not kept. Recorded visits are deleted as soon as the transcript is made. The nightly phone call is not recorded.</li>
            <li style={li}>Plan B does not collect Social Security numbers, insurance details, your contacts or your location.</li>
          </ul>
          <p style={p}>
            To be honest about what Plan B is: it is a small nonprofit, not a doctor&rsquo;s office, so the U.S.
            health privacy law HIPAA does not generally apply to it. Plan B protects your family&rsquo;s
            information as the privacy policy promises, and if a breach ever affected your information, you
            would be told without delay.
          </p>
        </Block>

        <Block n="08" title="Read the details">
          <ul style={{ paddingLeft: 20, margin: '0 0 14px' }}>
            <li style={li}><a href="https://app.planbforpans.com/privacy" style={link}>Privacy policy</a>: everything above, in full.</li>
            <li style={li}><a href="/terms" style={link}>Terms of Service</a></li>
            <li style={li}><a href="/disclaimer" style={link}>Medical disclaimer</a>: Plan B is education, not medical advice.</li>
          </ul>
          <p style={p}>
            Something here unclear, or something you want changed? Write to Rachel at{' '}
            <a href="mailto:rachel@planbforpans.com" style={link}>rachel@planbforpans.com</a>.
          </p>
        </Block>
      </div>
    </main>
  )
}
