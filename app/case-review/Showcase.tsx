'use client'

// The packet, one page at a time, laid flat like a document on a desk: an index of the pages on the side, the
// open page beside it. No fanned stack, no tilt, no ribbon (Rachel, 2026-11-30: "Mine don't look like that").
// Sample — fictional child.

import { useState } from 'react'
import { SHEETS } from './Packet'
import { DOCS } from './packet-data'

const ORDER = ['actions', 'tree', 'tests', 'letter', 'timeline', 'missing', 'map'] as const
const META = ORDER.map((id) => DOCS.find((d) => d.id === id)!)

export default function Showcase() {
  const [i, setI] = useState(0)
  const n = ORDER.length
  const go = (k: number) => setI(((k % n) + n) % n)
  const cur = META[i]
  const S = SHEETS[cur.id]
  return (
    <div className="cr-show">
      <div className="cr-show-side">
        <p className="cr-show-k">Inside the packet</p>
        <ol className="cr-show-tabs">
          {META.map((d, k) => (
            <li key={d.id}>
              <button type="button" className={k === i ? 'on' : ''} onClick={() => go(k)} aria-pressed={k === i}>
                <span>{String(k + 1).padStart(2, '0')}</span>{d.title}<em>{d.pages}</em>
              </button>
            </li>
          ))}
        </ol>
        <p className="cr-show-d">{cur.what}</p>
        <div className="cr-show-btns">
          <button type="button" onClick={() => go(i - 1)} aria-label="Previous page">&larr;</button>
          <span>{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <button type="button" onClick={() => go(i + 1)} aria-label="Next page">&rarr;</button>
        </div>
      </div>
      <div className="cr-show-page">
        <div key={cur.id} className="cr-show-sheet"><S /></div>
        <p className="cr-show-cap">Sample &middot; fictional child. Wren is invented; every name, date and number is made up to show the format. <a href={`/case-review/sample#${cur.id}`}>Read this page in full &rarr;</a></p>
      </div>
    </div>
  )
}
