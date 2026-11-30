// Hand-written short views for the "Start here" chapters (Rachel, 2026-11-30: "The
// Field Guide is helpful but very dense and overwhelming"). Each line is taken from
// the chapter itself; nothing here says more than the chapter does. Every other
// chapter's short view is pulled from its own text by public/field-guide/skin.js
// (the first sentence of its first three sections).

export type Next = { kind: 'ask' | 'track'; text: string; href?: string; cta?: string }
export type Summary = { short: string; know: [string, string, string]; next: Next[] }

const TRACK: Next = { kind: 'track', text: 'Track what you see each night, so the pattern shows: what makes it worse, and what helps.', href: '/get-app', cta: 'Start tracking free' }

export const SUMMARIES: Record<string, Summary> = {
  '/understanding-pans.html': {
    short: 'PANS and PANDAS are names for a child whose OCD, food restriction, anxiety or rage is thought to come from the immune system, reacting to an infection, inflaming the brain.',
    know: [
      'PANDAS is the strep-triggered form. PANS is the broader name, for when the trigger is another infection, such as Mycoplasma or the flu, or is not yet known.',
      'The classic picture is a sudden start, but not every child fits it: many families see signs that crept in and flare with every illness.',
      'The clue is the pattern: worse when sick, several signs moving together, ups and downs.',
    ],
    next: [
      { kind: 'ask', text: 'See a doctor and start the first-line protocol: a swab, an antibiotic if it’s strep, and an anti-inflammatory.' },
      TRACK,
    ],
  },
  '/behavior-pathogen-map.html': {
    short: 'A behavior can be a sign of a driver worth investigating; it never means your child has it.',
    know: [
      'Most drivers act through one shared pathway, brain inflammation, so the same behavior (OCD, rage, anxiety) can come from strep, Bartonella, Lyme, yeast or mold.',
      'Many kids have more than one driver at once, which is why single-cause treatment so often falls short.',
      'Use the map to build a list of what to investigate, then confirm with testing and by watching what improves when a driver is addressed.',
    ],
    next: [
      { kind: 'ask', text: 'Bring the drivers worth investigating for your child’s behaviors to your doctor, as questions.' },
      TRACK,
    ],
  },
  '/pans-and-strep.html': {
    short: 'Strep is the best-documented trigger of neuropsychiatric change in children, and a single negative swab doesn’t rule it out.',
    know: [
      'In some children, antibodies made against strep cross-react with the basal ganglia, the part of the brain behind movement, mood and the “loop” behaviors of OCD. This is called molecular mimicry.',
      'A throat swab only catches active throat strep at that moment. Strep can already be gone, live in the sinuses or perianal skin, or the trigger may be another infection.',
      'Strep is the spark in some kids, not all. If a child clears strep but doesn’t fully recover, that’s the signal to keep looking.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor about the strep workup: a rapid strep or throat culture, ASO and anti-DNase B titers, and a perianal swab.' },
      TRACK,
    ],
  },
  '/testing-map.html': {
    short: 'Cast a wide net once with the right first round of tests, then follow only the branches your results flag.',
    know: [
      'The first round, run together: foundational bloods, a methylation panel, infection triggers (strep titers, Mycoplasma, EBV, HHV-6), genetics, and one comprehensive functional panel (an OAT or a NutrEval).',
      'The two most-missed tests are the methylation panel and the organic acids test. Almost no one orders them.',
      'Second-round tests are branches: run them only if the first round points there. That saves money and stress.',
    ],
    next: [
      { kind: 'ask', text: 'Confirm every order with a clinician. Many functional panels need a functional or integrative doctor, or must be requested by name.' },
      TRACK,
    ],
  },
}
