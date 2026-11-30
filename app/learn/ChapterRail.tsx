'use client'

import { useEffect, useState } from 'react'

// The chapter rail under the site header: it marks the chapter in view, and it
// runs the one reveal observer for the page (figures draw in as they arrive).
export default function ChapterRail({ chapters }: { chapters: { id: string; short: string }[] }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const header = document.querySelector('.site-header') as HTMLElement | null
    const setTop = () => document.documentElement.style.setProperty('--fg-top', `${header ? header.offsetHeight : 0}px`)
    setTop()
    window.addEventListener('resize', setTop)

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in-view') }),
      { threshold: 0.12, rootMargin: '-30px 0px' },
    )
    document.querySelectorAll('.fg .reveal').forEach((el) => reveal.observe(el))

    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    chapters.forEach((c) => { const el = document.getElementById(c.id); if (el) spy.observe(el) })

    return () => { window.removeEventListener('resize', setTop); reveal.disconnect(); spy.disconnect() }
  }, [chapters])

  useEffect(() => {
    if (!active) return
    const link = document.querySelector(`.fg-rail a[href="#${active}"]`) as HTMLElement | null
    const rail = link?.parentElement?.parentElement
    if (link && rail) rail.scrollTo({ left: link.offsetLeft - 16, behavior: 'smooth' })
  }, [active])

  return (
    <nav className="fg-rail" aria-label="Field Guide chapters">
      <ol>
        {chapters.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {c.short}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
