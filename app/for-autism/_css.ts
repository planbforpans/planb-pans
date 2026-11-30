// The Plan B for Autism page style (.pa), shared by the home and every autism page.
export const PA_CSS = `
body:has(.pa) > footer { display:none !important }
.pa{ --ink:#1F2424; --dusk:#2E6E70; --dusk2:#2E6E70; --lilac:#2E6E70; --peach:#2E6E70; --paper:#F5F7F6; --rule:#E1E5E4; background:var(--cream);
  color:var(--ink); font-family: var(--f-instrument), 'Instrument Sans', system-ui, sans-serif; font-size:var(--t-body); line-height:1.65 }
.pa *{ box-sizing:border-box } .pa a{ color:inherit }
.pa h1,.pa h2,.pa h3,.pa p,.pa li{ color:inherit }
.pa .serif{ font-family: var(--f-bodoni), 'Bodoni Moda', Georgia, serif; font-weight:400 }
.pa .mono{ font-family: var(--f-plex), 'IBM Plex Mono', monospace; letter-spacing:.2em; text-transform:uppercase; font-size:var(--t-label) }
.pa .wrap{ max-width:1080px; margin:0 auto; padding:0 20px }
.pa .hero{ background: var(--cream); color:var(--ink); border-bottom:1px solid var(--sand); padding:26px 0 70px; position:relative; overflow:hidden }
.pa .stars{ display:none; position:absolute; inset:0; background-image: radial-gradient(1.5px 1.5px at 12% 22%, #fff8, transparent), radial-gradient(1px 1px at 32% 70%, #fff7, transparent), radial-gradient(1.5px 1.5px at 58% 16%, #fff9, transparent), radial-gradient(1px 1px at 78% 62%, #fff6, transparent), radial-gradient(1.2px 1.2px at 90% 30%, #fff8, transparent), radial-gradient(1px 1px at 45% 40%, #fff5, transparent); opacity:.8 }
.pa .top{ display:flex; justify-content:space-between; align-items:center; gap:12px; position:relative }
.pa .brand{ font-family: var(--f-bodoni), Georgia, serif; font-size:var(--t-h3); text-decoration:none }
.pa .brand em{ color:var(--peach) }
.pa .grid{ display:grid; grid-template-columns: 1.15fr .85fr; gap:30px; align-items:center; margin-top:46px; position:relative }
.pa h1{ font-size:var(--t-display); line-height:.98; margin:0 }
.pa h1 em{ color:var(--peach) }
.pa .lede{ font-size:var(--t-h3); line-height:1.5; color:var(--ink-soft); margin:22px 0 28px; max-width:600px }
.pa .girl{ width:100%; max-width:420px; justify-self:end;  opacity:0; animation: fade 1.4s .3s forwards }
.pa .girl img{ width:100%; height:auto; filter:none }
.pa .btns{ display:flex; flex-wrap:wrap; gap:12px }
.pa .manifesto .btn.p, .pa .band .btn.p{ color:var(--ink) }
.pa .btn{ display:inline-block; padding:14px 22px; border-radius:2px; text-decoration:none; font-weight:600; font-size:var(--t-body) }
.pa .btn.p{ background:var(--peach); color:#fff } .pa .btn.g{ border:1px solid var(--ink); color:var(--ink) } .pa .btn.d{ background:var(--dusk); color:#fff }
.pa section{ padding: clamp(60px,8vw,110px) 0 }
.pa h2{ font-size:var(--t-h2); line-height:1.06; margin:10px 0 18px }
.pa h2 em{ color:var(--dusk2) }
.pa .minta{ background:#fff; border:1px solid var(--rule); border-radius:22px; padding:clamp(22px,4vw,40px); box-shadow:0 30px 70px -40px rgba(47,62,99,.45) }
.pa .ask{ display:flex; gap:8px; margin-top:18px }
.pa .ask input{ flex:1; min-width:0; font-size:var(--t-body); padding:15px 20px; border:1px solid var(--sand); border-radius:999px; font-family:inherit }
.pa .ask button{ border:0; border-radius:999px; background:var(--dusk); color:#fff; font-weight:600; padding:0 22px; font-size:var(--t-body); cursor:pointer }
.pa .chips{ display:flex; flex-wrap:wrap; gap:8px; margin-top:14px }
.pa .chips a{ text-decoration:none; border:1px solid var(--rule); background:var(--cream-light); border-radius:999px; padding:8px 14px; font-size:var(--t-small) }
.pa .cards{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr)); gap:16px; margin-top:22px }
.pa .card{ background:#fff; border:1px solid var(--rule); border-radius:18px; padding:22px; text-decoration:none; display:block }
.pa .card .k{ color:var(--dusk2) }
.pa .card h3{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3); margin:8px 0 6px }
.pa .card p{ margin:0; font-size:var(--t-body); color:#4A4E5E }
.pa .signs{ columns:2 260px; column-gap:34px; margin-top:16px }
.pa .signs li{ break-inside:avoid; margin:0 0 12px; padding-inline-start:4px }
/* One dark band per page (the manifesto, which carries the tracking CTA); this one is the soft tint. */
.pa .band{ background:var(--cream-light); color:var(--ink); border-top:1px solid var(--rule); border-bottom:1px solid var(--rule) }
.pa .band h2 em{ color:var(--teal) }
.pa a.cta-teal{ color:#fff }
.pa .quote{ font-family: var(--f-bodoni), Georgia, serif; font-style:italic; font-size:var(--t-h3); line-height:1.35; max-width:820px }
.pa .foot{ background:var(--cream-light); color:var(--ink-soft); border-top:1px solid var(--sand); padding:44px 0 88px; font-size:var(--t-small) }
.pa .foot a{ color:var(--teal) }
.pa .fam{ display:flex; flex-wrap:wrap; gap:10px 18px; margin:14px 0 18px }
.pa{ overflow-x:hidden }
.pa .grid > *{ min-width:0 }
.pa .topr{ display:flex; gap:10px; align-items:center }
.pa .topr{ display:none !important }
.pa .topr a, .pa .topr .nav-lang{ min-height:44px; display:inline-flex; align-items:center; text-decoration:none; color:var(--ink) }
.pa .topr .nav-lang{ padding:0 14px; font-family: var(--f-plex), monospace; letter-spacing:.1em; font-size:12px; text-transform:uppercase }
.pa .brand{ min-height:44px; display:inline-flex; align-items:center }
.pa .btn{ min-height:48px; display:inline-flex; align-items:center }
.pa .chips a{ min-height:44px; display:inline-flex; align-items:center }
.pa .foot a{ min-height:44px; display:inline-flex; align-items:center }
.pa .manifesto{ background:var(--teal); color:#fff; --peach:#CFE3DF; --lilac:#CFE3DF; padding-top:clamp(40px,6vw,80px) }
.pa .belief{ font-family: var(--f-bodoni), Georgia, serif; font-size:var(--t-h2); line-height:1.22; margin:14px 0 0; max-width:900px }
.pa .belief em{ color:var(--peach) }
.pa .sig{ font-family: var(--f-bodoni), Georgia, serif; font-style:italic; font-size:var(--t-h3); color:var(--peach); margin:22px 0 0 }
.pa .research{ border-top:1px solid rgba(201,195,230,.3); margin-top:44px; padding-top:30px; display:grid; grid-template-columns:auto 1fr; gap:22px; align-items:start; max-width:900px }
.pa .research p{ margin:0; font-size:var(--t-h3); color:#E6EFEE }
.pa .ages{ display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:26px 0 }
.pa .age{ border-radius:18px; padding:24px; border:1px solid var(--rule); background:#fff }
.pa .age.young{ background:var(--cream-light) }
.pa .age h3{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3); margin:6px 0 6px }
.pa .age p{ margin:0; font-size:var(--t-body); color:#4A4E5E }
.pa .cols{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr)); gap:16px; margin-top:16px }
.pa .col{ background:#fff; border:1px solid var(--rule); border-radius:18px; padding:22px }
.pa .col h3{ font-family: var(--f-bodoni), Georgia, serif; font-weight:400; font-size:var(--t-h3); margin:6px 0 10px }
.pa .col ul{ margin:0; padding-inline-start:18px; font-size:var(--t-body) } .pa .col li{ margin-bottom:8px }
.pa .frame{ border-inline-start:3px solid var(--peach); padding:4px 0 4px 16px; font-style:italic; color:#4A4E5E; margin:24px 0 0 }
.pa .teaser{ display:flex; justify-content:space-between; gap:20px; align-items:center; border:1px solid var(--rule); border-radius:18px; padding:26px; background:#fff; text-decoration:none; margin-top:18px }
.pa .clue{ font-family: var(--f-bodoni), Georgia, serif; font-size:var(--t-h3); line-height:1.3; margin:0 0 6px }
@media (max-width:760px){ .pa .ages{ grid-template-columns:1fr } .pa .research{ grid-template-columns:1fr; gap:8px } }
@keyframes fade{ to{ opacity:1 } }
@keyframes rise{ from{ opacity:0; transform:translateY(16px) } to{ opacity:1; transform:none } }
.pa .r{ opacity:0; animation:rise .9s cubic-bezier(.2,.7,.2,1) forwards } .pa .d1{animation-delay:.1s} .pa .d2{animation-delay:.35s} .pa .d3{animation-delay:.6s}
@media (max-width:760px){ .pa .grid{ grid-template-columns:1fr } .pa .girl{ max-width:240px; justify-self:start; order:-1 } }
@media (prefers-reduced-motion: reduce){ .pa .r,.pa .girl{ animation:none; opacity:1 } }
`
