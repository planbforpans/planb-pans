// Public page showing exactly how a parent signs up for Plan B for PANS texts.
// Carriers (A2P 10DLC review) need a public view of the opt-in flow and its wording.

export const metadata = {
  title: 'Text messages from Plan B for PANS',
  description:
    'How parents sign up for Plan B for PANS nightly check-in texts, what we send, how often, and how to stop.',
  robots: { index: true, follow: true },
}

const ink = '#1F2424'
const teal = '#2E6E70'
const soft = '#505858'
const muted = '#7C8585'
const rule = '#d4cbb6'

const CONSENT_WORDS =
  'Yes, text me my nightly check-in from Plan B for PANS at this number. About 1 message a day. Msg & data rates may apply. Reply STOP to stop, HELP for help. Consent is not a condition of using Plan B.'

const h2: React.CSSProperties = {
  fontFamily: 'var(--font-cormorant)',
  fontWeight: 400,
  fontSize: 'clamp(24px, 3.4vw, 32px)',
  color: ink,
  letterSpacing: '-0.01em',
  margin: '48px 0 16px',
}
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.85, color: soft, margin: '0 0 16px', fontWeight: 300 }
const strong: React.CSSProperties = { color: ink, fontWeight: 600 }
const li: React.CSSProperties = { fontSize: 16, lineHeight: 1.8, color: soft, margin: '0 0 10px', fontWeight: 300 }
const bubble: React.CSSProperties = {
  background: '#fff',
  border: `1px solid ${rule}`,
  borderRadius: '16px 16px 16px 4px',
  padding: '12px 16px',
  fontSize: 15,
  lineHeight: 1.6,
  color: ink,
  margin: '0 0 12px',
  maxWidth: 520,
}

export default function TextMessagesPage() {
  return (
    <main style={{ background: 'var(--cream)', color: ink }}>
      <section style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(56px, 9vw, 104px) 24px 72px' }}>
        <p style={{ fontSize: 10, letterSpacing: '0.36em', textTransform: 'uppercase', color: muted, marginBottom: 16, fontWeight: 500 }}>
          Nightly check-in texts
        </p>
        <h1 style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'clamp(38px, 7vw, 62px)', fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1.02, margin: '0 0 18px' }}>
          Text messages from Plan B for PANS
        </h1>
        <p style={p}>
          Plan B for PANS is a nonprofit. Parents who track their child&apos;s symptoms with us can choose a short
          check-in text each night, at the time they pick. They reply in a word or two, and the reply is saved to
          their child&apos;s tracker. We only text parents who sign up themselves. We never send marketing texts.
        </p>

        <h2 style={h2}>How to sign up</h2>
        <ol style={{ paddingInlineStart: 22, margin: '0 0 16px' }}>
          <li style={li}>Create a free account at <a href="https://app.planbforpans.com" style={{ color: teal }}>app.planbforpans.com</a> or in the Plan B app.</li>
          <li style={li}>Open <span style={strong}>Settings &rsaquo; Nightly check-in</span> (or answer &ldquo;What time should we remind you each night?&rdquo; after saving a night) and choose <span style={strong}>Text me</span>.</li>
          <li style={li}>Pick a time, enter your mobile number, and tick the box below. The box is never ticked for you.</li>
          <li style={li}>We text a code to that number. Enter it to confirm the number is yours. Texts start only after that.</li>
        </ol>

        <p style={{ ...p, marginBottom: 10, color: muted, fontSize: 13, letterSpacing: '0.08em', textTransform: 'uppercase' }}>What the sign-up looks like</p>
        <div style={{ background: '#fff', border: `1px solid ${rule}`, borderRadius: 14, padding: '20px 22px', maxWidth: 520 }}>
          <p style={{ ...p, color: ink, fontWeight: 600, margin: '0 0 12px' }}>Nightly check-in</p>
          <p style={{ ...p, margin: '0 0 6px', fontSize: 14 }}>How should we check in?</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '0 0 14px' }}>
            {['Call me', 'Text me', 'Phone notification', 'Not now'].map((c) => (
              <span key={c} style={{ border: `1px solid ${c === 'Text me' ? teal : rule}`, background: c === 'Text me' ? '#E4EFED' : '#fff', color: ink, borderRadius: 20, padding: '6px 12px', fontSize: 14, fontWeight: c === 'Text me' ? 600 : 400 }}>{c}</span>
            ))}
          </div>
          <p style={{ ...p, margin: '0 0 6px', fontSize: 14 }}>Time: <span style={strong}>8:00 PM</span></p>
          <div style={{ border: `1px solid ${rule}`, borderRadius: 8, padding: '10px 12px', fontSize: 15, color: muted, margin: '0 0 14px' }}>Mobile number (555) 555-0123</div>
          <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, lineHeight: 1.6, color: ink }}>
            <span aria-hidden style={{ width: 18, height: 18, border: `1.5px solid ${soft}`, borderRadius: 3, flex: 'none', marginTop: 3 }} />
            <span>{CONSENT_WORDS}</span>
          </label>
          <p style={{ fontSize: 13, color: muted, margin: '10px 0 14px 28px' }}>
            <a href="/terms#sms" style={{ color: teal }}>Terms</a> · <a href="https://app.planbforpans.com/privacy" style={{ color: teal }}>Privacy Policy</a>
          </p>
          <span style={{ display: 'inline-block', background: teal, color: '#fff', borderRadius: 24, padding: '10px 22px', fontSize: 15, fontWeight: 600 }}>Save</span>
        </div>

        <h2 style={h2}>What we send</h2>
        <p style={p}>About 1 message a day, plus replies to messages you send us. For example:</p>
        <p style={bubble}>Plan B for PANS: You&apos;re signed up for nightly check-in texts about your child. About 1 msg/day. Msg &amp; data rates may apply. Reply HELP for help, STOP to end.</p>
        <p style={bubble}>Plan B for PANS: How was Maya today? Tap to log tonight: app.planbforpans.com/checkin or just reply good, rough or sick. Reply STOP to end, HELP for help.</p>
        <p style={bubble}>Plan B for PANS: Thanks, saved to Maya&apos;s log for tonight. Reply STOP to stop texts, HELP for help.</p>

        <h2 style={h2}>Stopping, help, and your number</h2>
        <ul style={{ paddingInlineStart: 22, margin: '0 0 16px' }}>
          <li style={li}>Reply <span style={strong}>STOP</span> to any text to stop. You can also turn texts off in Settings. Reply <span style={strong}>START</span> to sign up again.</li>
          <li style={li}>Reply <span style={strong}>HELP</span>, or email <a href="mailto:rachel@planbforpans.com" style={{ color: teal }}>rachel@planbforpans.com</a>.</li>
          <li style={li}>Message and data rates may apply. Message frequency varies.</li>
          <li style={li}>Signing up for texts is not a condition of using Plan B or of any purchase.</li>
          <li style={li}>We do not sell or share your SMS opt-in data or personal information with third parties for marketing purposes.</li>
        </ul>
        <p style={p}>
          Full details: <a href="/terms#sms" style={{ color: teal }}>Terms of Service (SMS Terms)</a> and{' '}
          <a href="https://app.planbforpans.com/privacy" style={{ color: teal }}>Privacy Policy</a>.
        </p>
      </section>
    </main>
  )
}
