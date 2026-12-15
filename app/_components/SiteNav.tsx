'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'
import HeaderLang from './HeaderLang'
import { CASE_REVIEW_TAB, STEP_NAV } from '@/lib/plan-b-order'
import { COMMUNITY, MORE } from './site-links'

// The top nav is the five steps, numbered, in order (Rachel, 2026-12-14: sign up, labs, tests, Minta, track), then
// the Case Review as its own unnumbered tab, then Community; everything else (Pricing, the $20 Synthesis) waits under More.
// Under 1180px the whole nav folds into one Menu button whose first block is the five steps, then the Case Review.

// A <details> that closes on a click outside it, on Escape, and when the page changes.
function Fold({ className, summary, label, children }: { className: string; summary: ReactNode; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement | null>(null)
  const path = usePathname()
  useEffect(() => {
    if (ref.current) ref.current.open = false
  }, [path])
  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current
      if (!el || !el.open) return
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !el.contains(e.target as Node)) el.open = false
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [])
  return (
    <details ref={ref} className={className}>
      <summary aria-label={label}>{summary}</summary>
      {children}
    </details>
  )
}

export default function SiteNav() {
  const path = usePathname() || '/'
  const on = (href: string) => path === href || path.startsWith(`${href}/`)
  const steps = STEP_NAV.map((s) => (
    <Link key={s.href} href={s.href} className="nav-step" aria-current={on(s.href) ? 'page' : undefined}>
      <b>{s.n}</b>{s.label}
    </Link>
  ))
  const caseReview = (
    <Link href={CASE_REVIEW_TAB.href} className="nav-tab" aria-current={on(CASE_REVIEW_TAB.href) ? 'page' : undefined}>{CASE_REVIEW_TAB.label}</Link>
  )
  // Research (Rachel, 2026-12-01: "a tab marked Research"): quiet, after the steps and the Case Review tab.
  const research = (
    <Link href="/research" className="nav-extra nav-wide" aria-current={on('/research') ? 'page' : undefined}>Research</Link>
  )
  // Podcast (Rachel, 2026-12-01: "Make a podcast tab and write coming soon!").
  const podcast = (
    <Link href="/podcast" className="nav-extra nav-wide" aria-current={on('/podcast') ? 'page' : undefined}>Podcast</Link>
  )
  const more = MORE.filter((m) => m.href !== '/research' && m.href !== '/podcast').map((m) => (
    <Link key={m.href} href={m.href} aria-current={on(m.href) ? 'page' : undefined}>{m.t}</Link>
  ))
  return (
    <>
      <nav className="site-nav" aria-label="Main">
        <span className="nav-steps">{steps}</span>
        {caseReview}
        {podcast}
        {research}
        <a href={COMMUNITY} rel="noopener" className="nav-extra">Community</a>
        <Fold className="nav-more" label="More pages" summary={<>More<i aria-hidden="true" /></>}>
          <div className="nav-more-list">
            {/* Under 1440px the five steps leave no room for Podcast and Research in the bar, so they move in here. */}
            <Link href="/podcast" className="nav-more-narrow" aria-current={on('/podcast') ? 'page' : undefined}>Podcast</Link>
            <Link href="/research" className="nav-more-narrow" aria-current={on('/research') ? 'page' : undefined}>Research</Link>
            {more}
          </div>
        </Fold>
        <HeaderLang />
      </nav>
      <Fold className="nav-menu" label="Menu" summary={<><span className="nav-burger" aria-hidden="true"><i /><i /><i /></span><span className="nav-menu-t">Menu</span></>}>
        <div className="nav-panel">
          <p className="nav-panel-h">How Plan B works &middot; five steps</p>
          <div className="nav-panel-steps">{steps}</div>
          <div className="nav-panel-cr">{caseReview}</div>
          <p className="nav-panel-h">Also</p>
          <div className="nav-panel-more">
            {podcast}
            {research}
            <a href={COMMUNITY} rel="noopener">Community</a>
            {more}
          </div>
          <div className="nav-panel-lang"><HeaderLang /></div>
        </div>
      </Fold>
    </>
  )
}
