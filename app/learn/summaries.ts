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
  // The most-linked chapters (2026-11-30 review): the lifted sentences read oddly
  // out of context, so these are written plainly from each chapter's own text.
  '/pans-symptoms-children.html': {
    short: 'PANS shows up as OCD or food restriction plus a cluster around it: anxiety, mood swings, rage, regression, handwriting and school changes, sensory and motor changes, sleep trouble and new urinary symptoms.',
    know: [
      'Often it arrives suddenly, but not always: it can also creep in and flare with every illness.',
      'The thread that ties it together is the pattern: worse when sick, several signs moving together, ups and downs.',
      'If that’s your child, you’re not imagining it, and there is a workup worth doing.',
    ],
    next: [
      { kind: 'ask', text: 'Check what you’ve seen and when each began, then bring it to your child’s doctor.', href: '/pandas-symptoms-checklist.html', cta: 'Printable checklist' },
      TRACK,
    ],
  },
  '/pans-vs-pandas.html': {
    short: 'PANDAS is the strep-triggered form; PANS is the wider umbrella for the same kind of change when the trigger is something else or not yet known.',
    know: [
      'You don’t need to settle the label before acting: treat the trigger, calm the inflammation, and search for the driver.',
      'Most of the early work is the same either way.',
      'The question that changes what you do is what set it off in your child.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor to look for the trigger, starting with strep, rather than stopping at the name.' },
      TRACK,
    ],
  },
  '/gut.html': {
    short: 'For many PANS kids the gut is a root driver, not a side issue: gut bugs and the chemicals they make talk directly to the brain.',
    know: [
      'One example: overgrown Clostridia make p-cresol, which blocks a brain enzyme in the dopamine pathway and is linked to OCD and agitation.',
      'A clinical stool test (such as the GI-MAP) gives numbers you can re-test; at-home consumer kits are not diagnostics.',
      'The usual order is remove, then rebuild, then reset, read alongside the behavior, not in isolation.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor which clinical stool test fits your child.', href: '#which-gut-test-and-why', cta: 'Which gut test, and why' },
      TRACK,
    ],
  },
  '/mold-protocol.html': {
    short: 'Once mold is implicated, the order of treatment matters more than the products.',
    know: [
      'Remove the exposure first. No binder or protocol can get ahead of a child still living or learning in a water-damaged building.',
      'Open drainage before binders: daily bowel movements, real hydration, liver and lymph flow. Binders and kills stir up toxins the body then has to clear.',
      'If your child flares, it usually means mobilizing faster than draining: talk with your doctor about slowing down before going further.',
    ],
    next: [
      { kind: 'ask', text: 'Take the body-side mold tests in this chapter to your child’s doctor.', href: '#the-body-side-tests', cta: 'The body-side tests' },
      TRACK,
    ],
  },
  '/lyme.html': {
    short: 'With Lyme and its co-infections, timing changes everything: early Lyme responds well to prompt antibiotics, while chronic Lyme is where the treatment debate begins.',
    know: [
      'A fresh tick bite or early rash: don’t let anyone talk you out of prompt antibiotics.',
      'No test confirms or rules out tick-borne disease cleanly. Some tests miss infections, others over-call them; the chapter shows which is which.',
      'For chronic Lyme the research is mixed on long antibiotic courses, and lab studies show some herbs reach forms antibiotics miss. Match the plan to your child, with a Lyme-literate doctor.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor about the right first test for your child.', href: '#testing-the-honest-roadmap', cta: 'The testing roadmap' },
      TRACK,
    ],
  },
  '/methylation.html': {
    short: 'Methylation, detox and the mitochondria work as one engine, and it decides whether a child can clear infections and tolerate treatment.',
    know: [
      'Methylation is the maintenance crew, detox is the drains, and mitochondria are the batteries. A flare can jam all three at once.',
      'Genes like MTHFR only say the crew might be short-staffed; a blood marker, homocysteine, tells you whether it is.',
      'When the engine can’t keep up, treatments that should help can make a sensitive child worse.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor about testing the engine: homocysteine, B12, folate and an organic acids test.', href: '#how-to-test-the-engine', cta: 'How to test the engine' },
      TRACK,
    ],
  },
  '/pans-treatment-options.html': {
    short: 'PANS treatment is a layered map, not a single drug: treat the trigger, calm the inflammation, find the driver, then the deeper options, with nervous-system support underneath.',
    know: [
      'Most kids only go as deep as they need to.',
      'The order often matters more than the options: “nothing worked” frequently means “not yet tried in the right sequence.”',
      'Catching the trigger early matters.',
    ],
    next: [
      { kind: 'ask', text: 'Ask your doctor where your child is on the map, and what the next layer is.' },
      TRACK,
    ],
  },
  '/find-mold.html': {
    short: 'Mold follows moisture: find the water and you’ve found the mold, without paying for tests that can’t tell you where it is.',
    know: [
      'The ERMI dust test was built as a research tool; its own authors call it “a mold index, not a health index.” We don’t recommend it.',
      'Two inexpensive tools, a pinless moisture meter and an infrared thermometer, help you find hidden water yourself.',
      'If you hire help, choose an independent inspector (IEP) who only tests and doesn’t sell remediation. Fix the water first, then remove the material.',
    ],
    next: [
      { kind: 'ask', text: 'If mold is in the picture, take it to your child’s doctor; the next chapter is the body side.', href: '/mold-protocol.html', cta: 'Mold: the full protocol' },
      TRACK,
    ],
  },
  '/how-to-get-pans-diagnosis.html': {
    short: 'PANS is diagnosed clinically, from the history and the pattern, not from a single blood test.',
    know: [
      'Write down the timeline: what changed, and when.',
      'The foundational workup includes a strep swab and titers, Mycoplasma, vitamin D, thyroid and an immune baseline; widen the search when strep isn’t the story.',
      'If your doctor hasn’t heard of PANS, keep looking for one who has.',
    ],
    next: [
      { kind: 'ask', text: 'Bring the foundational workup to your child’s doctor.', href: '#the-foundational-workup', cta: 'The foundational workup' },
      TRACK,
    ],
  },
  '/ozone.html': {
    short: 'Ozone therapy is a real but low-evidence option on the deep menu, and how it is given decides the risk.',
    know: [
      'Ozone gas is never pushed directly into a vein: that can cause a gas embolism.',
      'The routes that don’t put free gas in the blood (rectal, or blood ozonated outside the body) are the relatively safer ones; the high-intensity IV routes have thin data and real concerns, and aren’t endorsed for kids.',
      'There is no antidote drug. If a child reacts, the sessions stop and supportive care follows, with the treating clinician.',
    ],
    next: [
      { kind: 'ask', text: 'Before any ozone, ask the clinician which route they use and what the stop plan is.', href: '#the-four-routes-and-the-one-that-s-relatively-safer', cta: 'The four routes' },
      TRACK,
    ],
  },
}
