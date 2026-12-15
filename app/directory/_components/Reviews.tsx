'use client'

import { useEffect, useRef, useState } from 'react'
import {
  APP_ORIGIN, HELPED_LABEL, INSURANCE_LABEL, STRENGTHS, US_STATE_CODES,
  type Helped, type Insurance, type Review, type Strength, type Summary, type VisitType,
} from '@/lib/directory/shared'
import Stars from './Stars'
import s from '../directory.module.css'

type Mine = Review & { status?: 'pending' | 'approved' | 'hidden'; nameStyle?: 'first' | 'initial'; state?: string | null }
type Viewer = { signedIn: boolean; mine: Mine | null; nameOptions?: { first: string; initial: string } }

const API = `${APP_ORIGIN}/api/directory/reviews`
const MIN = 20

const REPORT_REASONS = [
  'Harassment or threats',
  'Spam or advertising',
  'Names a child or identifies someone',
  'Fake review',
  'Tells parents what to give or stop',
]

function Seg<T extends string>({ value, options, onChange, label }: { value: T | null; options: [T, string][]; onChange: (v: T | null) => void; label: string }) {
  return (
    <div className={s.seg} role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => (
        <button key={v} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(value === v ? null : v)}>{text}</button>
      ))}
    </div>
  )
}

function Breakdown({ summary }: { summary: Summary }) {
  const h = summary.helped
  const ins = summary.insurance
  const strengths = summary.topStrengths ?? []
  if (!h?.answered && !ins?.answered && !strengths.length) return null
  const pct = (n: number, d: number) => `${Math.round((100 * n) / d)}%`
  return (
    <div className={s.breakdown}>
      {h && h.answered > 0 && (
        <div>
          <p className={s.bdLabel}>Did they help?</p>
          <p className={s.bdBig}>{h.pct}%<span> said yes</span></p>
          <div className={s.bar} aria-hidden="true">
            <i style={{ width: pct(h.yes, h.answered) }} data-k="yes" />
            <i style={{ width: pct(h.somewhat, h.answered) }} data-k="somewhat" />
            <i style={{ width: pct(h.no, h.answered) }} data-k="no" />
          </div>
          <p className={s.bdSmall}>Yes {h.yes} · Somewhat {h.somewhat} · No {h.no}</p>
        </div>
      )}
      {ins && ins.answered > 0 && (
        <div>
          <p className={s.bdLabel}>Insurance</p>
          <ul className={s.bdList}>
            {(Object.keys(INSURANCE_LABEL) as Insurance[]).map((k) => (
              <li key={k}><span>{INSURANCE_LABEL[k]}</span><b>{ins[k]}</b></li>
            ))}
          </ul>
        </div>
      )}
      {strengths.length > 0 && (
        <div>
          <p className={s.bdLabel}>Strengths parents name most</p>
          <div className={s.tags}>
            {strengths.map((t) => <span key={t.key} className={`${s.tag} ${s.tagStrong}`}>{t.label} · {t.count}</span>)}
          </div>
        </div>
      )}
    </div>
  )
}

function ReviewFacts({ r }: { r: Review }) {
  const bits: string[] = []
  if (r.helped) bits.push(`Helped: ${HELPED_LABEL[r.helped]}`)
  if (r.insurance) bits.push(INSURANCE_LABEL[r.insurance])
  else if (r.facts?.takesInsurance != null) bits.push(r.facts.takesInsurance ? 'Took our insurance' : 'Did not take our insurance')
  if (r.visitType) bits.push(r.visitType === 'telehealth' ? 'Telehealth' : 'In person')
  else if (r.facts?.telehealth != null) bits.push(r.facts.telehealth ? 'Offered telehealth' : 'In person only')
  if (r.yearSeen) bits.push(`Seen in ${r.yearSeen}`)
  if (r.facts?.waitWeeks != null) bits.push(`Waited ${r.facts.waitWeeks} week${r.facts.waitWeeks === 1 ? '' : 's'}`)
  const strengths = [...(r.strengths ?? []).map((k) => STRENGTHS[k]).filter(Boolean), ...(r.strengthsOther ? [r.strengthsOther] : [])]
  return (
    <>
      {bits.length > 0 && <p className={s.muted} style={{ margin: 0 }}>{bits.join(' · ')}</p>}
      {strengths.length > 0 && (
        <div className={s.tags} style={{ marginTop: 8 }}>
          {strengths.map((t) => <span key={t} className={s.tag}>{t}</span>)}
        </div>
      )}
    </>
  )
}

export default function Reviews({
  slug,
  providerName,
  initialReviews,
  initialSummary,
}: {
  slug: string
  providerName: string
  initialReviews: Review[]
  initialSummary: Summary
}) {
  const [reviews, setReviews] = useState(initialReviews)
  const [summary, setSummary] = useState(initialSummary)
  const [viewer, setViewer] = useState<Viewer | null>(null)
  const [editing, setEditing] = useState(false)
  const [rating, setRating] = useState(0)
  const [body, setBody] = useState('')
  const [helped, setHelped] = useState<Helped | null>(null)
  const [insurance, setInsurance] = useState<Insurance | null>(null)
  const [strengths, setStrengths] = useState<Strength[]>([])
  const [other, setOther] = useState('')
  const [visitType, setVisitType] = useState<VisitType | null>(null)
  const [yearSeen, setYearSeen] = useState('')
  const [nameStyle, setNameStyle] = useState<'first' | 'initial'>('initial')
  const [state, setState] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState<string | null>(null)
  const [reporting, setReporting] = useState<string | null>(null)
  const [reported, setReported] = useState<Set<string>>(new Set())
  const ref = useRef<HTMLElement>(null)

  async function load() {
    try {
      const res = await fetch(`${API}?provider=${encodeURIComponent(slug)}`, { credentials: 'include', cache: 'no-store' })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setReviews(data.reviews ?? [])
      setSummary(data.summary ?? { count: 0, avg: null })
      setViewer(data.viewer ?? { signedIn: false, mine: null })
      const mine: Mine | null = data.viewer?.mine ?? null
      if (mine) {
        setRating(mine.rating)
        setBody(mine.body)
        setHelped(mine.helped ?? null)
        setInsurance(mine.insurance ?? null)
        setStrengths(mine.strengths ?? [])
        setOther(mine.strengthsOther ?? '')
        setVisitType(mine.visitType ?? null)
        setYearSeen(mine.yearSeen ? String(mine.yearSeen) : '')
        setNameStyle(mine.nameStyle === 'first' ? 'first' : 'initial')
        setState(mine.state ?? '')
      }
    } catch {
      setViewer({ signedIn: false, mine: null })
    }
  }

  useEffect(() => {
    load()
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('rate')) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!rating) return setError('Please choose a star rating.')
    if (body.trim().length < MIN) return setError('Please write at least a sentence or two (20+ characters).')
    setBusy(true)
    setError('')
    try {
      const res = await fetch(API, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: slug, providerName, rating, body: body.trim(), helped, insurance, strengths,
          strengthsOther: other.trim() || null, visitType, yearSeen: yearSeen ? Number(yearSeen) : null, nameStyle, state: state || null,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not save your review.')
      setSaved(data.note || '')
      setEditing(false)
      await load()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  async function remove() {
    if (!window.confirm('Delete your review?')) return
    setBusy(true)
    try {
      await fetch(`${API}?provider=${encodeURIComponent(slug)}`, { method: 'DELETE', credentials: 'include' })
      setRating(0); setBody(''); setHelped(null); setInsurance(null); setStrengths([]); setOther(''); setVisitType(null); setYearSeen('')
      setEditing(false); setSaved(null)
      await load()
    } finally {
      setBusy(false)
    }
  }

  async function report(id: string, reason: string) {
    setReported((r) => new Set(r).add(id))
    setReporting(null)
    await fetch(`${API}/report`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reviewId: id, reason }),
    }).catch(() => {})
  }

  const toggleStrength = (k: Strength) => setStrengths((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]))
  const signInHref = `${APP_ORIGIN}/sign-in?next=${encodeURIComponent(`/go/directory/${slug}`)}`
  const mine = viewer?.mine ?? null
  const showForm = viewer?.signedIn && (editing || !mine)
  const short = providerName.split(',')[0]
  const thisYear = new Date().getFullYear()
  const names = viewer?.nameOptions ?? { first: 'Your first name', initial: 'Your initial' }
  const preview = `${nameStyle === 'first' ? names.first : names.initial}${state ? `, ${state}` : ''}`

  return (
    <section id="reviews" ref={ref} className={s.panel} style={{ marginTop: 28, scrollMarginTop: 24 }}>
      <div className={s.reviewHead}>
        <h2 style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400, fontSize: 30, margin: 0 }}>What parents say</h2>
        {summary.count > 0 && <Stars avg={summary.avg} count={summary.count} />}
      </div>
      <p className={s.muted} style={{ margin: '0 0 10px' }}>
        Written by Plan B families about their own experience, and read by Rachel before they show. Honest reviews stay up,
        good or bad. <a href="/directory/review-policy" style={{ color: 'var(--teal)' }}>Review policy</a>
      </p>

      {summary.count > 0 && <Breakdown summary={summary} />}

      {viewer && !viewer.signedIn && (
        <div className={s.rateAsk}>
          <p className={s.rateAskHead}>Have you seen {short}?</p>
          <p style={{ margin: '4px 0 0', fontSize: 15.5 }}>Rate them with stars and a few words. Your experience could save another family months.</p>
          <a className={s.signIn} href={signInHref}>Sign in to rate {short}</a>
          <p className={s.muted} style={{ margin: '8px 0 0' }}>
            No account? <a href={`${APP_ORIGIN}/signup`} style={{ color: 'var(--teal)' }}>Create one free</a>. It also gets you the tests your child still needs, free, and Minta, free to start.
          </p>
        </div>
      )}

      {mine && !editing && (
        <div className={s.mine} data-status={mine.status ?? 'approved'}>
          <p style={{ margin: 0, fontSize: 14.5 }}>
            {mine.status === 'pending'
              ? 'Your review is waiting for Rachel to read it. It shows here once it’s approved, usually within a day or two.'
              : mine.status === 'hidden'
                ? 'Your review isn’t showing. Email rachel@planbforpans.com and she’ll tell you why, or edit it and send it again.'
                : 'Your review is up. Thank you.'}{' '}
            <button className={s.linkBtn} onClick={() => setEditing(true)}>Edit</button>{' '}
            <button className={s.linkBtn} onClick={remove} disabled={busy}>Delete</button>
          </p>
          {saved && <p className={s.error} style={{ marginTop: 8, color: 'var(--ink-soft)' }}>{saved}</p>}
        </div>
      )}

      {showForm && (
        <form className={s.form} onSubmit={submit}>
          <div>
            <p className={s.q}>Overall, how many stars? <span className={s.req}>Required</span></p>
            <div className={s.starPicker} role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} data-on={n <= rating} onClick={() => setRating(n)}>
                  ★
                </button>
              ))}
            </div>
          </div>
          <label>
            <span className={s.q}>Your review <span className={s.req}>Required</span></span>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={4000} placeholder="What was it like? Did they take PANS seriously? What helped, what didn't?" />
            <span className={s.hint}>
              {body.trim().length < MIN ? `${MIN - body.trim().length} more characters to go. ` : 'Thank you. '}Please don&rsquo;t use your child&rsquo;s name, and share what happened for you rather than telling other parents what to give.
            </span>
          </label>
          <div className={s.factsGrid}>
            <div>
              <p className={s.q}>Did they help?</p>
              <Seg label="Did they help?" value={helped} onChange={setHelped} options={[['yes', 'Yes'], ['somewhat', 'Somewhat'], ['no', 'No']]} />
            </div>
            <div>
              <p className={s.q}>Insurance?</p>
              <Seg label="Insurance" value={insurance} onChange={setInsurance} options={[['in_network', 'In-network'], ['some', 'Some'], ['out_of_network', 'Out-of-network / cash']]} />
            </div>
          </div>
          <div>
            <p className={s.q}>Main strengths <span className={s.hint} style={{ display: 'inline' }}>Pick any</span></p>
            <div className={s.chips}>
              {(Object.keys(STRENGTHS) as Strength[]).map((k) => (
                <button key={k} type="button" aria-pressed={strengths.includes(k)} onClick={() => toggleStrength(k)}>{STRENGTHS[k]}</button>
              ))}
            </div>
            <input type="text" value={other} maxLength={120} onChange={(e) => setOther(e.target.value)} placeholder="Something else? (optional)" style={{ marginTop: 10, width: '100%' }} aria-label="Another strength" />
          </div>
          <div className={s.factsGrid}>
            <div>
              <p className={s.q}>Visit</p>
              <Seg label="Visit type" value={visitType} onChange={setVisitType} options={[['in_person', 'In person'], ['telehealth', 'Telehealth']]} />
            </div>
            <label>
              <span className={s.q}>Year seen</span>
              <select value={yearSeen} onChange={(e) => setYearSeen(e.target.value)}>
                <option value="">Choose</option>
                {Array.from({ length: thisYear - 1999 }, (_, i) => thisYear - i).map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </label>
          </div>
          <fieldset className={s.nameAs}>
            <legend className={s.q}>Show my review as</legend>
            <div className={s.seg} role="radiogroup" aria-label="Name shown">
              <button type="button" role="radio" aria-checked={nameStyle === 'first'} onClick={() => setNameStyle('first')}>First name</button>
              <button type="button" role="radio" aria-checked={nameStyle === 'initial'} onClick={() => setNameStyle('initial')}>Initial only</button>
            </div>
            <select value={state} onChange={(e) => setState(e.target.value)} aria-label="Your state">
              <option value="">No state</option>
              {US_STATE_CODES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className={s.preview}>{preview} <span className={s.badge}>Plan B family</span></span>
          </fieldset>
          {error && <p className={s.error}>{error}</p>}
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
            <button className={s.primaryBtn} disabled={busy}>{busy ? 'Saving…' : mine ? 'Update review' : 'Post review'}</button>
            {editing && <button type="button" className={s.linkBtn} onClick={() => setEditing(false)}>Cancel</button>}
            <span className={s.muted} style={{ fontSize: 13 }}>Rachel reads every review before it shows.</span>
          </div>
        </form>
      )}

      {reviews.length === 0 && <p className={s.muted} style={{ padding: '14px 0 0', margin: 0 }}>No reviews yet. Be the first family to rate {short}.</p>}
      {reviews.map((r) => (
        <article key={r.id} className={s.review}>
          <div className={s.reviewHead}>
            <span className={s.reviewName}>
              {r.displayName}
              {r.planBFamily !== false && <span className={s.badge}>Plan B family</span>}
            </span>
            <Stars avg={r.rating} />
          </div>
          <p className={s.reviewBody}>{r.body}</p>
          <ReviewFacts r={r} />
          <div className={s.muted} style={{ margin: '8px 0 0', display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <time dateTime={r.createdAt}>{new Date(r.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</time>
            {viewer?.signedIn && mine?.id !== r.id && (
              reported.has(r.id) ? <span>Reported. Rachel will take a look.</span>
                : reporting === r.id ? (
                  <select className={s.reportSelect} defaultValue="" onChange={(e) => e.target.value && report(r.id, e.target.value)} aria-label="Why are you reporting this review?">
                    <option value="" disabled>Why? (choose one)</option>
                    {REPORT_REASONS.map((x) => <option key={x} value={x}>{x}</option>)}
                  </select>
                ) : <button className={s.linkBtn} onClick={() => setReporting(r.id)}>Report</button>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}
