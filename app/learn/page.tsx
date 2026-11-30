// The Parent Field Guide (/learn).
//
// 2026-11-29 (Rachel: "very AI, early days. More graphics, more like the main
// site."): rebuilt in the site's plate language.
// 2026-11-30 (Rachel: "Clean up visually the parent Field Guide."): one book in
// Plan B's order. A cover with one drawing, the six parts as a tile grid, then
// each part as numbered chapter cards with a line-art icon each. The order and
// the chapter numbers live in ./guide.ts, which the article pages read too
// (/learn/guide-data + public/field-guide/skin.js).
// Wording follows the current rules (PANS doesn't have to be sudden; one immune
// story; behaviors are symptoms; no outcome promises; no other family's child).

import { CONDITION_LINKS, conditionHref } from '../_components/conditions'
import { hand } from '../case-review/hand'
import ChapterRail from './ChapterRail'
import { CoverFigure, DepthFigure, DriversFigure, EngineFigure, OnsetFigure, RailsFigure, TallyFigure } from './figures'
import { NUMBER, PARTS, START, numbered, type Group, type Item } from './guide'
import { readingMinutes } from './reading'
import { ICONS, type IconName } from './icons'
import './learn.css'

export const metadata = {
  title: 'The Parent Field Guide to PANS & PANDAS — Plan B for PANS',
  description:
    'The PANS & PANDAS field guide for parents: what PANDAS is, the symptoms, how it is diagnosed, every treatment deconstructed: what it is, the studies behind it, and — the part no one explains — how to actually access it and get help.',
}

const CONDITIONS: [string, string][] = [
  ...CONDITION_LINKS.map((l): [string, string] => [l.seeing, conditionHref(l.k)]),
  ['Autism and the body', '/for-autism'],
  ['My child doesn’t speak', '/for-autism/non-speakers'],
]

const FIVE = ['What it is', 'The research', 'The real risks', 'How to actually get it', 'How to vet a practitioner']

const pad = (n: number) => String(n).padStart(2, '0')

function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
  )
}

const mins = (href: string) => {
  const m = readingMinutes(href)
  return m ? ` · ${m} min` : ''
}

const where = (href: string) => (href.startsWith('https://app.') ? 'In the app' : href.includes('#') ? 'On the map' : 'Site page')

function Card({ it }: { it: Item }) {
  const n = NUMBER[it.href]
  return (
    <li>
      <a className="fg-card" href={it.href}>
        <span className="fg-card-top">
          <Icon name={it.icon} className="fg-icon" />
          <span className="fg-card-n">{n ? `Ch. ${pad(n)}` : where(it.href)}{mins(it.href)}</span>
        </span>
        <span className="fg-t">{it.title}</span>
        <span className="fg-b">{it.blurb}</span>
      </a>
    </li>
  )
}

function Groups({ groups, compact }: { groups: Group[]; compact?: boolean }) {
  return (
    <div className={compact ? 'fg-groups compact' : 'fg-groups'}>
      {groups.map((g, gi) => (
        <div key={g.label ?? gi} className={g.caution ? 'fg-group caution' : 'fg-group'}>
          {g.label && <h3 className="fg-glabel">{g.label}</h3>}
          {compact ? (
            <ul className="fg-list">
              {g.items.map((it) => (
                <li key={it.href}>
                  <a href={it.href}>
                    <span className="fg-t">{it.title}</span>
                    <span className="fg-b">{it.blurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="fg-cards">{g.items.map((it) => <Card key={it.href} it={it} />)}</ul>
          )}
        </div>
      ))}
    </div>
  )
}

const chaptersIn = (p: (typeof PARTS)[number]) => p.groups.reduce((n, g) => n + g.items.filter((it) => NUMBER[it.href]).length, 0)
const itemsIn = (p: (typeof PARTS)[number]) => p.groups.reduce((n, g) => n + g.items.length, 0)

export default function LearnPage() {
  const chapters = numbered()
  const deep = PARTS[3].groups.filter((g) => g.label?.startsWith('The deep menu') || g.caution)
  const research = PARTS[5].groups
  const figures: Record<string, { fig: React.ReactNode; caption: string }> = {
    behaviors: { fig: <OnsetFigure />, caption: 'Two ways in. Neither has to be sudden to count.' },
    infections: { fig: <DriversFigure />, caption: 'Several drivers at once is common. Treating one at a time keeps failing.' },
    labs: { fig: <EngineFigure />, caption: 'Genes say the crew might be short-staffed. Blood says whether it is.' },
    treatments: {
      fig: <DepthFigure groups={deep.map((g) => ({ label: g.caution ? 'Real risks' : g.label!.replace('The deep menu · ', ''), n: g.items.length, caution: g.caution }))} />,
      caption: 'The deep menu. Deeper means less studied and more involved, not better.',
    },
    daily: { fig: <RailsFigure />, caption: 'The daily foundation runs under everything: alongside the medical work, never instead.' },
    research: { fig: <TallyFigure groups={research.map((g) => ({ label: g.label!, n: g.items.length }))} />, caption: 'One square per question from our case work.' },
  }

  return (
    <main className={`fg ${hand.variable}`}>
      <header className="fg-cover">
        <div className="fg-wrap fg-cover-grid">
          <div className="fg-cover-copy">
            <p className="fg-fig fg-rise">Plan B for PANS · {chapters.length} chapters in six parts</p>
            <h1 className="fg-rise d1">The Parent <em>Field Guide</em></h1>
            <p className="fg-sub fg-rise d2">What you see, what drives it, what to test, what helps.</p>
            <p className="fg-dek fg-rise d3">
              The hardest moment is when the standard path stops working and no one tells you what&rsquo;s left. This is what&rsquo;s left, in the order a family meets it.
            </p>
            <div className="fg-cover-cta fg-rise d4">
              <a className="cta-teal" href="#start">Start with five chapters</a>
              <a className="link-sweep" href="/tree.html">Or open the whole Map &rarr;</a>
            </div>
          </div>
          <figure className="fg-cover-fig reveal">
            <CoverFigure parts={PARTS.map((p) => p.short.split(' ')[0])} />
          </figure>
        </div>
      </header>

      <section id="start" className="fg-start" aria-labelledby="fg-start-h">
        <div className="fg-wrap">
          <div className="fg-start-head">
            <p className="fg-fig">Start here</p>
            <h2 id="fg-start-h">The five chapters most parents need.</h2>
            <p className="fg-lede">Read these first, in order. Each one opens with the short version: one sentence, three things to know, what to do next. The full chapter is one tap away when you want it.</p>
          </div>
          <ol className="fg-start-list">
            {START.map((s, i) => {
              const n = NUMBER[s.href]
              const m = readingMinutes(s.href)
              return (
                <li key={s.href} style={{ ['--i' as string]: i }}>
                  <a href={s.href}>
                    <span className="fg-start-n">{pad(i + 1)}</span>
                    <Icon name={s.icon} className="fg-start-icon" />
                    <span className="fg-start-t">{s.title}</span>
                    <span className="fg-start-l">{s.line}</span>
                    <span className="fg-start-m">{m ? `${m} min` : ''}{n ? ` · Ch. ${pad(n)}` : ''}</span>
                  </a>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="fg-parts" aria-labelledby="fg-parts-h">
        <div className="fg-wrap">
          <div className="fg-parts-top">
            <span id="fg-parts-h">The full library</span>
            <span>Six parts · read in order, or start anywhere</span>
          </div>
          <ol className="fg-tiles">
            {PARTS.map((p, i) => (
              <li key={p.id} style={{ ['--i' as string]: i }}>
                <a href={`#${p.id}`}>
                  <span className="fg-tile-n">Part {pad(i + 1)}</span>
                  <Icon name={p.icon} className="fg-tile-icon" />
                  <span className="fg-tile-t">{p.short}</span>
                  <span className="fg-tile-c">{p.id === 'research' ? `${itemsIn(p)} answers` : `${chaptersIn(p)} chapters`}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fg-before reveal" aria-label="How every guide is built, and a note from Rachel">
        <div className="fg-wrap fg-before-grid">
          <figure className="fg-five">
            <figcaption className="fg-fig">Every treatment chapter answers the same five questions</figcaption>
            <ol>
              {FIVE.map((q, i) => (
                <li key={q} style={{ ['--i' as string]: i }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" /><path className="fg-tick" d="M6 13 L10 17 L19 6" /></svg>
                  {q}
                </li>
              ))}
            </ol>
          </figure>
          <aside className="fg-note" aria-label="A note from Rachel">
            <span className="fg-tape" aria-hidden="true" />
            <p>This map took me two years to understand. You don&rsquo;t have to.</p>
            <p>If this page tightens your chest, close the laptop. That&rsquo;s allowed. Let Minta do the work; that&rsquo;s what she&rsquo;s for.</p>
            <p>I need to see the gears behind the curtain, so I&rsquo;m showing you the basics. Even the basics are a lot. Take what helps, skip the rest.</p>
            <p className="fg-sig">&mdash; Rachel</p>
          </aside>
        </div>
      </section>

      <ChapterRail chapters={PARTS.map(({ id, short }) => ({ id, short }))} />

      {PARTS.map((p, i) => (
        <section key={p.id} id={p.id} className="fg-part" aria-labelledby={`${p.id}-h`}>
          <div className="fg-wrap">
            <header className="fg-part-head reveal">
              <p className="fg-part-n" aria-hidden="true">{pad(i + 1)}</p>
              <div className="fg-part-copy">
                <p className="fg-fig">Part {pad(i + 1)} · {p.short}</p>
                <h2 id={`${p.id}-h`}>{p.title}</h2>
                <p className="fg-lede">{p.line}</p>
                {p.id === 'behaviors' && (
                  <div className="fg-seeing">
                    <p className="fg-fig">Or start from what you&rsquo;re seeing</p>
                    <ul>
                      {CONDITIONS.map(([t, href]) => (
                        <li key={href}><a href={href}>{t}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.more && <a className="link-sweep fg-more" href={p.more[1]}>{p.more[0]} &rarr;</a>}
              </div>
              <figure className="fg-plate">
                {figures[p.id].fig}
                <figcaption><span>Fig. {pad(i + 1)}</span> {figures[p.id].caption}</figcaption>
              </figure>
            </header>
            <details className="fg-open">
              <summary>
                <span className="fg-open-show">Show all {p.id === 'research' ? `${itemsIn(p)} answers` : `${chaptersIn(p)} chapters`} in {p.short}</span>
                <span className="fg-open-hide">Hide the chapters in {p.short}</span>
                <span className="fg-open-icons" aria-hidden="true">{p.groups.flatMap((g) => g.items).slice(0, 5).map((it, k) => <Icon key={k} name={it.icon} />)}</span>
              </summary>
              <Groups groups={p.groups} compact={p.id === 'research'} />
              {p.also && (
                <div className="fg-also">
                  <p className="fg-fig">Also in this part</p>
                  <ul>
                    {p.also.map(([t, href]) => <li key={href}><a href={href}>{t}</a></li>)}
                  </ul>
                </div>
              )}
            </details>
          </div>
        </section>
      ))}

      <section className="fg-end">
        <div className="fg-wrap">
          <p className="fg-fig">End of the Field Guide</p>
          <p className="fg-endline">You don&rsquo;t have to read all of it. <a href="/minta">Minta can read it with you</a>, for your child.</p>
          <p className="fg-disc">Educational, not medical advice. Take what you learn to your child&rsquo;s own doctor.</p>
        </div>
      </section>
    </main>
  )
}
