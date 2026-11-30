'use client'

import { useMemo, useState } from 'react'
import { browse, DEFAULT_FILTERS, insuranceLine, type BrowseEntry, type BrowseFilters } from '@/lib/directory/shared'
import Stars from './Stars'
import s from '../directory.module.css'

const PAGE = 20

export default function DirectoryBrowser({
  entries,
  states,
  fixedState,
}: {
  entries: BrowseEntry[]
  states?: { code: string; name: string }[]
  fixedState?: string
}) {
  const [f, setF] = useState<BrowseFilters>({ ...DEFAULT_FILTERS, state: fixedState ?? '' })
  const [shown, setShown] = useState(PAGE)
  const set = (patch: Partial<BrowseFilters>) => { setF((x) => ({ ...x, ...patch })); setShown(PAGE) }
  const list = useMemo(() => browse(entries, f), [entries, f])
  const rated = entries.filter((e) => e.summary).length
  const filtered = f.minStars > 0 || f.helped || !!f.insurance || f.telehealth || (!fixedState && !!f.state)

  return (
    <div>
      <div className={s.filters} role="group" aria-label="Filter the directory">
        {!fixedState && states && (
          <label className={s.filter}>
            <span>State</span>
            <select value={f.state} onChange={(e) => set({ state: e.target.value })}>
              <option value="">All states</option>
              {states.map((st) => <option key={st.code} value={st.code}>{st.name}</option>)}
            </select>
          </label>
        )}
        <label className={s.filter}>
          <span>Stars</span>
          <select value={f.minStars} onChange={(e) => set({ minStars: Number(e.target.value) })}>
            <option value={0}>Any</option>
            <option value={3}>3 and up</option>
            <option value={4}>4 and up</option>
            <option value={4.5}>4.5 and up</option>
          </select>
        </label>
        <label className={s.filter}>
          <span>Insurance</span>
          <select value={f.insurance} onChange={(e) => set({ insurance: e.target.value as BrowseFilters['insurance'] })}>
            <option value="">Any</option>
            <option value="in_network">In-network</option>
            <option value="any_coverage">Some or all covered</option>
            <option value="out_of_network">Out-of-network / cash</option>
          </select>
        </label>
        <label className={s.filter}>
          <span>Sort</span>
          <select value={f.sort} onChange={(e) => set({ sort: e.target.value as BrowseFilters['sort'] })}>
            <option value="stars">Highest rated</option>
            <option value="helped">Most said they helped</option>
            <option value="reviews">Most reviews</option>
            <option value="name">Name</option>
          </select>
        </label>
        <button type="button" className={s.toggle} aria-pressed={f.helped} onClick={() => set({ helped: !f.helped })}>Parents say they helped</button>
        <button type="button" className={s.toggle} aria-pressed={f.telehealth} onClick={() => set({ telehealth: !f.telehealth })}>Telehealth</button>
      </div>

      <p className={s.muted} style={{ margin: '14px 0 12px' }} aria-live="polite">
        {list.length} provider{list.length === 1 ? '' : 's'}
        {rated > 0 ? ` · ${rated} rated by parents so far` : ''}
        {filtered && (
          <> · <button type="button" className={s.linkBtn} onClick={() => set({ ...DEFAULT_FILTERS, state: fixedState ?? '' })}>Clear filters</button></>
        )}
      </p>

      {list.length === 0 ? (
        <div className={s.notice}>
          No one matches yet. Reviews are new, so most providers haven&rsquo;t been rated.{' '}
          <a href="/directory/rate">Rate a doctor you&rsquo;ve seen</a> and the next family can filter by it.
        </div>
      ) : (
        <div className={s.cards}>
          {list.slice(0, shown).map((e, i) => <BrowseCard key={e.slug} e={e} delay={Math.min(i * 30, 400)} />)}
        </div>
      )}
      {list.length > shown && (
        <button type="button" className={s.moreBtn} onClick={() => setShown((n) => n + PAGE)}>
          Show {Math.min(PAGE, list.length - shown)} more
        </button>
      )}
    </div>
  )
}

function BrowseCard({ e, delay }: { e: BrowseEntry; delay: number }) {
  const sm = e.summary
  const ins = insuranceLine(sm)
  return (
    <a href={`/directory/p/${e.slug}`} className={s.card} style={{ animationDelay: `${delay}ms` }}>
      <p className={s.cardName}>{e.name}</p>
      <div>{sm ? <Stars avg={sm.avg} count={sm.count} /> : <span className={s.muted}>No reviews yet</span>}</div>
      <p className={s.cardMeta}>
        {[e.where, e.specialties].filter(Boolean).join(' — ')}
      </p>
      {sm && (sm.helped?.answered || ins) ? (
        <p className={s.cardFacts}>
          {sm.helped?.answered ? <span><b>{sm.helped.pct}%</b> said they helped</span> : null}
          {ins && <span>{ins}</span>}
        </p>
      ) : null}
      {(e.telehealth || (sm?.topStrengths?.length ?? 0) > 0) && (
        <div className={s.tags}>
          {sm?.topStrengths?.map((t) => <span key={t.key} className={`${s.tag} ${s.tagStrong}`}>{t.label}</span>)}
          {e.telehealth && <span className={s.tag}>Telehealth</span>}
        </div>
      )}
    </a>
  )
}
