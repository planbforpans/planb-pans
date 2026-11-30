import s from '../directory.module.css'

// "Rate your doctor": the prominent ask on the directory. Leads to /directory/rate.
export default function RateBand({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={s.rateBand} aria-label="Rate your doctor">
      <div>
        <div className={s.rateBandStars} aria-hidden="true">★★★★★</div>
        <h2>{compact ? 'Seen one of these doctors?' : 'Have you seen a PANS doctor?'}</h2>
        <p>
          Rate them with stars and a few words: did they help, did they take insurance, what are they best at. It takes two
          minutes and helps the next family choose.
        </p>
      </div>
      <a className={s.rateBtn} href="/directory/rate">Rate your doctor &rarr;</a>
    </aside>
  )
}
