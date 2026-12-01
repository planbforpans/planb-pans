// The one big "Apply now" button for the free Case Review (Rachel, 2026-12-01: "make sure there is a BIG
// 'Apply now' so we can get a list going"). Styles live in globals.css (.apply-now): high-contrast teal,
// large tap target, full width on phones. Always points at the one form.
export const APPLY_HREF = '/case-review/apply'

export default function ApplyNow({ label = 'Apply now', sub, className }: { label?: string; sub?: string; className?: string }) {
  return (
    <div className={`apply-now-wrap${className ? ` ${className}` : ''}`}>
      <a href={APPLY_HREF} className="apply-now">{label}<span aria-hidden="true">&rarr;</span></a>
      {sub && <p className="apply-now-sub">{sub}</p>}
    </div>
  )
}
