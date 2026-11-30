'use client'

import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import ResearchFeed, { Meter, feedCss } from './ResearchFeed'
import type { Strength } from '@/content/nonspeaker-research'

// Interventions for Non-Speakers (Rachel, 2026-11-29: "We are the research hub.").
// Redesign 2026-11-29 (Rachel: "very wordy and needs more graphics"): visual first. Every section is one figure
// plus a sentence or two; the full evidence notes and every source live in "Read the research" drawers.
// New studies go in content/nonspeaker-research.ts (the feed), and the relevant drawer, and UPDATED moves.
// Plain language, graded evidence, no outcome promises, not medical advice.

const APP = 'https://app.planbforpans.com'
const SIGNUP = `${APP}/signup?from=nonspeakers&interest=nonspeakers&next=/tracker`
const SUBSCRIBE = `${APP}/api/lists/subscribe`
const UPDATED = 'November 29, 2026'
const AAP = 'https://depts.washington.edu/dbpeds/ID.Eval.Mgt.Children.ASD(AAP.2020).pdf'

export const hubCss = `
.ns{ background:var(--cream); color:var(--ink); font-family:var(--font-body); font-size:var(--t-body); line-height:1.65; overflow-x:hidden }
.ns *{ box-sizing:border-box }
.ns a{ color:var(--teal); text-underline-offset:3px }
.ns .w{ max-width:1080px; margin:0 auto; padding:0 16px }
@media (min-width:700px){ .ns .w{ padding:0 32px } }
.ns h1,.ns h2,.ns h3{ font-family:var(--font-display); font-weight:400; color:var(--ink) }
.ns h2{ font-size:clamp(34px,5.4vw,60px); line-height:1.02; letter-spacing:-.02em; margin:6px 0 14px; max-width:820px }
.ns .lead{ font-size:clamp(17px,1.9vw,20px); line-height:1.55; color:var(--ink-soft); max-width:620px; margin:0 }
.ns .lead b{ color:var(--ink); font-weight:600 }
.ns .figl{ font-family:var(--font-mono); font-size:12px; letter-spacing:.04em; color:var(--teal); margin:0 }
.ns section{ padding:clamp(64px,9vw,120px) 0 0 }
.ns .figure{ margin:34px 0 0 }

/* hero: chart paper */
.ns .hero{ position:relative; padding:28px 0 56px; background-image:linear-gradient(var(--grid) 1px, transparent 1px), linear-gradient(90deg, var(--grid) 1px, transparent 1px); background-size:24px 24px; border-bottom:1px solid var(--rule) }
.ns .crumb{ font-family:var(--font-mono); font-size:12px; color:var(--ink-soft); margin:0 }
.ns .crumb a{ color:var(--ink-soft) }
.ns .hgrid{ display:grid; grid-template-columns:1fr; gap:36px; margin-top:8px; align-items:start }
@media (min-width:900px){ .ns .hgrid{ grid-template-columns:.85fr 1fr; gap:64px; margin-top:20px } }
.ns h1{ font-size:clamp(42px,12vw,128px); line-height:.9; letter-spacing:-.035em; margin:34px 0 0 }
.ns h1 span{ display:block; white-space:nowrap; color:var(--teal) }
@media (min-width:700px){ .ns h1 span{ padding-left:.9em } }
.ns .hub{ font-family:var(--font-display); font-style:italic; font-size:clamp(20px,2.4vw,26px); line-height:1.3; color:var(--ink); margin:26px 0 14px; max-width:520px }
.ns .stamp{ display:inline-flex; align-items:center; gap:9px; font-family:var(--font-mono); font-size:12px; color:var(--ink-soft); background:#fff; border:1px solid var(--sand); padding:7px 11px }
.ns .stamp i{ width:7px; height:7px; border-radius:50%; background:var(--teal); animation:nsPulse 2.4s ease-in-out infinite }
@keyframes nsPulse{ 50%{ opacity:.25 } }
.ns .nma{ font-size:13.5px; color:var(--ink-soft); margin:22px 0 0; max-width:520px }
.ns .nma b{ color:var(--ink) }

/* Fig 1: two lanes */
.ns .lanes{ position:relative; background:#fff; border:1px solid var(--ink); padding:20px 18px 18px; margin:0 }
.ns .lanes .start{ display:flex; align-items:center; gap:10px; font-family:var(--font-display); font-size:20px; margin:0 0 4px }
.ns .lanes .start::before{ content:''; width:14px; height:14px; border-radius:50%; background:var(--ink) }
.ns .lanes .pair{ display:grid; grid-template-columns:1fr 1fr; gap:14px; position:relative }
.ns .lane h3{ font-size:clamp(19px,2.2vw,23px); line-height:1.1; margin:14px 0 10px; min-height:2.2em }
.ns .lane.a h3{ color:var(--teal) }
.ns .lane ol{ list-style:none; margin:0; padding:0 0 0 20px; position:relative }
.ns .lane ol::before{ content:''; position:absolute; left:5px; top:4px; bottom:8px; width:3px; background:var(--teal); transform-origin:top; animation:nsGrow 1.6s cubic-bezier(.3,.7,.2,1) .2s both }
.ns .lane.b ol::before{ width:0; border-left:3px dotted var(--ink); background:none; animation-delay:.5s }
.ns .lane li{ position:relative; font-size:14.5px; line-height:1.35; padding:0 0 15px 6px; animation:nsFade .6s ease both }
.ns .lane li::before{ content:''; position:absolute; left:-20px; top:3px; width:13px; height:13px; border-radius:50%; background:var(--teal); border:2px solid #fff; box-shadow:0 0 0 1.5px var(--teal) }
.ns .lane.b li::before{ background:#fff; box-shadow:0 0 0 1.5px var(--ink) }
.ns .lane li:nth-child(1){ animation-delay:.7s } .ns .lane li:nth-child(2){ animation-delay:.9s } .ns .lane li:nth-child(3){ animation-delay:1.1s } .ns .lane li:nth-child(4){ animation-delay:1.3s }
.ns .lane.b li:nth-child(1){ animation-delay:1s } .ns .lane.b li:nth-child(2){ animation-delay:1.2s } .ns .lane.b li:nth-child(3){ animation-delay:1.4s } .ns .lane.b li:nth-child(4){ animation-delay:1.6s }
.ns .lanes .cap{ border-top:1px solid var(--rule); margin:6px 0 0; padding-top:10px; font-size:13px; color:var(--ink-soft) }
@keyframes nsGrow{ from{ transform:scaleY(0) } to{ transform:scaleY(1) } }
@keyframes nsFade{ from{ opacity:0; transform:translateX(-6px) } to{ opacity:1; transform:none } }

/* research feed */
.ns .feedhead{ display:flex; justify-content:space-between; align-items:flex-end; gap:16px; flex-wrap:wrap; margin:0 0 22px }
.ns .feedhead h2{ margin:6px 0 8px }
.ns .feedlinks{ display:flex; gap:18px; flex-wrap:wrap; font-weight:600; font-size:15px }
.ns .feedlinks a{ min-height:44px; display:inline-flex; align-items:center }
.ns .sub{ display:grid; grid-template-columns:1fr; gap:14px; align-items:center; background:var(--teal); color:#fff; padding:clamp(20px,4vw,30px); margin:0 }
@media (min-width:820px){ .ns .sub{ grid-template-columns:1fr 1.15fr; gap:30px } }
.ns .sub h3{ color:#fff; font-size:clamp(24px,3vw,32px); line-height:1.1; margin:0 0 6px }
.ns .sub p{ margin:0; font-size:14px; color:#DCEBE9 }
.ns .sub form{ display:flex; gap:8px; flex-wrap:wrap }
.ns .sub input[type=email]{ flex:1 1 220px; min-width:0; min-height:50px; padding:0 16px; border:0; background:#fff; font:inherit; color:var(--ink); border-radius:0 }
.ns .sub button{ min-height:50px; padding:0 22px; background:var(--ink); color:#fff; border:0; font:inherit; font-weight:600; cursor:pointer }
.ns .sub button[disabled]{ opacity:.6; cursor:default }
.ns .sub a{ color:#fff }
.ns .sub input:focus-visible,.ns .sub button:focus-visible{ outline:3px solid var(--teal-light); outline-offset:2px }
.ns .hp{ position:absolute; left:-9999px; width:1px; height:1px; overflow:hidden }
.ns .msg{ flex-basis:100%; font-size:14px; margin:4px 0 0 !important; color:#fff !important }

/* drawers */
.ns details.dr{ margin:30px 0 0; border-top:1px solid var(--ink); border-bottom:1px solid var(--rule); max-width:860px }
.ns details.dr > summary{ list-style:none; cursor:pointer; display:flex; align-items:center; flex-wrap:wrap; gap:4px 12px; min-height:52px; padding:8px 0; font-weight:600; color:var(--ink) }
.ns details.dr > summary::-webkit-details-marker{ display:none }
.ns details.dr > summary::before{ content:''; width:18px; height:18px; flex:none; background:linear-gradient(var(--teal),var(--teal)) center/18px 2px no-repeat, linear-gradient(var(--teal),var(--teal)) center/2px 18px no-repeat; transition:transform .3s ease }
.ns details.dr[open] > summary::before{ transform:rotate(45deg) }
.ns details.dr > summary span{ font-weight:400; color:var(--ink-soft); font-size:14px }
.ns details.dr > summary:focus-visible{ outline:2px solid var(--teal); outline-offset:3px }
.ns .drb{ padding:4px 0 22px; font-size:15px; line-height:1.65; color:var(--ink-soft) }
.ns .drb p{ margin:0 0 12px }
.ns .drb b{ color:var(--ink) }
.ns .drb ul,.ns .drb ol{ margin:0 0 12px; padding-inline-start:20px }
.ns .drb li{ margin:0 0 8px }
.ns details.dr[open] .drb{ animation:nsOpen .35s ease }
@keyframes nsOpen{ from{ opacity:0; transform:translateY(-4px) } to{ opacity:1; transform:none } }

/* Fig: device */
.ns .two{ display:grid; grid-template-columns:1fr; gap:36px; align-items:center }
@media (min-width:860px){ .ns .two{ grid-template-columns:1fr 1fr; gap:56px } }
.ns svg text{ font-family:var(--font-body) }
.ns .dev{ width:100%; max-width:440px; height:auto; display:block }
.ns .dev .tile rect{ fill:#fff; stroke:var(--ink); stroke-width:1 }
.ns .dev .tile text{ font-size:13px; fill:var(--ink); text-anchor:middle }
.ns .dev .tile.hot rect{ fill:var(--teal); stroke:var(--teal) }
.ns .dev .tile.hot text{ fill:#fff; font-weight:600 }
.ns .dev .ring{ fill:none; stroke:var(--teal); stroke-width:1.5; transform-box:fill-box; transform-origin:center; animation:nsRing 2.4s ease-out infinite }
.ns .dev .ring.r2{ animation-delay:.8s }
@keyframes nsRing{ from{ transform:scale(.6); opacity:.9 } to{ transform:scale(1.9); opacity:0 } }
.ns .dev .say{ font-family:var(--font-display); font-size:30px; fill:var(--ink) }
.ns .dev .small{ font-size:13px; fill:var(--ink-soft) }

/* bars */
.ns .kbars{ display:grid; gap:14px; max-width:520px }
.ns .bar{ display:grid; grid-template-columns:1fr; gap:4px }
.ns .bar .t{ font-size:14px; color:var(--ink-soft) }
.ns .bar .track{ display:flex; align-items:center; gap:10px }
.ns .bar .fill{ height:22px; background:var(--teal); transform-origin:left; transition:transform 1.3s cubic-bezier(.3,.7,.2,1) }
.ns .bar.b .fill{ background:var(--sand-dark) }
.ns .bar .n{ font-family:var(--font-display); font-size:30px; line-height:1; color:var(--ink) }
.ns .note-s{ font-size:13px; color:var(--ink-soft); margin:10px 0 0; max-width:560px }

/* 27 dots */
.ns .dots{ display:grid; grid-template-columns:repeat(9,22px); gap:8px; margin:0 0 12px }
.ns .dots i{ width:22px; height:22px; border-radius:50%; border:1.5px solid var(--teal); transition:background .4s ease }
.ns .dots i.g{ background:var(--teal) }
.ns .key{ display:flex; flex-wrap:wrap; gap:6px 18px; font-size:13.5px; color:var(--ink-soft); margin:0 }
.ns .key span{ display:inline-flex; align-items:center; gap:7px }
.ns .key i{ width:12px; height:12px; border-radius:50%; border:1.5px solid var(--teal); display:inline-block }
.ns .key i.g{ background:var(--teal) }
.ns .key i.sq{ border-radius:0 }
.ns .key i.lt{ background:var(--teal-light); border-color:var(--teal-light) }
.ns .key i.x{ border-color:var(--signal) }
.ns .zero{ font-family:var(--font-display); font-size:clamp(64px,10vw,104px); line-height:.85; color:var(--ink); margin:0 }
.ns .zero small{ font-size:15px; color:var(--ink-soft); display:block; margin-top:10px; font-family:var(--font-body); line-height:1.4 }

/* subway */
.ns .metro{ display:grid; grid-template-columns:1fr; gap:34px; margin-top:34px }
@media (min-width:860px){ .ns .metro{ grid-template-columns:1.2fr 1fr; gap:48px } }
.ns .line{ list-style:none; margin:0; padding:0 0 0 52px; position:relative }
.ns .line::before{ content:''; position:absolute; left:15px; top:16px; bottom:22px; width:6px; background:var(--teal); transform-origin:top; transition:transform 1.4s cubic-bezier(.3,.7,.2,1) }
.ns .line > li{ position:relative; padding:0 0 30px }
.ns .line .stn{ position:absolute; left:-52px; top:0; width:36px; height:36px; border-radius:50%; background:#fff; border:5px solid var(--teal); display:grid; place-items:center; font-family:var(--font-mono); font-size:13px; font-weight:600; color:var(--ink) }
.ns .line h3{ font-size:clamp(22px,2.6vw,28px); line-height:1.1; margin:2px 0 4px }
.ns .line .when{ font-size:13px; color:var(--teal); font-weight:600; margin:0 0 2px }
.ns .line p{ margin:0; font-size:15px; color:var(--ink-soft); max-width:460px }
.ns .branch{ position:relative; padding:0 0 0 18px }
.ns .branch h3{ font-size:22px; margin:0 0 14px }
.ns .branch ul{ list-style:none; margin:0; padding:0; border-left:2px dashed var(--ink) }
.ns .branch li{ position:relative; padding:0 0 14px 22px; font-size:14.5px; line-height:1.4; color:var(--ink-soft) }
.ns .branch li::before{ content:''; position:absolute; left:-2px; top:9px; width:14px; height:2px; background:var(--ink) }
.ns .branch li b{ color:var(--ink); display:block; font-weight:600 }

/* fork */
.ns .fork{ width:100%; max-width:520px; height:auto; display:block }
.ns .fork .road{ fill:none; stroke:var(--sand-dark); stroke-width:2 }
.ns .fork .road.i{ stroke:var(--teal); stroke-width:4; stroke-dasharray:360; stroke-dashoffset:360; transition:stroke-dashoffset 1.6s cubic-bezier(.3,.7,.2,1) .2s }
.ns .fork .lab{ font-size:17px; fill:var(--ink-soft) }
.ns .fork .lab.k{ fill:var(--teal); font-weight:600 }
.ns .fork .big{ font-family:var(--font-display); font-size:26px; fill:var(--ink) }

/* leucovorin timeline */
.ns .tline{ list-style:none; margin:34px 0 0; padding:0; display:grid; grid-template-columns:1fr; position:relative; max-width:1000px }
.ns .tline li{ position:relative; padding:0 0 22px 28px; border-left:2px solid var(--ink); margin-left:7px }
.ns .tline li:last-child{ border-left-color:transparent }
.ns .tline li::before{ content:''; position:absolute; left:-9px; top:2px; width:16px; height:16px; border-radius:50%; background:#fff; border:2px solid var(--ink) }
@media (min-width:760px){
  .ns .tline{ grid-template-columns:repeat(4,1fr); gap:24px }
  .ns .tline::before{ content:''; position:absolute; left:0; right:0; top:9px; height:2px; background:var(--ink) }
  .ns .tline li{ padding:34px 0 0; border:0; margin:0 }
  .ns .tline li::before{ left:0; top:2px }
}
.ns .tline li.x::before{ background:var(--signal); border-color:var(--signal) }
.ns .tline li.ok::before{ background:var(--teal); border-color:var(--teal) }
.ns .tline .y{ font-family:var(--font-display); font-size:26px; line-height:1; display:block; margin-bottom:6px }
.ns .tline .tx{ font-size:15px; line-height:1.45; color:var(--ink-soft); display:block; max-width:300px }
.ns .tline li.x .tx s{ color:var(--signal) }

/* waffle */
.ns .waffle{ display:grid; grid-template-columns:repeat(10,1fr); gap:4px; width:100%; max-width:320px; margin:0 0 14px }
.ns .waffle i{ aspect-ratio:1; border:1.2px solid var(--teal); transition:background .35s ease }
.ns .waffle i.f{ background:var(--teal) }
.ns .waffle i.p{ background:var(--teal-light); border-color:var(--teal-light) }

/* evidence strength */
.ns .ev{ list-style:none; margin:30px 0 0; padding:0; border-top:1.5px solid var(--ink); max-width:900px }
.ns .ev li{ display:grid; grid-template-columns:1fr auto; gap:4px 16px; align-items:center; padding:12px 0; border-bottom:1px solid var(--rule) }
.ns .ev .nm{ font-size:15.5px; color:var(--ink); line-height:1.35 }
.ns .ev .gr{ grid-column:1 / -1; font-size:13px; color:var(--ink-soft) }
@media (min-width:700px){ .ns .ev li{ grid-template-columns:1.5fr 70px 1fr } .ns .ev .gr{ grid-column:auto } }
.ns .ev li.null .nm{ color:var(--ink-soft); text-decoration:line-through; text-decoration-color:var(--signal) }
.ns .ev li.null .gr{ color:var(--signal) }
.ns .ev li.grp{ display:block; padding:26px 0 8px; border-bottom:1px solid var(--ink); font-family:var(--font-display); font-size:22px }
.ns .evkey{ display:flex; flex-wrap:wrap; gap:8px 22px; font-size:13px; color:var(--ink-soft); margin:18px 0 0 }
.ns .evkey span{ display:inline-flex; gap:8px; align-items:center }

/* struck tags */
.ns .struck{ display:flex; flex-wrap:wrap; gap:10px; margin:30px 0 0; padding:0; list-style:none; max-width:900px }
.ns .struck li{ font-family:var(--font-display); font-size:clamp(19px,2.4vw,25px); line-height:1.15; padding:8px 14px; border:1px solid var(--sand-dark); color:var(--ink-soft) }
.ns .struck li s{ text-decoration-color:var(--ink); text-decoration-thickness:1.5px }
.ns .struck li.harm{ border-color:var(--signal); color:var(--signal) }
.ns .struck li.harm s{ text-decoration-color:var(--signal) }
.ns .struck li small{ font-family:var(--font-body); font-size:12px; margin-left:8px; font-weight:600 }

/* big numbers */
.ns .duo{ display:flex; flex-wrap:wrap; gap:20px 48px; margin:30px 0 0 }
.ns .duo div{ min-width:140px }
.ns .duo b{ display:block; font-family:var(--font-display); font-weight:400; font-size:clamp(56px,9vw,96px); line-height:.9; color:var(--ink) }
.ns .duo b.t{ color:var(--teal) }
.ns .duo span{ display:block; font-size:14px; color:var(--ink-soft); margin-top:8px; max-width:230px }

/* calendar strip */
.ns .cal{ margin:34px 0 0; max-width:900px }
.ns .cal .wk{ display:grid; grid-template-columns:repeat(24,1fr) 2fr; gap:3px; align-items:end; height:92px }
.ns .cal .wk i{ display:block; height:26px; background:var(--cream-light); border:1px solid var(--rule); transform-origin:bottom; transition:transform .5s cubic-bezier(.3,.7,.2,1) }
.ns .cal .wk i.v{ background:var(--teal-light); border-color:var(--teal-light); height:44px }
.ns .cal .wk i.b0{ background:var(--teal); border-color:var(--teal); height:60px }
.ns .cal .wk i.chk{ background:var(--signal); border-color:var(--signal); height:92px }
.ns .cal .wk i.end{ background:none; border:1.5px dashed var(--ink); height:70px }
.ns .cal .ax{ display:grid; grid-template-columns:repeat(24,1fr) 2fr; gap:3px; font-family:var(--font-mono); font-size:11px; color:var(--ink-soft); margin-top:6px }
.ns .cal .ax span{ white-space:nowrap }
.ns .cal .legend{ display:grid; grid-template-columns:1fr 1fr; gap:14px; margin:22px 0 0 }
@media (min-width:760px){ .ns .cal .legend{ grid-template-columns:repeat(4,1fr); gap:20px } }
.ns .cal .legend div{ font-size:14px; line-height:1.4; color:var(--ink-soft); border-top:4px solid var(--teal-light); padding-top:8px }
.ns .cal .legend div b{ display:block; color:var(--ink) }
.ns .cal .legend .l0{ border-color:var(--teal) } .ns .cal .legend .l2{ border-color:var(--signal) } .ns .cal .legend .l3{ border-top-style:dashed; border-color:var(--ink) }

/* red flags */
.ns .flags{ list-style:none; margin:26px 0 0; padding:0; max-width:820px; border-top:3px solid var(--signal) }
.ns .flags li{ padding:13px 0 13px 30px; border-bottom:1px solid var(--rule); position:relative; font-size:16px; line-height:1.45 }
.ns .flags li::before{ content:''; position:absolute; left:2px; top:23px; width:14px; height:2px; background:var(--signal) }
.ns .flags li.urgent{ background:#FBEDEE; padding-right:12px }
.ns .flags li.urgent b{ color:var(--signal) }

/* open questions */
.ns .qs{ display:flex; gap:6px; flex-wrap:wrap; margin:22px 0 0 }
.ns .qs i{ width:28px; height:28px; border-radius:50%; border:1.5px dashed var(--ink); display:grid; place-items:center; font-family:var(--font-display); font-style:normal; font-size:17px; color:var(--ink-soft) }

/* CTA */
.ns .cta{ background:var(--teal); color:#fff; margin-top:clamp(64px,9vw,120px); padding:clamp(56px,8vw,96px) 0 }
.ns .cta h2{ color:#fff }
.ns .cta p{ color:#E3EFEE; max-width:560px; margin:0 0 22px; font-size:17px }
.ns .tally{ width:100%; max-width:440px; height:auto; display:block }
.ns .tally path{ stroke:#fff; stroke-width:3; stroke-linecap:round; fill:none; stroke-dasharray:90; stroke-dashoffset:0; transition:stroke-dashoffset .35s ease }
.ns .tally text{ fill:#CFE3DF; font-size:14px }
.ns .cta a.btn{ display:inline-flex; align-items:center; min-height:52px; padding:0 24px; background:#fff; color:var(--teal-deep); text-decoration:none; font-weight:600 }
.ns .cta a.btn:hover{ background:var(--cream-light) }
.ns .cta a.btn:focus-visible{ outline:3px solid #fff; outline-offset:3px }

.ns .src{ columns:2 320px; column-gap:36px; font-size:14px; margin:6px 0 0; padding-inline-start:22px }
.ns .src li{ break-inside:avoid; margin:0 0 6px; overflow-wrap:anywhere }
.ns .foot{ padding-bottom:90px }
.ns table{ width:100%; border-collapse:collapse; font-size:14px; line-height:1.5 }
.ns th{ text-align:start; font-weight:600; color:var(--ink); padding:0 10px 8px 0; border-bottom:1px solid var(--ink) }
.ns td{ vertical-align:top; padding:10px 10px 10px 0; border-bottom:1px solid var(--rule) }
@media (max-width:700px){ .ns thead{ display:none } .ns tr{ display:block; padding:10px 0; border-bottom:1px solid var(--rule) } .ns td{ display:block; padding:2px 0; border:0 } .ns td:first-child{ color:var(--ink); font-weight:600 } }

/* figures play as they scroll in (only with scripting on and motion allowed) */
@media (scripting: enabled) and (prefers-reduced-motion: no-preference){
  .ns .rv:not(.in) .fill{ transform:scaleX(0) }
  .ns .rv:not(.in) .dots i.g, .ns .rv:not(.in) .waffle i.f, .ns .rv:not(.in) .waffle i.p{ background:transparent }
  .ns .line.rv:not(.in)::before{ transform:scaleY(0) }
  .ns .rv.in .fork .road.i{ stroke-dashoffset:0 }
  .ns .rv:not(.in) .cal .wk i{ transform:scaleY(.12) }
  .ns .rv:not(.in) .tally path{ stroke-dashoffset:90 }
}
@media (scripting: none), (prefers-reduced-motion: reduce){ .ns .fork .road.i{ stroke-dashoffset:0 } }
@media (prefers-reduced-motion: reduce){
  .ns *, .ns *::before{ animation:none !important; transition:none !important }
}
` + feedCss

function L({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Drawer({ label, n, children }: { label?: string; n?: number; children: ReactNode }) {
  return (
    <details className="dr">
      <summary>{label || 'Read the research'}{n ? <span>{n} sources</span> : null}</summary>
      <div className="drb">{children}</div>
    </details>
  )
}

export function Signup() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error' | 'offline'>('idle')
  const [err, setErr] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!email) return
    setState('sending')
    try {
      const res = await fetch(SUBSCRIBE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, list: 'nonspeakers', source: 'site-nonspeakers', website }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data && data.ok) { setState('ok'); return }
      setErr(data && typeof data.error === 'string' ? data.error : '')
      setState('error')
    } catch {
      setState('offline')
    }
  }

  return (
    <div className="sub" id="subscribe">
      <div>
        <h3>Get each new study in your inbox</h3>
        <p>A short note when a study changes something on this page. No more than every two weeks.</p>
      </div>
      {state === 'ok' ? (
        <p className="msg" role="status">Check your email and tap the link to confirm.</p>
      ) : (
        <form onSubmit={submit}>
          <input type="email" required placeholder="you@example.com" aria-label="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className="hp" aria-hidden="true">
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
          </div>
          <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send me new studies'}</button>
          {state === 'error' && <p className="msg" role="status">{err || 'That didn’t go through. Please check the address and try again.'} You can also <a href={SIGNUP}>sign up in the free Plan B app</a> to get updates.</p>}
          {state === 'offline' && <p className="msg" role="status">We couldn’t reach the list just now. <a href={SIGNUP}>Sign up in the free Plan B app</a> to get updates.</p>}
        </form>
      )}
    </div>
  )
}

function Device() {
  const words = ['I', 'want', 'more', 'go', 'eat', 'play', 'help', 'stop', 'look', 'open', 'you', 'all done']
  return (
    <svg className="dev" viewBox="0 0 400 330" role="img" aria-label="A tablet with a grid of core words. The tile for 'more' lights up where an adult taps it while saying the word.">
      <rect x="8" y="14" width="250" height="306" rx="18" fill="var(--cream-light)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="133" cy="302" r="6" fill="none" stroke="var(--ink)" strokeWidth="1" />
      {words.map((w, i) => {
        const x = 26 + (i % 3) * 74, y = 34 + Math.floor(i / 3) * 62
        return (
          <g key={w} className={`tile${w === 'more' ? ' hot' : ''}`}>
            <rect x={x} y={y} width="66" height="52" rx="4" />
            <text x={x + 33} y={y + 31}>{w}</text>
          </g>
        )
      })}
      <circle className="ring" cx="207" cy="60" r="16" />
      <circle className="ring r2" cx="207" cy="60" r="16" />
      <path d="M262 52 C 290 44, 300 44, 318 52" fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="3 4" />
      <text x="276" y="90" className="say">“more?”</text>
      <text x="290" y="114" className="small">said out loud</text>
      <text x="290" y="131" className="small">while tapping</text>
      <text x="278" y="214" className="small">No demand</text>
      <text x="278" y="231" className="small">to repeat it.</text>
      <text x="278" y="262" className="small">Every adult,</text>
      <text x="278" y="279" className="small">all day.</text>
    </svg>
  )
}

function Fork() {
  return (
    <svg className="fork" viewBox="0 0 400 290" role="img" aria-label="A road that forks. The main road continues with therapy and the four checks. A branch turns off when language loss tracks infections or illness, toward neuroimmunology.">
      <path className="road" d="M4 236 L 396 236" />
      <path className="road" d="M4 252 L 396 252" />
      <path className="road i" d="M110 244 C 200 244, 190 96, 300 92 L 396 92" />
      <circle cx="110" cy="244" r="7" fill="var(--ink)" />
      <text x="6" y="222" className="lab">Words or skills lost</text>
      <text x="6" y="280" className="lab">Main road: talk now + the four checks</text>
      <text x="92" y="34" className="big">Loss that tracks illness</text>
      <text x="236" y="124" className="lab k">Ask about</text>
      <text x="236" y="144" className="lab k">neuroimmunology</text>
    </svg>
  )
}

function Tally() {
  const strokes: string[] = []
  for (let g = 0; g < 4; g++) {
    const x0 = 24 + g * 96
    for (let k = 0; k < 4; k++) strokes.push(`M${x0 + k * 16} 26 L${x0 + k * 16 + 2} 94`)
    strokes.push(`M${x0 - 10} 82 L${x0 + 60} 38`)
  }
  strokes.push('M408 26 L410 94')
  return (
    <svg className="tally" viewBox="0 0 440 130" role="img" aria-label="Tally marks: one mark for each new word, sign or device tap, counted every night.">
      {strokes.map((d, i) => <path key={i} d={d} style={{ transitionDelay: `${i * 0.05}s` }} />)}
      <text x="14" y="124">one mark per new word, sound, sign or tap</text>
    </svg>
  )
}

const EVIDENCE: { n: string; s: Strength; g: string; nul?: boolean }[] = [
  { n: 'Speech-generating device from day one, inside JASPER/EMT play therapy', s: 4, g: 'RCT, smaller than planned' },
  { n: 'PECS (picture exchange)', s: 4, g: 'Three small RCTs' },
  { n: 'ESDM (toddlers)', s: 4, g: 'RCT, partial replication, toddlers only' },
  { n: 'AMMT (sung words + drum tapping)', s: 3, g: '14-child trial' },
  { n: 'Steroids for ESES, if a sleep EEG finds it', s: 3, g: 'Trial stopped early; only if ESES is found' },
  { n: 'Leucovorin, if FRAA positive', s: 3, g: 'One RCT, contested' },
  { n: 'Play therapy with aided AAC built in', s: 2, g: 'Pooled single-case studies' },
  { n: 'Adults modeling on the device', s: 2, g: 'Pooled single-case studies' },
  { n: 'AAC in general (effect on speech)', s: 2, g: 'Case series + small trials' },
  { n: 'Immunotherapy for confirmed autoimmune encephalitis', s: 2, g: 'Cohorts' },
  { n: 'IVIG for suspected autoimmune encephalopathy', s: 2, g: 'Open-label series, no speech outcome' },
  { n: 'Apraxia methods (ReST, DTTC, PROMPT)', s: 1, g: 'Not tested in autism' },
  { n: 'PANS treatments (NSAIDs, steroids, IVIG, antibiotics)', s: 1, g: 'Guidance, no speech outcome' },
  { n: 'Parent coaching (PACT, Hanen)', s: 4, g: 'RCTs: better interaction, no language difference', nul: true },
  { n: 'Music therapy', s: 4, g: 'Largest RCT: no change in communication', nul: true },
]

const FAILED: { n: string; harm?: boolean }[] = [
  { n: 'Oxytocin spray' }, { n: 'Bumetanide' }, { n: 'Balovaptan' }, { n: 'Suramin' }, { n: 'Minocycline' },
  { n: 'Cord blood' }, { n: 'Hyperbaric oxygen' }, { n: 'Music therapy for communication' }, { n: 'Oral-motor exercises' },
  { n: 'Seizure drugs for isolated EEG spikes' }, { n: 'DMSA chelation', harm: true }, { n: 'Chlorine dioxide (MMS)', harm: true },
]

const SOURCES: [string, string][] = [
  ['Kasari et al. 2014, speech-generating device trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683'],
  ['Kasari follow-up (PMC4930379)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4930379'],
  ['Millar, Light & Schlosser 2006, AAC and speech', 'https://pubmed.ncbi.nlm.nih.gov/16671842/'],
  ['Schlosser & Wendt 2008, AAC in autism', 'https://pubmed.ncbi.nlm.nih.gov/18663107/'],
  ['Sandbank et al. 2023, BMJ', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209'],
  ['Pope, Light & Laubscher, NDBI + aided AAC', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/'],
  ['O’Neill & Light 2018, aided input meta-analysis', 'https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132'],
  ['Biggs 2018, 48-study review', 'https://pubmed.ncbi.nlm.nih.gov/30198767/'],
  ['American Academy of Pediatrics 2020 clinical report', AAP],
  ['AAP 2020 (PubMed 31843864)', 'https://pubmed.ncbi.nlm.nih.gov/31843864/'],
  ['ASHA AAC Practice Portal', 'https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/'],
  ['Yoder & Stone 2006, PECS', 'https://pubmed.ncbi.nlm.nih.gov/16908870/'],
  ['Schreibman & Stahmer 2014, PECS vs PRT', 'https://link.springer.com/doi/10.1007/s10803-013-1972-y'],
  ['Howlin 2007 secondary analysis', 'https://pubmed.ncbi.nlm.nih.gov/21787048/'],
  ['Ganz et al. 2014, AAC type meta-analysis', 'https://pubmed.ncbi.nlm.nih.gov/25354122/'],
  ['Pickles et al. 2016, PACT, Lancet', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131'],
  ['Hanen More Than Words review (PMC4783130)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130'],
  ['JSLHR 2023, apraxia in minimally verbal autism', 'https://doi.org/10.1044/2023_JSLHR-23-00384'],
  ['Chenausky 2019, motor-speech impairment', 'https://pubmed.ncbi.nlm.nih.gov/35155816/'],
  ['Chenausky 2022, AMMT trial', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969'],
  ['Chenausky 2016, AMMT matched study', 'https://pubmed.ncbi.nlm.nih.gov/27829034/'],
  ['ASHA Perspectives 2020, CAS treatments', 'https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165'],
  ['Rogers 2006, PROMPT pilot', 'https://pubmed.ncbi.nlm.nih.gov/16845576/'],
  ['Rogers 2019, ESDM multisite trial', 'https://pubmed.ncbi.nlm.nih.gov/30768394/'],
  ['RESCUE ESES trial, Lancet Neurology 2024', 'https://pubmed.ncbi.nlm.nih.gov/38081201/'],
  ['Great Ormond Street, Landau-Kleffner syndrome', 'https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/'],
  ['Pediatric anti-NMDA receptor encephalitis cohort (PMC2826225)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225'],
  ['Early vs late diagnosis in autoimmune encephalitis (PMC4516400)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400'],
  ['Connery et al. 2018, IVIG series', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890'],
  ['Critique of the antibody panel (PMC6355775)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6355775'],
  ['IVIG wearing-off case report (PMC8577953)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8577953'],
  ['Frankovich et al. 2017, PANS Research Consortium guidance', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386'],
  ['Scott et al. 2014, NMDA encephalitis as autistic regression', 'https://pubmed.ncbi.nlm.nih.gov/24092894/'],
  ['Frye et al. 2018, leucovorin trial', 'https://www.nature.com/articles/mp2016168'],
  ['ClinicalTrials.gov NCT01602016', 'https://clinicaltrials.gov/study/NCT01602016'],
  ['The Transmitter, leucovorin trial retracted', 'https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/'],
  ['NBC News, FDA leucovorin decision', 'https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597'],
  ['AAP FAQ on leucovorin', 'https://aap.org/en/patient-care/autism/use-of-leucovorin-in-autistic-pediatric-patients/frequently-asked-questions-faqs-for-pediatricians-and-other-prescribing-pediatric-clinicians'],
  ['Tuchman & Rapin 1997, EEG and regression', 'https://pubmed.ncbi.nlm.nih.gov/9093299/'],
  ['Sleep EEG and ESES (PMC10887038)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10887038/'],
  ['ESES duration and outcome (PMC5716110)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5716110/'],
  ['Landau-Kleffner pattern (PMC320814)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC320814'],
  ['Genetic diagnostic yield in autism (PMC8068856)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8068856'],
  ['PATS trial, JAMA 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10698619'],
  ['Adenotonsillectomy case report (PubMed 16638513)', 'https://pubmed.ncbi.nlm.nih.gov/16638513/'],
  ['Heavy-metal testing (PMC6982422)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6982422'],
  ['ARFID and B12, J Eat Disord 2024', 'https://jeatdisord.biomedcentral.com/articles/10.1186/s40337-024-01042-8'],
  ['Iron RCT in autism (PMC8997833)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8997833'],
  ['Wodka 2013, Pediatrics', 'https://pubmed.ncbi.nlm.nih.gov/23460690/'],
  ['Wodka 2013, via Kennedy Krieger', 'https://kennedykrieger.org/stories/interactive-autism-network-ian/speech_onset_study'],
  ['Pickles, Anderson & Lord 2014', 'https://pubmed.ncbi.nlm.nih.gov/24889883/'],
  ['Yoder 2015, predictors in minimally verbal preschoolers', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4495651'],
  ['Chenausky 2018, sound imitation', 'https://pubmed.ncbi.nlm.nih.gov/30230700/'],
  ['34 CFR 300.105, assistive technology', 'https://www.law.cornell.edu/cfr/text/34/300.105'],
  ['ASHA summary of 2024 ED guidance', 'https://asha.org/siteassets/practice-management/assistive-technology-for-students.pdf'],
  ['CMS LCD L33739, speech-generating devices', 'https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDid=33739'],
  ['Iowa Medicaid example', 'https://hhs.iowa.gov/media/309/download'],
  ['CMS EPSDT coverage guide', 'https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf'],
  ['Chatham 2018, Vineland meaningful change', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5997920'],
  ['Tager-Flusberg 2009, NIDCD benchmarks', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2819321/'],
  ['UNC 2024, intervention hours', 'https://news.unchealthcare.org/2024/06/new-study-suggests-higher-amounts-of-intervention-may-not-be-more-helpful-for-children-on-the-autism-spectrum/'],
  ['Rogers 2021, ESDM 15 vs 25 hours', 'https://pubmed.ncbi.nlm.nih.gov/32853704/'],
  ['Sikich 2021, oxytocin, NEJM', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9701092/'],
  ['The Transmitter, bumetanide trials terminated', 'https://www.thetransmitter.org/spectrum/french-pharma-firms-terminate-trials-of-bumetanide-for-autism/'],
  ['Fuentes et al. 2023, the two phase 3 bumetanide trials', 'https://pubmed.ncbi.nlm.nih.gov/37794745/'],
  ['Balovaptan pediatric trial (PMC9260643)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9260643'],
  ['Balovaptan adult phase 3, Neuropsychopharmacology 2023', 'https://www.nature.com/articles/s41386-023-01573-9.pdf'],
  ['Suramin trial (PMC5497533)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5497533'],
  ['European Pharmaceutical Review, suramin', 'https://www.europeanpharmaceuticalreview.com/?p=164740'],
  ['Minocycline in regressive autism (PMC3663771)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3663771'],
  ['Duke Health, cord blood study', 'https://corporate.dukehealth.org/news/cord-blood-study-provides-insights-benefits-limitations-autism-treatment'],
  ['Cord blood trial (PMC5866927)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5866927/'],
  ['Hyperbaric oxygen replication (PubMed 22987458)', 'https://pubmed.ncbi.nlm.nih.gov/22987458/'],
  ['Cochrane, hyperbaric oxygen', 'https://pubmed.ncbi.nlm.nih.gov/27737490/'],
  ['Cochrane 2022, music therapy', 'https://www.cochrane.org/evidence/CD004381_music-therapy-autistic-people'],
  ['TIME-A trial via NIHR', 'https://evidence.nihr.ac.uk/?p=38691'],
  ['Cochrane CD009383, oral-motor exercises', 'https://www.cochrane.org/evidence/CD009383_non-speech-oral-motor-treatment-children-developmental-speech-sound-disorders'],
  ['ASHA 2009, oral-motor exercises', 'https://pubs.asha.org/doi/full/10.1044/1058-0360(2009/09-0006)'],
  ['The Transmitter, chelation study canceled', 'https://thetransmitter.org/spectrum/chelation-study-cancelled'],
  ['CDC MMWR, chelation death', 'https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5508a3.htm'],
  ['NBC News, FDA warning on chlorine dioxide', 'https://www.nbcnews.com/news/us-news/drink-ing-bleach-will-not-cure-cancer-or-autism-fda-warns-n1041636'],
  ['ASHA position statement PS2018-00351', 'https://www.asha.org/policy/PS2018-00351/'],
  ['ASHA position statement PS2018-00352', 'https://www.asha.org/policy/PS2018-00352/'],
  ['ASHA list of organizations sharing the caution', 'https://www.asha.org/SLP/Cautions-Against-Use-of-FC-and-RPM-Widely-Shared/'],
  ['Schlosser et al. 2026, via The Transmitter', 'https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/'],
]

export default function NonSpeakersHub() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('.ns .rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const dots = Array.from({ length: 27 }, (_, i) => i)
  const cells = Array.from({ length: 100 }, (_, i) => i)
  const weeks = Array.from({ length: 24 }, (_, i) => i + 1)

  return (
    <main className="ns">
      <style dangerouslySetInnerHTML={{ __html: hubCss }} />

      <header className="hero">
        <div className="w">
          <p className="crumb"><a href="/for-autism">Plan B for Autism</a> / Research hub</p>
          <h1>Interventions <span>for non-speakers</span></h1>
          <div className="hgrid">
            <div>
              <p className="hub">Plan B is the research hub for families of non-speaking children. Every new study we find is added here.</p>
              <span className="stamp"><i aria-hidden="true" />Last updated {UPDATED}</span>
              <p className="nma"><b>Not medical advice.</b> A map to build with your child’s doctor and speech therapist. Gains in every trial were modest and varied widely. Nothing here is a promise.</p>
            </div>
            <figure className="lanes">
              <p className="figl" style={{ marginBottom: 12 }}>Fig. 1. The short answer</p>
              <p className="start">The day you’re worried</p>
              <div className="pair">
                <div className="lane a">
                  <h3>Communicate now</h3>
                  <ol>
                    <li>A device or board within reach</li>
                    <li>Every adult models on it</li>
                    <li>Play therapy with it built in</li>
                    <li>Services requested in writing</li>
                  </ol>
                </div>
                <div className="lane b">
                  <h3>Check the body</h3>
                  <ol>
                    <li>Hearing</li>
                    <li>Motor speech</li>
                    <li>Sleep EEG, if words were lost</li>
                    <li>Genetics</li>
                  </ol>
                </div>
              </div>
              <figcaption className="cap">Both lanes start the same day. Neither waits for the other.</figcaption>
            </figure>
          </div>
        </div>
      </header>

      <section id="research" style={{ paddingTop: 'clamp(48px,7vw,80px)' }}>
        <div className="w">
          <div className="feedhead">
            <div>
              <p className="figl">The research feed</p>
              <h2>New research</h2>
              <p className="lead">What each study found, in plain words, and how strong it is.</p>
            </div>
            <div className="feedlinks">
              <a href="/for-autism/non-speakers/research">All studies</a>
              <a href="/for-autism/non-speakers/research/feed.xml">RSS feed</a>
            </div>
          </div>
          <ResearchFeed limit={4} />
          <Signup />
          <p className="evkey">
            <span><Meter s={4} /> Randomized trial or systematic review</span>
            <span><Meter s={3} /> Small trial</span>
            <span><Meter s={2} /> Cohort or case series</span>
            <span><Meter s={1} /> Expert opinion</span>
          </p>
        </div>
      </section>

      <section id="start">
        <div className="w">
          <p className="figl">Fig. 2. Start today</p>
          <h2>Give your child a way to talk now.</h2>
          <p className="lead">Put a talking device or word board in reach, and have every adult tap the words as they say them. <b>No readiness test comes first.</b></p>
          <div className="two figure">
            <Device />
            <div className="rv">
              <p className="figl" style={{ color: 'var(--ink-soft)', marginBottom: 14 }}>Spontaneous communication at 24 weeks, in a 20-minute play sample</p>
              <div className="kbars">
                <div className="bar">
                  <span className="t">Play therapy + device from day one</span>
                  <span className="track"><span className="fill" style={{ width: '78%' }} /><span className="n">61.9</span></span>
                </div>
                <div className="bar b">
                  <span className="t">Same therapy, no device</span>
                  <span className="track"><span className="fill" style={{ width: '51%' }} /><span className="n">40.3</span></span>
                </div>
              </div>
              <p className="note-s">61 minimally verbal children aged 5 to 8. <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L></p>
            </div>
          </div>

          <div className="two figure rv" style={{ marginTop: 56 }}>
            <p className="zero">0 of 27<small>children lost speech after AAC began</small></p>
            <div>
              <div className="dots" aria-hidden="true">{dots.map((i) => <i key={i} className={i < 24 ? 'g' : ''} />)}</div>
              <p className="key"><span><i className="g" /> 24 gained some speech</span><span><i /> 3 no change</span><span><i className="x" /> 0 lost speech</span></p>
              <p className="note-s">A device does not hold speech back. Gains were modest. <L href="https://pubmed.ncbi.nlm.nih.gov/16671842/">Millar 2006</L></p>
            </div>
          </div>

          <Drawer n={15}>
            <p>In the key randomized trial, 61 minimally verbal children aged 5 to 8 all got play-based therapy (JASPER plus Enhanced Milieu Teaching). Half also got an iPad speech-generating device from day one. At 24 weeks the device group produced <b>61.9 spontaneous communicative utterances versus 40.3</b> in a 20-minute play sample, more different words and nearly twice as many comments. Starting with the device worked better than adding it later (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L>). The trial was smaller than planned and lost a quarter of children by week 36, but a follow-up still found school-aged minimally verbal children “make significant gains” with a device-first approach (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4930379">PMC4930379</L>).</p>
            <ol>
              <li><b>Put a communication system within arm’s reach all waking hours.</b> A paper core-word board or a robust AAC app on a tablet. ASHA says “there are no prerequisites for AAC intervention” (<L href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">ASHA</L>).</li>
              <li><b>Every adult models on it, several times an hour, without demanding a response.</b> Partner modeling is the active ingredient with the most consistent support (<L href="https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132">O’Neill &amp; Light 2018</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/30198767/">Biggs 2018</L>). Understanding comes before use, so expect weeks of modeling first.</li>
              <li><b>Choose play-based therapy that builds the device in.</b> Ask for JASPER, EMT or another naturalistic developmental behavioral intervention (NDBI) delivered with the child’s AAC. NDBIs had larger language effects when aided AAC was built in (<L href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/">Pope, Light &amp; Laubscher</L>).</li>
              <li><b>Join a parent coaching program</b> so modeling happens at home. Coaching improves interaction more than word counts: PACT showed no language difference at follow-up (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131">Pickles 2016</L>), and Hanen More Than Words did not separate from usual care (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130">review</L>).</li>
              <li><b>Request services in writing.</b> Under 3: Early Intervention (IDEA Part C). 3 and older: the school district. Ask for an AAC/assistive technology evaluation. The IEP team must consider assistive technology at every IEP meeting (<L href="https://www.law.cornell.edu/cfr/text/34/300.105">34 CFR 300.105</L>; <L href="https://asha.org/siteassets/practice-management/assistive-technology-for-students.pdf">ASHA summary</L>).</li>
              <li><b>Find a speech-language pathologist (SLP) who does both AAC and motor-speech assessment.</b> For a dedicated device, insurers and Medicaid usually require an SLP evaluation, a physician prescription and often a one-month trial (<L href="https://www.cms.gov/medicare-coverage-database/view/lcd.aspx?LCDid=33739">CMS LCD L33739</L>; <L href="https://hhs.iowa.gov/media/309/download">Iowa Medicaid example</L>). Medicaid EPSDT must cover a medically necessary device for children under 21 (<L href="https://www.medicaid.gov/medicaid/benefits/downloads/epsdt-coverage-guide.pdf">CMS EPSDT guide</L>).</li>
              <li><b>Don’t wait for “they’ll talk eventually,” or for a diagnosis.</b> The AAP says to start intervention when a delay is identified (<L href="https://pubmed.ncbi.nlm.nih.gov/31843864/">AAP 2020</L>).</li>
            </ol>
            <p><b>AAC and speech.</b> In a meta-analysis of 27 cases, none lost speech after AAC began and 89% gained some, though gains were modest (<L href="https://pubmed.ncbi.nlm.nih.gov/16671842/">Millar, Light &amp; Schlosser 2006</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/18663107/">Schlosser &amp; Wendt 2008</L>). The AAP says AAC “does not delay onset of speech” and “may enhance emergence of spoken words,” but a device alone won’t produce functional communication “without a therapeutic plan” (<L href={AAP}>AAP 2020</L>).</p>
            <p><b>Why devices get abandoned.</b> About a third of AAC systems are abandoned (<L href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">ASHA</L>). Usual reasons: adults anticipate every need, the device lives in a backpack or on the charger, only the therapist models, use is expected before weeks of modeling, or AAC is removed when speech starts. Emerging speech is not a reason to take the device away.</p>
            <p><b>Device type matters less than consistent use.</b> PECS has three small trials (<L href="https://pubmed.ncbi.nlm.nih.gov/16908870/">Yoder &amp; Stone 2006</L>; <L href="https://link.springer.com/doi/10.1007/s10803-013-1972-y">Schreibman &amp; Stahmer 2014</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/21787048/">Howlin 2007</L>), and a meta-analysis found no outcome difference between PECS and speech-generating devices for school-aged children (<L href="https://pubmed.ncbi.nlm.nih.gov/25354122/">Ganz et al.</L>).</p>
          </Drawer>
        </div>
      </section>

      <section id="medical">
        <div className="w">
          <p className="figl">Fig. 3. Medical checks, in order</p>
          <h2>Four stops that can find a blocker therapy can’t fix.</h2>
          <p className="lead">Most non-speaking children have no single medical cause. These few are common enough, and treatable enough, that missing them costs time.</p>
          <div className="metro">
            <ol className="line rv">
              <li><span className="stn">1</span><p className="when">First, every time</p><h3>Hearing test</h3><p>A child who won’t sit for a booth test can be tested another way.</p></li>
              <li><span className="stn">2</span><p className="when">Next</p><h3>Motor-speech evaluation</h3><p>Signs of apraxia show up in 25% to 50% of minimally verbal autistic children in research samples. It changes which therapy fits.</p></li>
              <li><span className="stn">3</span><p className="when">When words or skills were lost</p><h3>Sleep EEG</h3><p>An overnight EEG that captures deep sleep. A short daytime EEG can miss a sleep-only seizure pattern.</p></li>
              <li style={{ paddingBottom: 0 }}><span className="stn">4</span><p className="when">Then</p><h3>Genetic testing</h3><p>12.8% got a genetic diagnosis in one 343-child cohort.</p></li>
            </ol>
            <div className="branch">
              <h3>Side stops, when there’s a reason</h3>
              <ul>
                <li><b>Chewing or mouthing objects</b>Blood lead and ferritin</li>
                <li><b>A very restricted diet</b>Ferritin, B12 and other nutrients</li>
                <li><b>Snoring or restless sleep</b>A sleep apnea evaluation</li>
                <li><b>Pain, constipation or reflux</b>A GI evaluation</li>
                <li><b>Unusual regression, low tone or head growth</b>Metabolic labs and MRI</li>
              </ul>
            </div>
          </div>
          <Drawer n={18}>
            <p><b>1. Hearing.</b> The AAP says children with language delay “should have an evaluation of their hearing as part of their initial evaluation” (<L href={AAP}>AAP 2020</L>).</p>
            <p><b>2. Motor speech.</b> Research samples put signs of childhood apraxia of speech, where the brain knows the word but can’t plan the mouth movements, at 25% to 50% of minimally verbal autistic children (<L href="https://doi.org/10.1044/2023_JSLHR-23-00384">JSLHR 2023</L>), and motor-speech impairment predicts expressive language (<L href="https://pubmed.ncbi.nlm.nih.gov/35155816/">Chenausky 2019</L>). The only autism-specific motor-speech RCT is Auditory-Motor Mapping Training (sung words plus drum tapping) in 14 children (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969">Chenausky 2022</L>). ReST, DTTC and PROMPT have support in apraxia but haven’t been tested in autism (<L href="https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165">ASHA 2020</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/16845576/">Rogers 2006</L>).</p>
            <p><b>3. Sleep EEG.</b> The AAP reserves an overnight EEG for “late or atypical loss of language”: regression after age 2, motor regression, or more than one regression (<L href={AAP}>AAP 2020</L>). The target is a sleep-only seizure pattern called ESES (also CSWS), and its language-focused form, Landau-Kleffner syndrome. In a 585-child cohort, 14% of non-epileptic children who regressed had epileptiform sleep EEGs versus 6% who didn’t (<L href="https://pubmed.ncbi.nlm.nih.gov/9093299/">Tuchman &amp; Rapin 1997</L>). A short daytime EEG can miss ESES entirely (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10887038/">PMC10887038</L>), and deficits tend to persist when ESES has run more than three years (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5716110/">PMC5716110</L>). If ESES is found, steroids have the best trial result, and some common seizure drugs can make it worse (<L href="https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/">GOSH</L>). Isolated spikes without ESES are different: there’s no evidence that treating them restores language.</p>
            <p><b>4. Genetics.</b> The AAP says genetic evaluation “should be recommended and offered to all families”: chromosomal microarray and fragile X, MECP2 for girls, then exome sequencing if those are negative (<L href={AAP}>AAP 2020</L>). In one cohort of 343 autistic children, 12.8% received a genetic diagnosis, three-quarters of them from exome sequencing (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8068856">PMC8068856</L>). A diagnosis rarely restores speech, but it can point to treatable conditions.</p>
            <p><b>Side stops.</b></p>
            <ul>
              <li><b>Pica, chewing or mouthing:</b> a blood lead test and ferritin. The AAP backs lead screening and finds no evidence for hair or urine heavy-metal tests (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6982422">PMC6982422</L>).</li>
              <li><b>A very restricted diet (ARFID):</b> ferritin, B12 and other nutrients, since ARFID is linked to low B12 intake (<L href="https://jeatdisord.biomedcentral.com/articles/10.1186/s40337-024-01042-8">J Eat Disord 2024</L>). Iron deficiency is common in some autism samples, though the one RCT of iron found no effect on autism symptoms (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8997833">PMC8997833</L>).</li>
              <li><b>Snoring or restless sleep:</b> a sleep apnea evaluation. Removing tonsils and adenoids improved behavior in general pediatric trials (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10698619">PATS, JAMA 2023</L>); in autism, the speech evidence is a single case report (<L href="https://pubmed.ncbi.nlm.nih.gov/16638513/">PubMed 16638513</L>).</li>
              <li><b>Pain, constipation or reflux:</b> a GI evaluation. The AAP lists these among common co-occurring conditions (<L href="https://pubmed.ncbi.nlm.nih.gov/31843864/">AAP 2020</L>).</li>
              <li><b>Atypical regression, low muscle tone, unusual head growth or an abnormal neurological exam:</b> metabolic labs (plasma amino acids, urine organic acids, acylcarnitines) and MRI (<L href={AAP}>AAP 2020</L>).</li>
            </ul>
          </Drawer>
        </div>
      </section>

      <section id="immune">
        <div className="w">
          <p className="figl">Fig. 4. The immune branch</p>
          <h2>When language loss tracks illness, the road forks.</h2>
          <p className="lead">Words lost alongside infections, new OCD, food refusal, sleep or urinary changes are a reason to ask about neuroimmunology. PANS can start suddenly, or creep in and flare with illness.</p>
          <div className="figure rv"><Fork /></div>
          <div className="duo rv">
            <div><b className="t">78%</b><span>recovered completely when autoimmune encephalitis was diagnosed early</span></div>
            <div><b>13%</b><span>when it was diagnosed late</span></div>
          </div>
          <p className="note-s" style={{ marginTop: 16 }}>Children with anti-NMDA receptor encephalitis (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400">PMC4516400</L>). No PANS or IVIG study has measured speech yet.</p>
          <Drawer n={9}>
            <p>Mainstream autism guidelines don’t address PANS, so this branch leans on the autoimmune encephalitis literature, the clearest place where language loss is treatable. Anti-NMDA receptor encephalitis has presented in a toddler as an autistic-looking regression with loss of language and eye contact (<L href="https://pubmed.ncbi.nlm.nih.gov/24092894/">Scott et al.</L>). In pediatric cohorts, 53% of children had severe speech deficits at admission, and 74% recovered fully or substantially with immunotherapy (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225">PMC2826225</L>). Complete recovery was 78% with early versus 13% with late diagnosis (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400">PMC4516400</L>).</p>
            <p><b>PANS and PANDAS.</b> PANS can come on suddenly or gradually: symptoms can creep in and then flare with illness, so a referral shouldn’t depend on an abrupt start. Signs that warrant neuroimmunology input are language loss or a plateau that tracks infections, together with new OCD, restricted eating, urinary symptoms, sleep disruption, movement changes, catatonia or psychiatric change. Standard workup in that setting includes autoantibody panels, MRI and EEG (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">PMC6086890</L>).</p>
            <p>The PANS Research Consortium guidance describes NSAIDs, steroids, IVIG and plasma exchange by severity, and calls its own evidence base thin (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386">Frankovich 2017</L>). <b>No PANS or IVIG study has measured speech yet.</b> In an open-label IVIG series for autism with suspected autoimmune encephalopathy, 90% of parents reported some improvement on behavior scales and 62% of children had side effects; the antibody panel used to select children is also positive in many healthy people (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">Connery 2018</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6355775">critique</L>). In one reported child, language gains faded about three weeks after each dose (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8577953">PMC8577953</L>). A log of words, sounds and behavior by week of a treatment cycle can show a wearing-off pattern no lab will catch.</p>
          </Drawer>
        </div>
      </section>

      <section id="leucovorin">
        <div className="w">
          <p className="figl">Fig. 5. Leucovorin</p>
          <h2>One trial, contested.</h2>
          <p className="lead">The one drug with a placebo-controlled language result in autism. The interest centers on folate receptor antibodies (FRAA), which can block folate from reaching the brain.</p>
          <ol className="tline">
            <li><span className="y">2018</span><span className="tx">48-child trial: verbal gains, larger in FRAA-positive children. The trial was later put on FDA clinical hold.</span></li>
            <li className="x"><span className="y">Jan 2026</span><span className="tx"><s>Largest replication, 77 children</s> retracted</span></li>
            <li className="ok"><span className="y">Mar 2026</span><span className="tx">FDA approves it for cerebral folate deficiency, not for autism</span></li>
            <li><span className="y">Now</span><span className="tx">The AAP advises shared decision-making, and checking B12</span></li>
          </ol>
          <Drawer n={5}>
            <p><b>2018.</b> In a 48-child trial, verbal communication improved with an effect size of 0.70 overall and 0.91 in FRAA-positive children (<L href="https://www.nature.com/articles/mp2016168">Frye 2018</L>). The trial was placed on FDA clinical hold for investigator non-compliance (<L href="https://clinicaltrials.gov/study/NCT01602016">NCT01602016</L>).</p>
            <p><b>January 2026.</b> The largest replication, a 77-child trial, was retracted after the journal could not reproduce its results (<L href="https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/">The Transmitter</L>).</p>
            <p><b>March 2026.</b> The FDA approved leucovorin for cerebral folate deficiency and declined an autism indication. A senior official said the data were insufficient “to establish efficacy for autism more broadly” (<L href="https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597">NBC News</L>).</p>
            <p><b>The AAP</b> advises shared decision-making, and notes that FRAA tests are not FDA-cleared or standardized and that leucovorin can mask B12 deficiency (<L href="https://aap.org/en/patient-care/autism/use-of-leucovorin-in-autistic-pediatric-patients/frequently-asked-questions-faqs-for-pediatricians-and-other-prescribing-pediatric-clinicians">AAP FAQ</L>).</p>
            <p><b>Questions to bring to the prescriber.</b> Has FRAA been tested, and B12? If a trial is considered, will it run alongside speech therapy, and which standardized language measure will show whether it’s working at about 12 weeks?</p>
          </Drawer>
        </div>
      </section>

      <section id="later">
        <div className="w">
          <p className="figl">Fig. 6. Is it too late?</p>
          <h2>Many children gain words after age four.</h2>
          <div className="two figure rv">
            <div>
              <div className="waffle" aria-hidden="true">{cells.map((i) => <i key={i} className={i < 47 ? 'f' : i < 70 ? 'p' : ''} />)}</div>
              <p className="key"><span><i className="g sq" /> 47 fluent speech</span><span><i className="lt sq" /> 23 phrases</span><span><i className="sq" /> 30 not yet</span></p>
            </div>
            <div>
              <p className="lead">For every 100 children with no phrases at age 4, about <b>70 later spoke in phrases</b> and 47 fluently, some after age 8. The window narrows, and 25% to 30% of autistic children stay minimally verbal into school age, which is why AAC comes first.</p>
              <p className="note-s">535 children (<L href="https://pubmed.ncbi.nlm.nih.gov/23460690/">Wodka 2013</L>)</p>
            </div>
          </div>
          <Drawer n={7}>
            <p>In 535 autistic children with no phrase speech at age 4, <b>70% later gained phrase speech and 47% fluent speech</b>, some after age 8 (<L href="https://pubmed.ncbi.nlm.nih.gov/23460690/">Wodka 2013</L>; <L href="https://kennedykrieger.org/stories/interactive-autism-network-ian/speech_onset_study">Kennedy Krieger summary</L>). The AAP notes phrase speech “may occur to at least age 10 years” (<L href={AAP}>AAP 2020</L>). About <b>25% to 30% of autistic children remain minimally verbal into school age</b> even after years of intervention (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">PMC4030683</L>), and language trajectories separate most before about age 6 (<L href="https://pubmed.ncbi.nlm.nih.gov/24889883/">Pickles, Anderson &amp; Lord 2014</L>).</p>
            <p>The strongest predictors of later speech were nonverbal IQ and social engagement (<L href="https://pubmed.ncbi.nlm.nih.gov/23460690/">Wodka 2013</L>). Among minimally verbal preschoolers, growth was predicted by response to joint attention, intentional communication, the number of consonant sounds a child makes, and how responsively parents talk back (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4495651">Yoder 2015</L>), and by the ability to imitate sounds (<L href="https://pubmed.ncbi.nlm.nih.gov/30230700/">Chenausky 2018</L>). Several of these are exactly what play-based therapy, parent coaching and motor-speech therapy work on.</p>
          </Drawer>
        </div>
      </section>

      <section id="evidence">
        <div className="w">
          <p className="figl">Fig. 7. The evidence, graded</p>
          <h2>What helps communication, and how sure we are.</h2>
          <p className="lead">Taller bars mean stronger studies. Many autism trials used unblinded parent ratings, which inflate effects.</p>
          <ul className="ev rv">
            {EVIDENCE.filter((e) => !e.nul).map((e) => <li key={e.n}><span className="nm">{e.n}</span><Meter s={e.s} label={e.g} /><span className="gr">{e.g}</span></li>)}
            <li className="grp">Tested well, no language gain</li>
            {EVIDENCE.filter((e) => e.nul).map((e) => <li key={e.n} className="null"><span className="nm">{e.n}</span><Meter s={e.s} label={e.g} /><span className="gr">{e.g}</span></li>)}
          </ul>
          <Drawer label="Read the full evidence table" n={24}>
            <table>
              <thead><tr><th>Intervention</th><th>Best evidence</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td>Speech-generating device from day one + JASPER/EMT</td><td>61 minimally verbal children aged 5–8 (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">Kasari 2014</L>)</td><td>More spontaneous communicative utterances (61.9 vs 40.3), words and comments at 24 weeks. RCT, underpowered.</td></tr>
                <tr><td>NDBI with aided AAC built in</td><td>Meta-analysis, mostly single-case studies (<L href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12208088/">Pope 2024–25</L>)</td><td>Larger language effects than NDBI alone</td></tr>
                <tr><td>Aided language modeling by partners</td><td>Meta-analysis (<L href="https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132">O’Neill &amp; Light 2018</L>); 48-study review (<L href="https://pubmed.ncbi.nlm.nih.gov/30198767/">Biggs 2018</L>)</td><td>Better symbol understanding and use</td></tr>
                <tr><td>AAC in general (effect on speech)</td><td>Reviews of 27 and 125 participants (<L href="https://pubmed.ncbi.nlm.nih.gov/16671842/">Millar 2006</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/18663107/">Schlosser &amp; Wendt 2008</L>)</td><td>No one lost speech; most gained a little</td></tr>
                <tr><td>PECS</td><td>Three small RCTs (<L href="https://pubmed.ncbi.nlm.nih.gov/16908870/">Yoder &amp; Stone 2006</L>; <L href="https://link.springer.com/doi/10.1007/s10803-013-1972-y">Schreibman 2014</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/21787048/">Howlin 2007</L>)</td><td>More non-imitated words in one; equal to PRT in another</td></tr>
                <tr><td>AMMT (sung words + drum tapping)</td><td>14-child RCT, ages 5–10 (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10264969">Chenausky 2022</L>)</td><td>Better syllable accuracy on trained words</td></tr>
                <tr><td>Apraxia methods (ReST, DTTC, PROMPT)</td><td>Trials in apraxia, not autism (<L href="https://pubs.asha.org/doi/full/10.1044/2020_PERSP-19-00165">ASHA 2020</L>)</td><td>Not measured in autism</td></tr>
                <tr><td>ESDM (toddlers)</td><td>118-toddler RCT (<L href="https://pubmed.ncbi.nlm.nih.gov/30768394/">Rogers 2019</L>)</td><td>“Partial replication” of language gains</td></tr>
                <tr><td>Parent coaching (PACT, Hanen)</td><td>RCTs (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5121131">Pickles 2016</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4783130">PMC4783130</L>)</td><td>Better interaction; no language difference</td></tr>
                <tr><td>Steroids for ESES, if a sleep EEG finds it</td><td>45-child RCT stopped early (<L href="https://pubmed.ncbi.nlm.nih.gov/38081201/">RESCUE ESES</L>)</td><td>Better IQ outcome than clobazam; language often relapses when steroids stop (<L href="https://www.gosh.nhs.uk/conditions-and-treatments/conditions-we-treat/landau-kleffner-syndrome/">GOSH</L>)</td></tr>
                <tr><td>Immunotherapy for confirmed autoimmune encephalitis</td><td>Pediatric cohorts (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2826225">PMC2826225</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4516400">PMC4516400</L>)</td><td>Severe speech deficits in 53%; 74% recovered fully or substantially</td></tr>
                <tr><td>IVIG for autism with suspected autoimmune encephalopathy</td><td>Open-label series (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6086890">Connery 2018</L>)</td><td>Behavior scales improved; no speech outcome; 62% had side effects</td></tr>
                <tr><td>PANS treatments (NSAIDs, steroids, IVIG, antibiotics)</td><td>Consortium guidance (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5610386">Frankovich 2017</L>)</td><td>No speech outcome reported</td></tr>
                <tr><td>Leucovorin, if FRAA positive</td><td>48-child RCT (<L href="https://www.nature.com/articles/mp2016168">Frye 2018</L>)</td><td>Verbal communication d = 0.91 in antibody-positive children; integrity concerns, main replication retracted</td></tr>
                <tr><td>Music therapy</td><td>Cochrane, 26 studies; 364-child RCT (<L href="https://www.cochrane.org/evidence/CD004381_music-therapy-autistic-people">Cochrane 2022</L>; <L href="https://evidence.nihr.ac.uk/?p=38691">TIME-A</L>)</td><td>Possible global benefit; largest trial null on communication</td></tr>
              </tbody>
            </table>
            <p style={{ marginTop: 14 }}>A 2023 review warned that many autism RCTs rely on unblinded parent or therapist ratings, which inflate effects (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209">Sandbank 2023, BMJ</L>).</p>
          </Drawer>
        </div>
      </section>

      <section id="failed">
        <div className="w">
          <p className="figl">Fig. 8. What didn’t hold up in trials</p>
          <h2>Tested properly. Didn’t work.</h2>
          <p className="lead">Families still hear about these. The red ones also carry serious risk.</p>
          <ul className="struck" aria-label="Treatments that failed in controlled trials">
            {FAILED.map((f) => <li key={f.n} className={f.harm ? 'harm' : ''}><s>{f.n}</s>{f.harm && <small>harmful</small>}</li>)}
          </ul>
          <Drawer label="What happened in each trial" n={20}>
            <table>
              <thead><tr><th>Intervention</th><th>What happened</th><th>Source</th></tr></thead>
              <tbody>
                <tr><td>Oxytocin nasal spray</td><td>290 children, 24 weeks: no difference from placebo</td><td><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9701092/">Sikich 2021, NEJM</L></td></tr>
                <tr><td>Bumetanide</td><td>Two phase 3 trials stopped for futility in 2021</td><td><L href="https://www.thetransmitter.org/spectrum/french-pharma-firms-terminate-trials-of-bumetanide-for-autism/">The Transmitter</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/37794745/">Fuentes 2023</L></td></tr>
                <tr><td>Balovaptan</td><td>Pediatric trial: no difference on Vineland communication/social composite; adult phase 3 also negative</td><td><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9260643">PMC9260643</L>; <L href="https://www.nature.com/articles/s41386-023-01573-9.pdf">Neuropsychopharmacology 2023</L></td></tr>
                <tr><td>Suramin</td><td>10-boy trial: expressive vocabulary didn’t change and other gains faded in weeks; 52-boy trial mixed; not available outside trials</td><td><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5497533">PMC5497533</L>; <L href="https://www.europeanpharmaceuticalreview.com/?p=164740">EPR</L></td></tr>
                <tr><td>Leucovorin, largest RCT</td><td>Retracted January 2026; FDA declined an autism indication March 2026</td><td><L href="https://www.thetransmitter.org/spectrum/largest-leucovorin-autism-trial-retracted/">The Transmitter</L>; <L href="https://www.nbcnews.com/health/health-news/fda-approves-new-use-drug-leucovorin-not-autism-rcna262597">NBC News</L></td></tr>
                <tr><td>Minocycline (regressive autism)</td><td>NIMH open trial: “no clinical improvements were observed”</td><td><L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3663771">PMC3663771</L></td></tr>
                <tr><td>Umbilical cord blood</td><td>Duke and Sutter trials missed vocabulary endpoints</td><td><L href="https://corporate.dukehealth.org/news/cord-blood-study-provides-insights-benefits-limitations-autism-treatment">Duke</L>; <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5866927/">PMC5866927</L></td></tr>
                <tr><td>Hyperbaric oxygen</td><td>Replication at true dose: no difference from sham; Cochrane finds no benefit</td><td><L href="https://pubmed.ncbi.nlm.nih.gov/22987458/">PubMed 22987458</L>; <L href="https://pubmed.ncbi.nlm.nih.gov/27737490/">Cochrane</L></td></tr>
                <tr><td>Music therapy for communication</td><td>TIME-A, 364 children aged 4–7: no meaningful change in social or communication skills</td><td><L href="https://evidence.nihr.ac.uk/?p=38691">NIHR</L></td></tr>
                <tr><td>Non-speech oral-motor exercises</td><td>Blowing, tongue exercises: Cochrane finds “no strong evidence”; ASHA advises treating them as experimental</td><td><L href="https://www.cochrane.org/evidence/CD009383_non-speech-oral-motor-treatment-children-developmental-speech-sound-disorders">Cochrane</L>; <L href="https://pubs.asha.org/doi/full/10.1044/1058-0360(2009/09-0006)">ASHA 2009</L></td></tr>
                <tr><td>Antiseizure drugs for isolated EEG spikes</td><td>Without ESES, no evidence they improve language</td><td><L href="https://pubmed.ncbi.nlm.nih.gov/9093299/">Tuchman &amp; Rapin 1997</L></td></tr>
                <tr><td>DMSA chelation</td><td>NIMH canceled its trial: no clear benefit, more than minimal risk; a child died during IV chelation</td><td><L href="https://thetransmitter.org/spectrum/chelation-study-cancelled">The Transmitter</L>; <L href="https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5508a3.htm">CDC MMWR</L></td></tr>
                <tr><td>Chlorine dioxide (“MMS”)</td><td>Industrial bleach; FDA warnings, poison-center cases and deaths</td><td><L href="https://www.nbcnews.com/news/us-news/drink-ing-bleach-will-not-cure-cancer-or-autism-fda-warns-n1041636">NBC News</L></td></tr>
              </tbody>
            </table>
          </Drawer>
        </div>
      </section>

      <section id="spelling">
        <div className="w">
          <p className="figl">Fig. 9. Spelling to communicate</p>
          <h2>Facilitated communication, RPM and S2C.</h2>
          <div className="duo">
            <div><b>5,856</b><span>records screened in a 2026 systematic review</span></div>
            <div><b className="t">0</b><span>studies that adequately tested who wrote the words</span></div>
          </div>
          <p className="lead" style={{ marginTop: 22 }}>The open question is narrow: whose words come out when a partner holds the board. A device the child touches on their own sits outside it.</p>
          <Drawer n={4}>
            <p>Families often meet these as communication methods, and many families value them. ASHA recommends against facilitated communication (FC) and the Rapid Prompting Method (RPM), says RPM messages “should not be treated as the person’s communication,” and names Spelling to Communicate (S2C) as a variant (<L href="https://www.asha.org/policy/PS2018-00351/">ASHA PS2018-00351</L>; <L href="https://www.asha.org/policy/PS2018-00352/">PS2018-00352</L>). More than two dozen organizations share that caution, including the AAP, AAIDD, the National Council on Severe Autism and, in 2024, the Centre for AAC (<L href="https://www.asha.org/SLP/Cautions-Against-Use-of-FC-and-RPM-Widely-Shared/">ASHA list</L>).</p>
            <p>A 2026 systematic review screened 5,856 records and found no study that adequately tested whether the child authored the messages (<L href="https://www.thetransmitter.org/spectrum/still-no-proof-for-facilitated-spelling-methods-autism/">Schlosser et al.</L>). Supporters dispute the review’s criteria and point to eye-tracking work.</p>
            <p>When a partner holds or moves the board, no one has yet shown under controlled conditions whose words come out. A device or board the child touches on their own, without a partner holding it, sits outside these cautions, and that kind of independent AAC is what increased spontaneous communication in the Kasari trial.</p>
          </Drawer>
        </div>
      </section>

      <section id="measure">
        <div className="w">
          <p className="figl">Fig. 10. How to measure progress</p>
          <h2>Count the way the trials counted.</h2>
          <p className="lead">Film 20 minutes of play before anything new, then again about every month. Count the words, signs, taps and gestures your child starts on their own.</p>
          <div className="cal rv" role="img" aria-label="A 24-week strip: a baseline video at week 0, a play video about every month, a checkpoint at week 12, and standardized testing every 6 to 12 months.">
            <div className="wk">
              {weeks.map((w) => <i key={w} className={w === 1 ? 'b0' : w === 12 ? 'chk' : w % 4 === 0 ? 'v' : ''} style={{ transitionDelay: `${w * 0.03}s` }} />)}
              <i className="end" style={{ transitionDelay: '.8s' }} />
            </div>
            <div className="ax">
              {weeks.map((w) => <span key={w}>{w === 1 ? 'wk 0' : w === 12 ? 'wk 12' : ''}</span>)}
              <span>6–12 mo</span>
            </div>
          </div>
          <div className="cal" style={{ marginTop: 0 }}>
            <div className="legend">
              <div className="l0"><b>Baseline video</b>Before any change</div>
              <div className="l1"><b>Monthly video</b>Same room, same toys</div>
              <div className="l2"><b>12-week check</b>Nothing has grown? Change one thing with your team.</div>
              <div className="l3"><b>Standardized testing</b>Every 6 to 12 months</div>
            </div>
          </div>
          <Drawer n={7}>
            <ol>
              <li><b>Record a baseline before anything new.</b> A 20-minute play video. Count spontaneous communicative acts (spoken words, word approximations, signs, device taps and gestures), different words or symbols, and comments versus requests. This mirrors the Kasari trial’s outcome (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4030683">PMC4030683</L>).</li>
              <li><b>Repeat the play video monthly</b>, under the same conditions, and keep a running list of every spontaneous word, sign and symbol.</li>
              <li><b>Ask for standardized testing every 6 to 12 months.</b> The Vineland (adaptive behavior) has a published minimal meaningful change of about 2 to 3.75 points on its composite (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5997920">Chatham 2018</L>). The NIDCD benchmarks describe language phases from preverbal to sentences (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2819321/">Tager-Flusberg 2009</L>).</li>
              <li><b>The 12-week checkpoint.</b> If an approach has been delivered consistently, with modeling actually happening at home, and spontaneous acts or new words and symbols haven’t grown after about 12 weeks, change something with your team: intensity, method, device, vocabulary or provider. This follows the Kasari trial’s 12-week slow-responder checkpoint. It is an inference, not a guideline number.</li>
              <li><b>Change one thing at a time</b> when a medical treatment is added, and keep counting, so you can tell what helped.</li>
              <li><b>More hours aren’t automatically better.</b> A 144-study analysis found no support for bigger effects from more intervention hours (<L href="https://news.unchealthcare.org/2024/06/new-study-suggests-higher-amounts-of-intervention-may-not-be-more-helpful-for-children-on-the-autism-spectrum/">UNC 2024</L>), and an ESDM trial found no difference between 15 and 25 hours a week (<L href="https://pubmed.ncbi.nlm.nih.gov/32853704/">Rogers 2021</L>). Ask any provider how they measure progress and what they change if it stalls.</li>
            </ol>
          </Drawer>
        </div>
      </section>

      <section id="red-flags">
        <div className="w">
          <p className="figl" style={{ color: 'var(--signal)' }}>Red flags</p>
          <h2>Call the doctor this week.</h2>
          <p className="lead">Ask the pediatrician promptly about a neurology referral if you see:</p>
          <ul className="flags">
            <li>Words or skills lost after age 2 to 3, or a second regression</li>
            <li>Lost motor skills: walking, hand use, new clumsiness</li>
            <li>Language lost while social interest stays, or a child who stops responding to sound after a normal hearing test (the <L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC320814">Landau-Kleffner pattern</L>)</li>
            <li>Staring spells, seizures, twitching or unusual events in sleep</li>
            <li>Regression or plateaus that follow infections, with new OCD, restricted eating, urinary symptoms or sleep disruption</li>
            <li className="urgent"><b>Same-day care:</b> lethargy, confusion, vomiting with decline, unsteady walking, catatonia, or new psychiatric symptoms. These can be signs of encephalitis. In an emergency, call 911.</li>
          </ul>
        </div>
      </section>

      <section id="gaps">
        <div className="w">
          <p className="figl">The honest gaps</p>
          <h2>Ten things nobody has measured yet.</h2>
          <div className="qs" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i}>?</i>)}</div>
          <Drawer label="See the ten open questions">
            <ul>
              <li><b>No trial tests regressed children separately.</b> The prognosis figures, AAC trials and motor-speech trials all mix children who never spoke with children who lost words.</li>
              <li><b>No PANS or immune-treatment study measures speech.</b> Outside confirmed autoimmune encephalitis, every immune result is about behavior scales or global disability.</li>
              <li><b>No study compares IVIG doses or intervals</b> on language.</li>
              <li><b>No head-to-head trial</b> compares starting AAC at age 2 with starting at age 4. The case for starting early rests on consensus plus the evidence that AAC doesn’t harm speech.</li>
              <li><b>Motor-speech evidence in autism is one 14-child RCT</b> on trained words, and AMMT is hard to find clinically.</li>
              <li><b>No guideline sets how many speech-therapy sessions per week</b> a minimally verbal child needs.</li>
              <li><b>Leucovorin’s language result rests on one contested trial</b>, and the FRAA test isn’t standardized.</li>
              <li><b>Many positive autism trials used unblinded ratings</b>, and when only the most rigorous evidence counts, few popular interventions hold up (<L href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10644209">Sandbank 2023</L>).</li>
              <li><b>No US guideline gives a target</b> for how soon an EEG should follow a regression.</li>
              <li><b>No large cohort has published</b> how many children still minimally verbal at age 5, rather than 4, gain speech later.</li>
            </ul>
          </Drawer>
        </div>
      </section>

      <section className="cta" id="track">
        <div className="w two">
          <div>
            <p className="figl" style={{ color: 'var(--teal-light)' }}>Free, one minute a night</p>
            <h2>No immune study counts words. Families can.</h2>
            <p>A nightly count of new words, sounds, signs and taps, logged against every treatment change, shows you and your child’s team what changed, and when.</p>
            <a className="btn" href={SIGNUP}>Track words and signs with Plan B, free</a>
          </div>
          <div className="rv"><Tally /></div>
        </div>
      </section>

      <section className="foot" id="sources" style={{ paddingTop: 'clamp(40px,6vw,64px)' }}>
        <div className="w">
          <Drawer label="Every study cited on this page" n={SOURCES.length}>
            <ol className="src">{SOURCES.map(([label, href]) => <li key={href}><L href={href}>{label}</L></li>)}</ol>
          </Drawer>
          <p className="nma" style={{ maxWidth: 720, marginTop: 26 }}><b>Not medical advice.</b> A map to build with your child’s doctor and speech therapist. Plan B is a nonprofit, not a medical provider, and does not diagnose or treat. Found a study we should add? <a href="/contact">Tell us</a>.</p>
        </div>
      </section>
    </main>
  )
}
