'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

// Meta (Facebook + Instagram) Pixel for the paid parents test (2026-12).
//
// MARKETING SITE ONLY, same rule as the Google Ads tag in app/layout.tsx: never on
// app.planbforpans.com, where pages show a named child's labs and records.
// Standard events only: PageView here, Lead from public/start-free-click.js when a
// parent clicks through to start free. No custom events, no form fields, no
// advanced matching. autoConfig is off so Meta does not scrape button text or page
// metadata on its own. Renders nothing unless NEXT_PUBLIC_META_PIXEL_ID is set.
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID
const ENABLED = !!PIXEL_ID && /^\d+$/.test(PIXEL_ID)

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
  }
}

export default function MetaPixel() {
  const pathname = usePathname()
  const first = useRef(true)

  // The snippet tracks the first PageView; client-side route changes track the rest.
  useEffect(() => {
    if (!ENABLED) return
    if (first.current) {
      first.current = false
      return
    }
    window.fbq?.('track', 'PageView')
  }, [pathname])

  if (!ENABLED) return null

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'${PIXEL_ID}');
fbq('init','${PIXEL_ID}');
fbq('track','PageView');`}
    </Script>
  )
}
