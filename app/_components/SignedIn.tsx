'use client'

import { useEffect, useState } from 'react'

// The app sets a non-sensitive companion cookie, pb_signed_in=1, on
// .planbforpans.com while a parent is signed in (no identity in it). When it is
// there, the header and every sign-in / sign-up link go straight into the app.
// Read after mount so the server HTML is always the signed-out version.

const APP = 'https://app.planbforpans.com'
const ENTRY = /^https:\/\/app\.planbforpans\.com\/(sign-in|signup)\/?(?:[?#]|$)/

function isSignedIn(): boolean {
  return /(?:^|;\s*)pb_signed_in=1(?:;|$)/.test(document.cookie)
}

export function signedInHref(href: string): string | null {
  if (!ENTRY.test(href)) return null
  const next = new URL(href).searchParams.get('next')
  return APP + (next && /^\/(?![/\\])/.test(next) ? next : '/minta')
}

// Signed out: the one header button, "Start free" (step 1, the tracker).
// Signed in: the same spot goes straight into the app.
export function HeaderAccount({ start }: { start: string }) {
  const [signedIn, setSignedIn] = useState(false)
  useEffect(() => setSignedIn(isSignedIn()), [])
  if (signedIn) {
    return <a key="in" href={`${APP}/minta`} rel="noopener" className="nav-cta">Open my Plan B &rarr;</a>
  }
  return <a key="start" href={start} rel="noopener" className="nav-cta">Start free</a>
}

export default function SignedInLinks() {
  useEffect(() => {
    if (!isSignedIn()) return
    const run = () => {
      document.querySelectorAll<HTMLAnchorElement>(`a[href^="${APP}/"]`).forEach((a) => {
        if (a.closest('.site-nav')) return
        const href = signedInHref(a.getAttribute('href') || '')
        if (!href) return
        a.setAttribute('href', href)
        if (a.textContent?.trim() === 'Sign in') a.textContent = 'Open my Plan B →'
      })
    }
    run()
    const mo = new MutationObserver(run)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [])
  return null
}
