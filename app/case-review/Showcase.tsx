'use client'

// The packet as a fanned stack of real pages. Tap the stack, use the arrows,
// or hover a title to bring a page to the front. Sample — fictional child.

import { useState } from 'react'
import { SHEETS } from './Packet'
import { DOCS } from './packet-data'

const ORDER = ['tests', 'tree', 'actions', 'timeline', 'letter', 'missing', 'map'] as const
const META = ORDER.map((id) => DOCS.find((d) => d.id === id)!)

export default function Showcase() {
  const [i, setI] = useState(0)
  const n = ORDER.length
  const go = (k: number) => setI(((k % n) + n) % n)
  const cur = META[i]
  return (
    <div className="cr-show">
      <div className="cr-fan-wrap">
        <div
          className="cr-fan"
          role="button"
          tabIndex={0}
          aria-label={`Showing ${cur.title}. Show the next page.`}
          onClick={() => go(i + 1)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) } }}
        >
          {ORDER.map((id, k) => {
            const p = (k - i + n) % n
            const S = SHEETS[id]
            return (
              <div key={id} className={`cr-fan-p${p === 0 ? ' on' : ''}${p >= 4 ? ' far' : ''}`} style={{ ['--p' as string]: p, zIndex: n - p }} aria-hidden={p !== 0}>
                {p < 4 && <S />}
              </div>
            )
          })}
        </div>
        <p className="cr-fan-flag">Sample — fictional child</p>
      </div>
      <div className="cr-show-side">
        <p className="cr-show-n">{String(i + 1).padStart(2, '0')} <span>/ {String(n).padStart(2, '0')}</span></p>
        <p className="cr-show-t">{cur.title}</p>
        <p className="cr-show-d">{cur.what}</p>
        <div className="cr-show-btns">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous page">&larr;</button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next page">&rarr;</button>
        </div>
        <ol className="cr-show-tabs">
          {META.map((d, k) => (
            <li key={d.id}>
              <button type="button" className={k === i ? 'on' : ''} onClick={() => go(k)} onMouseEnter={() => go(k)} aria-pressed={k === i}>
                <span>{String(k + 1).padStart(2, '0')}</span>{d.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
