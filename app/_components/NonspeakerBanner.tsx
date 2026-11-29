// "Plan B is the research hub for non-speaking children" (Rachel, 2026-11-29). A slim strip that points at
// /for-autism/non-speakers from the homepage and /research. Links to the hub, not the email form.
const css = `
.nsb{ display:block; text-decoration:none; color:var(--ink); background:var(--cream-light); border-top:1px solid var(--rule); border-bottom:1px solid var(--rule); padding:18px 16px; position:relative; overflow:hidden }
.nsb-in{ max-width:1200px; margin:0 auto; display:flex; align-items:center; gap:14px 18px; flex-wrap:wrap }
.nsb-tag{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.2em; text-transform:uppercase; color:#fff; background:var(--teal); padding:5px 9px }
.nsb-t{ font-family:var(--font-display); font-size:clamp(19px,2.4vw,24px); line-height:1.25; flex:1 1 280px }
.nsb-t em{ color:var(--teal) }
.nsb-go{ font-family:var(--font-mono); font-size:var(--t-label); letter-spacing:.16em; text-transform:uppercase; color:var(--teal); white-space:nowrap }
.nsb::after{ content:''; position:absolute; left:0; bottom:0; height:2px; width:100%; background:var(--teal); transform:scaleX(0); transform-origin:left; animation:nsbLine 1.6s cubic-bezier(.2,.7,.2,1) .6s forwards }
.nsb:hover .nsb-go{ text-decoration:underline; text-underline-offset:4px }
@keyframes nsbLine{ to{ transform:scaleX(1) } }
@media (prefers-reduced-motion: reduce){ .nsb::after{ animation:none; transform:scaleX(1) } }
`

export default function NonspeakerBanner() {
  return (
    <a className="nsb" href="/for-autism/non-speakers">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <span className="nsb-in">
        <span className="nsb-tag">New · Interventions for non-speakers</span>
        <span className="nsb-t"><em>Plan B is the research hub for non-speaking children</em> — new studies added as they come out</span>
        <span className="nsb-go" aria-hidden="true">Read it →</span>
      </span>
    </a>
  )
}
