'use client'

import { useState } from 'react'

// The Free Case Review of the week application. Same fields and consent pattern as the
// Documenting Hope / Orlando live-case application (app repo: src/app/orlando/Forms.tsx), and it
// posts to the same endpoint, so applications land in event_signups and in Rachel's inbox the same
// way. No confirmation email to the parent. If the endpoint can't be reached, the parent's own email
// opens with the application filled in, addressed to Rachel.

const ENDPOINT = 'https://app.planbforpans.com/api/events/signup'
const EVENT = 'case-review-weekly'
const TEAL = '#2E6E70'
const input: React.CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '11px 12px', fontSize: 16, border: '1px solid #E1E5E4', borderRadius: 6, background: '#F5F7F6', fontFamily: 'inherit', color: '#1F2424' }
const lbl: React.CSSProperties = { display: 'block', fontSize: 13, fontWeight: 600, margin: '14px 0 5px', color: '#3A4242' }
const btn: React.CSSProperties = { marginTop: 18, padding: '13px 22px', minHeight: 48, background: TEAL, color: '#FFFFFF', border: 'none', borderRadius: 4, fontSize: 12.5, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer' }
const hp: React.CSSProperties = { position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }
const hint: React.CSSProperties = { display: 'block', fontWeight: 400, color: '#6b6357', fontSize: 13, margin: '2px 0 6px' }

const Q: Array<{ key: string; label: string; hint: string; rows: number; required?: boolean }> = [
  { key: 'story', label: 'What happened?', hint: 'When did it start, how did it come on, and what did you see first? What is life like now?', rows: 7, required: true },
  { key: 'tested', label: 'What has been tested so far?', hint: 'Any labs, swabs, scans you remember, and roughly when. “Not much” is a fine answer.', rows: 4 },
  { key: 'tried', label: 'What has been tried?', hint: 'Antibiotics, steroids, IVIG, supplements, therapy, diet, and what changed.', rows: 4 },
  { key: 'question', label: 'What is the one question you most want answered?', hint: '', rows: 3, required: true },
  { key: 'records', label: 'What records could you share?', hint: 'Lab reports, doctor notes, a symptom log. You will upload them privately if selected.', rows: 2 },
]

const SHIP: Array<[string, string, string]> = [
  ['ship_name', 'Name to ship to', 'name'],
  ['ship_street', 'Street address', 'street-address'],
  ['ship_city', 'City', 'address-level2'],
  ['ship_state', 'State', 'address-level1'],
  ['ship_zip', 'ZIP', 'postal-code'],
]

const CONSENT = [
  ['podcast', 'If selected, I agree that my child’s case may be discussed as a Case File on Plan B for PANS, the podcast, with names and identifying details changed. I can withdraw at any time before recording.'],
  ['not_advice', 'I understand this is education, not medical advice, and that I keep my child’s doctor in every decision.'],
  ['prep', 'If selected, I will share records privately and do a short preparation call with Rachel.'],
] as const

type Consent = Record<(typeof CONSENT)[number][0], boolean>

export default function FreeCaseReviewForm() {
  const [f, setF] = useState<Record<string, string>>({ website: '' })
  const [earbuds, setEarbuds] = useState<'' | 'yes' | 'no'>('')
  const [c, setC] = useState<Consent>({ podcast: false, not_advice: false, prep: false })
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'mailed'>('idle')
  const [err, setErr] = useState('')
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value })
  const needsEarbuds = earbuds === 'no'

  if (state === 'done' || state === 'mailed') {
    return (
      <div role="status">
        <p style={{ fontSize: 18, color: TEAL, fontWeight: 600, margin: '0 0 8px' }}>{state === 'done' ? 'Thank you. Your application is in.' : 'Your email just opened. Send it and your application is in.'}</p>
        <p style={{ fontSize: 15.5, lineHeight: 1.6, margin: 0 }}>Rachel reads every one herself. If your child is chosen, she&rsquo;ll write to you with next steps for sharing records privately.</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault(); setErr('')
        if (!earbuds) { setErr('Please answer the earbuds question.'); return }
        if (!c.podcast || !c.not_advice || !c.prep) { setErr('Please check all three boxes at the bottom to be considered.'); return }
        setState('busy')
        const answers: Record<string, string> = Object.fromEntries(Q.map((q) => [q.key, f[q.key] || '']))
        answers.wired_earbuds_with_mic = earbuds
        answers.needs_earbuds = needsEarbuds ? 'yes' : 'no'
        if (needsEarbuds) for (const [k] of SHIP) answers[k] = f[k] || ''
        const body = { event: EVENT, kind: 'application', parent_name: f.parent_name, email: f.email, phone: f.phone, state: f.state, child_first_name: f.child_first_name, child_age: f.child_age, website: f.website, answers, consent: c }
        try {
          const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
          if (r.ok) { setState('done'); window.scrollTo({ top: 0, behavior: 'smooth' }); return }
          const j = await r.json().catch(() => ({} as { error?: string }))
          if (r.status === 400 && j.error && j.error !== 'Unknown event') { setErr(j.error); setState('idle'); return }
        } catch {}
        const lines = [
          `Parent: ${f.parent_name || ''} <${f.email || ''}> ${f.phone || ''}`,
          `State: ${f.state || ''}`,
          `Child: ${f.child_first_name || ''}, ${f.child_age || ''}`,
          '',
          ...Object.entries(answers).map(([k, v]) => `${k.toUpperCase()}:\n${v}\n`),
          `Consent: podcast (names and details changed, can withdraw before recording), not medical advice, prep call — all agreed.`,
        ]
        const subject = `Free Case Review application${needsEarbuds ? ' · NEEDS EARBUDS' : ''}: ${f.child_first_name || f.parent_name || ''}`
        window.location.href = `mailto:rachel@planbforpans.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
        setState('mailed')
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0 16px' }}>
        <label style={lbl}>Your name<input style={input} required value={f.parent_name || ''} onChange={set('parent_name')} autoComplete="name" /></label>
        <label style={lbl}>Email<input style={input} type="email" required value={f.email || ''} onChange={set('email')} autoComplete="email" /></label>
        <label style={lbl}>Phone (optional)<input style={input} value={f.phone || ''} onChange={set('phone')} autoComplete="tel" /></label>
        <label style={lbl}>State you live in<input style={input} value={f.state || ''} onChange={set('state')} /></label>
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
        <legend style={{ ...lbl, margin: '0 0 5px' }}>Do you have wired earbuds with a built-in mic (not AirPods)?</legend>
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

      <input style={hp} tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} aria-hidden />
      <div style={{ marginTop: 20, padding: 16, background: '#F5F7F6', borderRadius: 8 }}>
        {CONSENT.map(([k, t]) => (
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
