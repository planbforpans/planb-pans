// Kept out of Showcase.tsx: a 'use client' module can't hand a plain string to a server page.
export const SHOWCASE_CSS = `
.cr-show { display: grid; grid-template-columns: minmax(0, .62fr) minmax(0, 1.38fr); gap: clamp(28px, 5vw, 64px); align-items: start; margin: 0 0 clamp(56px, 8vw, 96px); }
.cr-show-side { position: sticky; top: 110px; }
.cr-show-k { font-family: var(--font-mono); font-size: var(--t-label); letter-spacing: .2em; text-transform: uppercase; color: var(--sand-dark); margin: 0 0 10px; }
.cr-show-tabs { list-style: none; margin: 0 0 18px; padding: 0; border-top: 1px solid var(--ink); }
.cr-show-tabs button { display: grid; grid-template-columns: 28px 1fr auto; gap: 8px; align-items: baseline; width: 100%; text-align: left; padding: 11px 0; border: 0; border-bottom: 1px solid var(--rule); background: none; font-family: var(--font-display); font-size: 19px; line-height: 1.2; color: var(--ink-soft); cursor: pointer; min-height: 44px; transition: color .2s; }
.cr-show-tabs button span { font-family: var(--font-mono); font-size: 11px; color: var(--sand-dark); }
.cr-show-tabs button em { font-style: normal; font-family: var(--font-mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: var(--sand-dark); }
.cr-show-tabs button.on { color: var(--ink); }
.cr-show-tabs button.on span { color: var(--teal); }
.cr-show-tabs button.on { box-shadow: inset 0 -2px 0 var(--teal); }
.cr-show-tabs button:hover { color: var(--teal); }
.cr-show-d { font-size: var(--t-body); line-height: 1.6; color: var(--ink-soft); margin: 0 0 16px; }
.cr-show-btns { display: flex; align-items: center; gap: 12px; }
.cr-show-btns span { font-family: var(--font-mono); font-size: 11px; letter-spacing: .12em; color: var(--sand-dark); }
.cr-show-btns button { width: 44px; height: 44px; border: 1px solid var(--ink); background: #fff; font-size: 18px; cursor: pointer; color: var(--ink); transition: background .2s, color .2s; }
.cr-show-btns button:hover, .cr-show-btns button:focus-visible { background: var(--ink); color: #fff; }
.cr-show-page { min-width: 0; }
.cr-show-sheet { position: relative; max-height: 820px; overflow: hidden; box-shadow: 8px 8px 0 var(--cream-soft); }
.cr-show-sheet::after { content: ''; position: absolute; inset: auto 0 0 0; height: 110px; background: linear-gradient(rgba(255,254,251,0), #FFFEFB 80%); pointer-events: none; }
.cr-show-cap { font-size: var(--t-small); line-height: 1.55; color: var(--sand-dark); margin: 16px 0 0; max-width: 64ch; }
.cr-show-cap a { color: var(--teal); text-decoration: underline; text-underline-offset: 3px; }
@media (prefers-reduced-motion: no-preference) { .cr-show-sheet { animation: crFadeIn .45s ease both; } }
@media (max-width: 900px) {
  .cr-show { grid-template-columns: minmax(0, 1fr); }
  .cr-show-side { position: static; min-width: 0; }
  .cr-show-tabs { display: flex; gap: 0; overflow-x: auto; border-bottom: 1px solid var(--rule); scrollbar-width: none; }
  .cr-show-tabs li { flex: none; }
  .cr-show-tabs button { display: flex; gap: 6px; width: auto; padding: 10px 12px 10px 0; margin-right: 12px; border-bottom: 0; font-size: 16px; white-space: nowrap; }
  .cr-show-tabs button em { display: none; }
  .cr-show-sheet { max-height: 640px; box-shadow: 5px 5px 0 var(--cream-soft); }
}
`
