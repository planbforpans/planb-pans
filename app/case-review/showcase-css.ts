// Kept out of Showcase.tsx: a 'use client' module can't hand a plain string to a server page.
export const SHOWCASE_CSS = `
.cr-show { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, .8fr); gap: clamp(28px, 5vw, 72px); align-items: start; margin: 0 0 clamp(56px, 8vw, 96px); }
.cr-fan-wrap { position: relative; padding: 18px 70px 30px 0; }
.cr-fan { position: relative; height: clamp(560px, 62vw, 760px); cursor: pointer; outline: none; perspective: 1600px; }
.cr-fan:focus-visible { outline: 2px solid var(--teal); outline-offset: 8px; }
.cr-fan-p { position: absolute; inset: 0; overflow: hidden; background: #fff; transform-origin: 30% 100%;
  transform: translate(calc(var(--p) * 15px), calc(var(--p) * -6px)) rotate(calc(var(--p) * 2.4deg)) scale(calc(1 - var(--p) * .025));
  box-shadow: 0 1px 0 var(--sand), 0 calc(8px + var(--p) * 2px) calc(24px + var(--p) * 6px) -12px rgba(31,36,36,.38);
  transition: transform .6s cubic-bezier(.2,.8,.2,1), box-shadow .6s, opacity .4s; }
.cr-fan-p:not(.on) { pointer-events: none; }
.cr-fan-p:not(.on)::after { content: ''; position: absolute; inset: 0; background: rgba(240,243,242, calc(var(--p) * .12)); }
.cr-fan-p.far { opacity: 0; }
.cr-fan-p::before { content: ''; position: absolute; inset: auto 0 0 0; height: 90px; background: linear-gradient(rgba(255,255,255,0), #fff); z-index: 2; }
.cr-fan-p .cr-sheet { border: 1px solid var(--sand); min-height: 100%; }
.cr-fan:hover .cr-fan-p.on { transform: translate(-4px, -6px) rotate(-.8deg); }
.cr-fan-flag { position: absolute; left: 0; bottom: 6px; z-index: 20; margin: 0; font-family: var(--font-mono); font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: #fff; background: var(--signal); padding: 6px 10px 5px; transform: rotate(-3deg); box-shadow: 0 6px 14px -6px rgba(0,0,0,.4); }
.cr-show-side { position: sticky; top: 110px; }
.cr-show-n { font-family: var(--font-display); font-size: 64px; line-height: 1; margin: 0; color: var(--teal); }
.cr-show-n span { font-size: 22px; color: var(--sand-dark); }
.cr-show-t { font-family: var(--font-display); font-size: clamp(26px, 3vw, 36px); line-height: 1.1; margin: 10px 0 8px; }
.cr-show-d { font-size: var(--t-body); line-height: 1.6; color: var(--ink-soft); margin: 0 0 18px; min-height: 5.2em; }
.cr-show-btns { display: flex; gap: 8px; margin: 0 0 22px; }
.cr-show-btns button { width: 48px; height: 48px; border: 1px solid var(--ink); background: #fff; font-size: 20px; cursor: pointer; color: var(--ink); }
.cr-show-btns button:hover { background: var(--ink); color: #fff; }
.cr-show-tabs { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--ink); }
.cr-show-tabs button { display: flex; gap: 12px; align-items: baseline; width: 100%; text-align: left; padding: 11px 0; border: 0; border-bottom: 1px solid var(--rule); background: none; font-family: var(--font-body); font-size: var(--t-body); color: var(--ink-soft); cursor: pointer; min-height: 44px; transition: color .2s, padding .3s; }
.cr-show-tabs button span { font-family: var(--font-mono); font-size: 11px; color: var(--sand-dark); }
.cr-show-tabs button.on { color: var(--ink); font-weight: 600; padding-left: 10px; box-shadow: inset 3px 0 0 var(--teal); }
.cr-show-tabs button:hover { color: var(--teal); }
@media (prefers-reduced-motion: reduce) { .cr-fan-p { transition: none; } }
@media (max-width: 900px) {
  .cr-show { grid-template-columns: 1fr; }
  .cr-show-side { position: static; order: -1; }
  .cr-show-n { font-size: 44px; }
  .cr-show-d { min-height: 0; }
  .cr-show-tabs { display: flex; flex-wrap: wrap; gap: 6px; border: 0; }
  .cr-show-tabs button { width: auto; border: 1px solid var(--sand); padding: 8px 10px; font-size: 13px; min-height: 40px; background: #fff; }
  .cr-show-tabs button.on { padding-left: 10px; box-shadow: none; border-color: var(--teal); color: var(--teal); }
  .cr-fan-wrap { padding: 10px 44px 30px 0; }
  .cr-fan { height: 600px; }
  .cr-fan-p { transform: translate(calc(var(--p) * 10px), calc(var(--p) * -4px)) rotate(calc(var(--p) * 1.8deg)) scale(calc(1 - var(--p) * .02)); }
}
`
