'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactNode } from 'react'
import HeaderLang from './HeaderLang'
import { STEP_NAV } from '@/lib/plan-b-order'
import { COMMUNITY, MORE } from './site-links'

// The top nav is the five steps, numbered, in order (Rachel, 2026-11-30: "We want parents to fully understand how
// the five steps work. Everything else is extra."). Community sits after them; everything else waits under More.
// Under 1100px the whole nav folds into one Menu button whose first block is the five steps.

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
  const more = MORE.map((m) => (
    <Link key={m.href} href={m.href} aria-current={on(m.href) ? 'page' : undefined}>{m.t}</Link>
  ))
  return (
    <>
      <nav className="site-nav" aria-label="Main">
        <span className="nav-steps">{steps}</span>
        <a href={COMMUNITY} rel="noopener" className="nav-extra">Community</a>
        <Fold className="nav-more" label="More pages" summary={<>More<i aria-hidden="true" /></>}>
          <div className="nav-more-list">{more}</div>
        </Fold>
        <HeaderLang />
      </nav>
      <Fold className="nav-menu" label="Menu" summary={<><span className="nav-burger" aria-hidden="true"><i /><i /><i /></span><span className="nav-menu-t">Menu</span></>}>
        <div className="nav-panel">
          <p className="nav-panel-h">How Plan B works &middot; five steps</p>
          <div className="nav-panel-steps">{steps}</div>
          <p className="nav-panel-h">Also</p>
          <div className="nav-panel-more">
            <a href={COMMUNITY} rel="noopener">Community</a>
            {more}
          </div>
          <div className="nav-panel-lang"><HeaderLang /></div>
        </div>
      </Fold>
    </>
  )
}
