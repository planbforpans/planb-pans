// What parents said about their Case Review, verbatim (Rachel, 2026-11-14:
// "we need quotes all over the website of case studies"). Only quotes with the
// family's OK go here. Weston's mom said yes in writing on 2026-09-15 ("Of
// course you can quote me like that"). S., Ireland: Rachel, 2026-11-14,
// "She said it was fine." Rachel, 2026-11-29: "Everyone will be OK with the
// reviews. Just write C or an initial." Initials (+ place where known), never
// a child's name.

const ink = '#1F2424'
const teal = '#2E6E70'
const soft = '#505858'

export type CaseReviewVoice = { quote: string; who: string }

// M., Florida (Monisha) sent hers 2026-11-14; signed by initial only so it can't be tied to the de-identified case study.
// E., Florida (Weston's mom) sent this full testimonial for the site, 2026-11-14.
// S., New Jersey (Sabrina) sent hers signed for publishing 2026-11-16; Rachel 2026-11-17: "Post wherever relevant."
// C., New York (Caroline) sent hers 2026-11-19 in reply to Rachel's request for a review to share.
// One card per family (Rachel 2026-11-18: no back-to-back quotes from the same parent).
export const CASE_REVIEW_LONG = { text: 'After years of bouncing between doctors and specialists, each looking at one piece of my son’s case, I had accumulated an overwhelming amount of information, conflicting guidance, and seemingly endless next steps. What I didn’t have was someone connecting all the dots. I was so overwhelmed that I’d reached a point of analysis paralysis. I knew there was more I should be doing, but I honestly didn’t know where to start.\n\nMy case review with Rachel and Minta was incredible. For the first time, EVERY detail of my son’s history was considered together, rather than just the one sliver relevant to whichever specialist we happened to be seeing. It was the big-picture perspective I’d been desperately missing.\n\nBut what really blew me away was how actionable it was. Minta essentially took the executive functioning burden off my plate. Instead of handing me another list of things to research, it helped turn years of fragmented information into a clear, prioritized action plan. It even drafted the letters I needed to send to his doctors! I cannot overstate how valuable that is when you’re a parent who has spent years trying to coordinate your child’s care while already running on fumes.\n\nI went from feeling completely stuck to knowing exactly what my next steps were, with much of the work already done for me.\n\nIf you’ve spent years collecting puzzle pieces from different doctors but still can’t see the whole picture, I cannot recommend this enough. I only wish something like this had existed years ago. It was worth every penny, and frankly, it would be a steal at twice the price.', who: 'E., Florida · after her Case Review' }

export const CASE_REVIEW_VOICES: CaseReviewVoice[] = [
  {
    quote: 'For the first time, EVERY detail of my son’s history was considered together, rather than just the one sliver relevant to whichever specialist we happened to be seeing. … It was worth every penny, and frankly, it would be a steal at twice the price.',
    who: 'E., Florida · after her Case Review',
  },
  {
    quote: "My case review with Rachel exceeded expectations. Rachel truly cares and takes the time to review EVERYTHING to help uncover any unturned stones. She validated a lot of my gut instincts/concerns with real evidence and experience and then offers a path forward. It feels like talking to a trusted friend who actually understands exactly what you are going through, which in itself is so worth it!",
    who: 'C., New York · after her Case Review',
  },
  {
    quote: 'I’m so grateful to Rachel for taking the time to review my child’s case and help me look at things from a different angle and see possibilities I hadn’t considered before. She made me feel truly heard, understood, and supported. Most importantly, she reminded me that I’m not alone in this journey.',
    who: 'S., New Jersey · after her Case Review',
  },
  {
    quote: 'Rachel helped put us in the express lane with greater focus and clarity. Just as meaningful were her compassion and reminders of everything I’m doing right for him. I left feeling heard, reassured and better prepared for our next steps.',
    who: 'M., Florida · after her Case Review',
  },
  {
    quote: 'Let’s make Plan B for PANS the worst kept secret on the web.',
    who: 'E., Florida · after her Case Review',
  },
  {
    quote: 'I found Plan B for PANS almost by chance, and I am so glad I did. I live in a country where PANS is not widely recognised, so finding help for my son has been very difficult. I recently had a case review with Rachel, who was kind as well as thorough as she went through my son’s lengthy and complex reports.',
    who: 'S., Ireland · after her Case Review',
  },
  {
    quote: 'Always a pleasure and very illuminating to speak with you!',
    who: 'C., New York · after her Case Review',
  },
  {
    quote: 'I appreciate your time and effort into helping mothers like myself in getting their children on the path to recovery and a better quality of life!',
    who: 'Lupita, PANS parent · after her Case Review',
  },
  {
    quote: 'Our call was so helpful and you gave me so much information to think about…',
    who: 'C., New York · after her Case Review',
  },
]

export function CaseReviewLong({ dark = false }: { dark?: boolean }) {
  const fg = dark ? '#F3F7F6' : ink
  const sub = dark ? '#B9CCC9' : soft
  return (
    <section style={{ padding: 'clamp(44px,7vw,80px) 24px', background: dark ? '#203f3e' : '#FFFFFF' }}>
      <figure style={{ maxWidth: 720, margin: '0 auto' }}>
        <p style={{ color: dark ? '#9fd0c6' : teal, fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 400, margin: '0 0 16px' }}>One mother, after her Case Review</p>
        <blockquote style={{ margin: 0 }}>
          {CASE_REVIEW_LONG.text.split('\n\n').map((para, i) => (
            <p key={i} style={{ fontSize: 'var(--t-body)', lineHeight: 1.7, color: fg, margin: '0 0 16px' }}>{i === 0 ? '“' : ''}{para}{i === CASE_REVIEW_LONG.text.split('\n\n').length - 1 ? '”' : ''}</p>
          ))}
        </blockquote>
        <figcaption style={{ fontSize: 'var(--t-small)', color: sub, fontWeight: 600 }}>— {CASE_REVIEW_LONG.who}</figcaption>
      </figure>
    </section>
  )
}

export default function CaseReviewVoices({ dark = false, title = 'After a Case Review, in their words', withoutLong = false, exclude = [] }: { dark?: boolean; title?: string; withoutLong?: boolean; exclude?: string[] }) {
  // withoutLong: the page also shows the full letter, so its excerpt card would repeat it.
  // exclude: voices (by quote) already shown elsewhere on the same page. A parent
  // can have more than one card, so match on the quote, not the attribution.
  const isLongExcerpt = (v: CaseReviewVoice) => v.who === CASE_REVIEW_LONG.who && CASE_REVIEW_LONG.text.includes(v.quote.split(' … ')[0])
  const rest = (withoutLong ? CASE_REVIEW_VOICES.filter((v) => !isLongExcerpt(v)) : CASE_REVIEW_VOICES).filter((v) => !exclude.includes(v.quote)) // all equal cards, 3 across (Rachel 2026-11-19: 'even it out')
  const fg = dark ? '#F3F7F6' : ink
  const sub = dark ? '#B9CCC9' : soft
  const accent = dark ? '#9fd0c6' : teal
  return (
    <section style={{ padding: 'clamp(44px,7vw,80px) 24px', background: dark ? '#203f3e' : '#F5F7F6' }}>
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <p style={{ color: accent, fontFamily: 'var(--font-mono)', fontSize: 'var(--t-label)', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 400, margin: '0 0 18px', textAlign: 'center' }}>{title}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
          {rest.map((v) => (
            <figure key={v.quote} style={{ margin: 0, padding: '20px 22px', borderRadius: 12, background: dark ? 'rgba(255,255,255,0.07)' : '#FFFFFF', border: dark ? 'none' : '1px solid #E1E5E4' }}>
              <blockquote style={{ fontSize: 'var(--t-body)', lineHeight: 1.6, color: fg, margin: '0 0 10px', fontStyle: 'italic' }}>&ldquo;{v.quote}&rdquo;</blockquote>
              <figcaption style={{ fontSize: 'var(--t-small)', color: sub }}>{v.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
