'use client'

import { useState } from 'react'
import { CASE_REVIEW_PRICE, TRACKER_START } from '@/lib/plan-b-order'

// The one Case Review application (Rachel, 2026-12-01: "Make the paid case studies limited and by application. I offer
// the free ones for the podcast online." / "It's just a box to tick."). A family applies for the free podcast Case
// Review, and can tick a box to be considered for a paid one too, or instead. Same fields and consent pattern as the
// Documenting Hope / Orlando live-case application (app repo: src/app/orlando/Forms.tsx), and it posts to the same
// endpoint and event as the free Case Review of the week, so applications land in event_signups (admin/events) and in
// Rachel's inbox the same way. No confirmation email to the parent. If the endpoint can't be reached, the parent's own
// email opens with the application filled in, addressed to Rachel.

const ENDPOINT = 'https://app.planbforpans.com/api/events/signup'
const EVENT = 'case-review-weekly'
const APP = 'https://app.planbforpans.com'
const TEAL = '#2E6E70'
const input: React.CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '11px 12px', fontSize: 16, border: '1px solid #E1E5E4', borderRadius: 6, background: '#F5F7F6', fontFamily: 'inherit', color: '#1F2424' }
const lbl: React.CSSProperties = { display: 'block', fontSize: 13, fontWeight: 600, margin: '14px 0 5px', color: '#3A4242' }
const btn: React.CSSProperties = { marginTop: 18, padding: '13px 22px', minHeight: 48, background: TEAL, color: '#FFFFFF', border: 'none', borderRadius: 4, fontSize: 12.5, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer' }
const hp: React.CSSProperties = { position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }
const hint: React.CSSProperties = { display: 'block', fontWeight: 400, color: '#6b6357', fontSize: 13, margin: '2px 0 6px' }
const choice: React.CSSProperties = { display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 15.5, lineHeight: 1.45, padding: '10px 0', minHeight: 44, cursor: 'pointer' }

const Q: Array<{ key: string; label: string; hint: string; rows: number; required?: boolean }> = [
  { key: 'story', label: 'What’s going on?', hint: 'What you see at home, how long it has been going on, and how it came on. What is life like now?', rows: 7, required: true },
  { key: 'tried', label: 'What has been tried?', hint: 'Antibiotics, steroids, IVIG, supplements, therapy, diet, and what changed. “Not much” is a fine answer.', rows: 4 },
  { key: 'question', label: 'What is the one question you most want answered?', hint: '', rows: 3, required: true },
]

const SHIP: Array<[string, string, string]> = [
  ['ship_name', 'Name to ship to', 'name'],
  ['ship_street', 'Street address', 'street-address'],
  ['ship_city', 'City', 'address-level2'],
  ['ship_state', 'State', 'address-level1'],
  ['ship_zip', 'ZIP', 'postal-code'],
]

const LABS: Array<[string, string]> = [['yes', 'Yes'], ['some', 'Some'], ['no', 'Not yet']]

type ConsentKey = 'podcast' | 'not_advice' | 'prep'

export default function ApplyForm() {
  const [f, setF] = useState<Record<string, string>>({ website: '' })
  const [free, setFree] = useState(true)
  const [paid, setPaid] = useState(false)
  const [labs, setLabs] = useState('')
  const [earbuds, setEarbuds] = useState<'' | 'yes' | 'no'>('')
  const [c, setC] = useState<Record<ConsentKey, boolean>>({ podcast: false, not_advice: false, prep: false })
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'mailed'>('idle')
  const [err, setErr] = useState('')
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const needsEarbuds = free && earbuds === 'no'

  const consents: Array<[ConsentKey, string]> = [
    ...(free ? [['podcast', 'If my child is chosen for a free Case Review, I agree it may be recorded and shared on Plan B for PANS, the podcast. Only first names are used, or they are changed, and identifying details are changed. I can withdraw at any time before it airs.'] as [ConsentKey, string]] : []),
    ['not_advice', 'I understand this is education, not medical advice, and that I keep my child’s doctor in every decision.'],
    ['prep', 'If selected, I will share records privately with Rachel.'],
  ]

  if (state === 'done' || state === 'mailed') {
    return (
      <div role="status">
        <p style={{ fontSize: 18, color: TEAL, fontWeight: 600, margin: '0 0 8px' }}>{state === 'done' ? 'Thank you.' : 'Your email just opened. Send it and your application is in.'}</p>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: '0 0 16px' }}>
          Rachel reads every application and will reach out if it&rsquo;s a fit. In the meantime, start tracking tonight and get your free Synthesis.
        </p>
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 22px', margin: 0, fontSize: 15.5 }}>
          <a href={TRACKER_START} rel="noopener" style={{ color: TEAL, fontWeight: 600 }}>Start tracking tonight &rarr;</a>
          <a href={`${APP}/signup`} rel="noopener" style={{ color: TEAL }}>Get your free Synthesis &rarr;</a>
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault(); setErr('')
        if (!free && !paid) { setErr('Please choose at least one: the free podcast Case Review, a paid Case Review, or both.'); return }
        if (!labs) { setErr('Please tell us whether you have labs on hand.'); return }
        if (free && !earbuds) { setErr('Please answer the earbuds question.'); return }
        if (consents.some(([k]) => !c[k])) { setErr('Please check every box at the bottom to be considered.'); return }
        setState('busy')
        const applying = free && paid ? 'free podcast + paid' : free ? 'free podcast' : 'paid'
        const answers: Record<string, string> = { applying_for: applying, wants_free: free ? 'yes' : 'no', wants_paid: paid ? 'yes' : 'no' }
        for (const q of Q) answers[q.key] = f[q.key] || ''
        answers.labs_on_hand = labs
        answers.heard_from = f.heard_from || ''
        if (free) {
          answers.wired_earbuds_with_mic = earbuds
          answers.needs_earbuds = needsEarbuds ? 'yes' : 'no'
          if (needsEarbuds) for (const [k] of SHIP) answers[k] = f[k] || ''
        }
        const consent = { ...c, podcast: free && c.podcast }
        const body = { event: EVENT, kind: 'application', parent_name: f.parent_name, email: f.email, phone: f.phone, state: f.state, child_first_name: f.child_first_name, child_age: f.child_age, website: f.website, answers, consent }
        try {
          const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
          if (r.ok) { setState('done'); window.scrollTo({ top: 0, behavior: 'smooth' }); return }
          const j = await r.json().catch(() => ({} as { error?: string }))
          // A paid-only application (no podcast consent) falls through to email if the endpoint still requires it.
          if (r.status === 400 && j.error && j.error !== 'Unknown event' && free) { setErr(j.error); setState('idle'); return }
        } catch {}
        const lines = [
          `Applying for: ${applying}`,
          `Parent: ${f.parent_name || ''} <${f.email || ''}> ${f.phone || ''}`,
          `State or country: ${f.state || ''}`,
          `Child: ${f.child_first_name || ''}, ${f.child_age || ''}`,
          '',
          ...Object.entries(answers).map(([k, v]) => `${k.toUpperCase()}:\n${v}\n`),
          `Consent: ${free ? 'podcast (first names only or changed, details changed, can withdraw before it airs), ' : ''}not medical advice, share records privately — all agreed.`,
        ]
        const subject = `Case Review application (${applying})${needsEarbuds ? ' · NEEDS EARBUDS' : ''}: ${f.child_first_name || f.parent_name || ''}`
        window.location.href = `mailto:rachel@planbforpans.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
        setState('mailed')
      }}
    >
      <fieldset style={{ border: 0, padding: 0, margin: '8px 0 0' }}>
        <legend style={{ ...lbl, margin: '10px 0 2px' }}>What are you applying for?</legend>
        <label style={choice}>
          <input type="checkbox" checked={free} onChange={(e) => setFree(e.target.checked)} style={{ marginTop: 4, width: 18, height: 18 }} />
          <span>A free Case Review on the podcast</span>
        </label>
        <label style={{ ...choice, borderTop: '1px solid #E1E5E4' }}>
          <input type="checkbox" checked={paid} onChange={(e) => setPaid(e.target.checked)} style={{ marginTop: 4, width: 18, height: 18 }} />
          <span>Also consider me for a paid Case Review ({CASE_REVIEW_PRICE})</span>
        </label>
      </fieldset>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 16px' }}>
        <label style={lbl}>Your name<input style={input} required value={f.parent_name || ''} onChange={set('parent_name')} autoComplete="name" /></label>
        <label style={lbl}>Email<input style={input} type="email" required value={f.email || ''} onChange={set('email')} autoComplete="email" /></label>
        <label style={lbl}>Phone (optional)<input style={input} value={f.phone || ''} onChange={set('phone')} autoComplete="tel" /></label>
        <label style={lbl}>State or country<input style={input} value={f.state || ''} onChange={set('state')} /></label>
        <label style={lbl}>Your child&rsquo;s first name<input style={input} required value={f.child_first_name || ''} onChange={set('child_first_name')} /></label>
        <label style={lbl}>Age<input style={input} required value={f.child_age || ''} onChange={set('child_age')} /></label>
      </div>
      {Q.map((q) => (
        <label key={q.key} style={lbl}>
          {q.label}
          {q.hint && <span style={hint}>{q.hint}</span>}
          <textarea style={{ ...input, lineHeight: 1.5 }} rows={q.rows} required={q.required} value={f[q.key] || ''} onChange={set(q.key)} />
        </label>
      ))}

      <fieldset style={{ border: 0, padding: 0, margin: '18px 0 0' }}>
        <legend style={{ ...lbl, margin: '0 0 5px' }}>Do you have labs on hand?</legend>
        <span style={hint}>Any lab reports, swabs or bloodwork. You would share them privately if selected.</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 24px' }}>
          {LABS.map(([v, t]) => (
            <label key={v} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 15, minHeight: 44 }}>
              <input type="radio" name="labs" value={v} required checked={labs === v} onChange={() => setLabs(v)} />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      {free && (
        <fieldset style={{ border: 0, padding: 0, margin: '12px 0 0' }}>
          <legend style={{ ...lbl, margin: '0 0 5px' }}>For the podcast: do you have wired earbuds with a built-in mic (not AirPods)?</legend>
          <span style={hint}>If not, we&rsquo;ll mail you a pair before your recording, free.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {(['yes', 'no'] as const).map((v) => (
              <label key={v} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 15, minHeight: 44 }}>
                <input type="radio" name="earbuds" value={v} required checked={earbuds === v} onChange={() => setEarbuds(v)} />
                {v === 'yes' ? 'Yes' : 'No'}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {needsEarbuds && (
        <div style={{ marginTop: 6, padding: '4px 16px 16px', border: '1px solid #E1E5E4', borderRadius: 8 }}>
          <p style={{ fontSize: 13.5, color: '#3A4242', margin: '12px 0 0' }}>Used only to mail your earbuds. Never shared, and deleted once they ship.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0 16px' }}>
            {SHIP.map(([k, l, ac]) => (
              <label key={k} style={lbl}>{l}<input style={input} required value={f[k] || ''} onChange={set(k)} autoComplete={`shipping ${ac}`} /></label>
            ))}
          </div>
        </div>
      )}

      <label style={lbl}>How did you hear about Plan B for PANS? (optional)<input style={input} value={f.heard_from || ''} onChange={set('heard_from')} /></label>

      <input style={hp} tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden />
      <div style={{ marginTop: 20, padding: 16, background: '#F5F7F6', borderRadius: 8 }}>
        {consents.map(([k, t]) => (
          <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14.5, lineHeight: 1.5, marginBottom: 10 }}>
            <input type="checkbox" required checked={c[k]} onChange={(e) => setC({ ...c, [k]: e.target.checked })} style={{ marginTop: 4 }} />
            {t}
          </label>
        ))}
      </div>
      <button type="submit" disabled={state === 'busy'} style={{ ...btn, opacity: state === 'busy' ? 0.6 : 1 }}>Send my application</button>
      {err && <p role="alert" style={{ color: '#9b2c2c', marginTop: 10 }}>{err}</p>}
    </form>
  )
}
