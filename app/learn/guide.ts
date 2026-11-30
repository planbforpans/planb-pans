// The Parent Field Guide: ONE list, in Plan B's order. /learn draws its index
// from here, and every article page (public/*.html, via /learn/guide-data and
// public/field-guide/skin.js) reads its chapter number, part and "Next chapter"
// from here too.
//
// Adding an article:
//   1. Put the page in public/<slug>.html and, before </head>, add
//        <link rel="stylesheet" href="/field-guide/skin.css">
//        <script src="/learn/guide-data" defer></script>
//        <script src="/field-guide/skin.js" defer></script>
//      (scripts/field-guide-skin.py does this for every page listed here).
//   2. List it below, in its part, with a title, a one-line blurb and an icon.
//      A local .html page gets the next chapter number; a link anywhere else
//      (a site page, the app) is listed without one.
//   3. The article itself: a <section class="hero"> with <h1> and <p class="lead">,
//      then <section>s, each with one <h2>. Callouts are <div class="card key">
//      (Key point), "card flag" (Watch for / Red flag) and "card good" (Worth
//      knowing); a first <h3> inside a card becomes its label. The skin adds the
//      chapter header, the "In short" box (the page's meta description, or a
//      .pb-short block), the table of contents, Next chapter and the one quiet
//      "Start tracking free" line.

import type { IconName } from './icons'

export type Item = { title: string; blurb: string; href: string; icon: IconName }
export type Group = { label?: string; caution?: boolean; items: Item[] }
export type Part = {
  id: string
  short: string
  title: string
  line: string
  icon: IconName
  groups: Group[]
  also?: [string, string][]
  more?: [string, string]
}

const APP = 'https://app.planbforpans.com'

// Start here: the five chapters most parents need first, in order.
export const START: { href: string; title: string; line: string; icon: IconName }[] = [
  { href: '/understanding-pans.html', title: 'What PANS is', line: 'It can come on overnight, or creep in and flare with each illness. What the names mean, and the first three steps.', icon: 'brain' },
  { href: '/behavior-pathogen-map.html', title: 'Behaviors are symptoms', line: 'Rage, OCD, food refusal, night waking: what each one is worth investigating, and why it’s never a verdict.', icon: 'map' },
  { href: '/pans-and-strep.html', title: 'The first trigger to check: strep', line: 'How strep can inflame the brain, and why one negative swab doesn’t rule it out.', icon: 'chain' },
  { href: '/testing-map.html', title: 'The first labs to ask for', line: 'One wide first round, then only the branches your results flag.', icon: 'flask' },
  { href: '/why-track', title: 'How tracking helps', line: 'One minute a night. Tracked nightly, behaviors show what sets off a flare and what calms it.', icon: 'pulse' },
]

export const PARTS: Part[] = [
  {
    id: 'behaviors',
    short: 'Behaviors are symptoms',
    title: 'The behaviors are symptoms.',
    line: 'PANS can arrive overnight. It can also creep in and flare with each illness. Either way, what you see is a clue to what is driving it.',
    icon: 'brain',
    groups: [
      {
        label: 'What it is',
        items: [
          { title: 'What is PANDAS? PANS & PANDAS explained', blurb: 'What the names mean, how a child can change, and the first three steps.', href: '/understanding-pans.html', icon: 'brain' },
          { title: 'Start here: understand this first', blurb: 'For a parent with zero biology. Genes are the blueprint, methylation the maintenance crew, mitochondria the batteries, the infection what lit the fire.', href: '/start-here.html', icon: 'book' },
          { title: 'PANDAS & PANS symptoms: the full checklist', blurb: 'OCD or food restriction plus the cluster around it: anxiety, rage, tics, regression, handwriting changes, bedwetting, sleep. Why it comes in waves.', href: '/pans-symptoms-children.html', icon: 'list' },
          { title: 'PANS vs PANDAS: what is the difference?', blurb: 'PANDAS is the strep-triggered form; PANS is the wider umbrella. Why the first steps are largely the same.', href: '/pans-vs-pandas.html', icon: 'pair' },
          { title: 'My child changed overnight — could it be PANS?', blurb: 'New OCD, tics or rage. A calm first read on what a fast change can mean, and what to do first. (It can also creep in slowly.)', href: '/sudden-onset-ocd-tics-child.html', icon: 'spark' },
          { title: 'Is it autism or PANS?', blurb: 'We think autism and PANS are one immune story, at different ages. Why a label should never block the workup.', href: '/is-it-autism-or-pans.html', icon: 'pair' },
        ],
      },
      {
        label: 'What you are seeing',
        items: [
          { title: 'The behavior–pathogen map', blurb: 'Rage, OCD, tics, laughing, food refusal, bedwetting, air hunger, night waking: each behavior, and the drivers worth looking at.', href: '/behavior-pathogen-map.html', icon: 'map' },
          { title: 'Strep, rage and a personality change', blurb: 'Rage, OCD and a new personality after strep: the PANDAS picture, how to test, and what to do first.', href: '/strep-rage-personality-change.html', icon: 'spark' },
          { title: 'Tics and the strep connection', blurb: 'Tics after a sore throat can point to strep. How it differs from an ordinary tic disorder, and how to investigate.', href: '/sudden-tics-pandas-strep.html', icon: 'tic' },
          { title: 'Food refusal and fear of choking', blurb: 'When fear of choking, vomiting or contamination shrinks the menu, it can be PANS, not classic ARFID. How to tell them apart.', href: '/sudden-food-refusal-arfid-pans.html', icon: 'fork' },
          { title: 'Severe separation anxiety', blurb: 'A child who cannot let a parent out of sight. How it differs from ordinary anxiety, and how to investigate.', href: '/separation-anxiety-pans.html', icon: 'hands' },
          { title: 'Bedwetting and urinary frequency', blurb: 'New bedwetting or frequency in a child who was dry is a recognized PANS symptom. Why it happens, and what to check.', href: '/sudden-bedwetting-pans.html', icon: 'drop' },
          { title: 'Handwriting that falls apart', blurb: 'A classic, telling PANS sign. What it looks like, and why a before-and-after sample is worth keeping.', href: '/sudden-handwriting-changes-pans.html', icon: 'pencil' },
          { title: 'Inappropriate laughing and silliness', blurb: 'Giddy, “drunk” silliness can point to yeast. The acetaldehyde mechanism, and how to investigate.', href: '/yeast-candida-inappropriate-laughing.html', icon: 'smile' },
          { title: 'Constipation in kids that won’t go away', blurb: 'The usual causes and red flags, then the signs it may be more: relief only on antibiotics, behavior changes alongside it.', href: '/constipation-in-children-hidden-causes.html', icon: 'gut' },
          { title: 'Skin picking: when it’s more than a habit', blurb: 'Why children pick, how to help, and when picking that arrives with other changes is worth raising as PANS.', href: '/skin-picking-in-children.html', icon: 'hand' },
        ],
      },
      {
        label: 'Getting a diagnosis',
        items: [
          { title: 'How to get a PANDAS or PANS diagnosis', blurb: 'No single blood test exists. The clinical criteria, the labs worth asking for, and what to do if your doctor has never heard of PANS.', href: '/how-to-get-pans-diagnosis.html', icon: 'doc' },
          { title: 'Printable PANDAS symptoms checklist', blurb: 'Check what you’ve seen and when each began, following the published criteria. Print it for the doctor.', href: '/pandas-symptoms-checklist.html', icon: 'list' },
        ],
      },
    ],
    also: [
      ['Is it ADHD or PANS?', '/is-it-adhd-or-pans.html'],
      ['ADHD and PANS', '/adhd-and-pans.html'],
      ['The root-cause approach to ADHD', '/root-cause-adhd-treatable-drivers.html'],
      ['PANS and autism', '/pans-and-autism.html'],
      ['Autism regression: the medical drivers', '/autism-regression-causes.html'],
      ['The root-cause approach to autism', '/root-cause-autism-treatable-drivers.html'],
      ['Interventions for non-speakers', '/for-autism/non-speakers'],
    ],
  },
  {
    id: 'infections',
    short: 'Infections & triggers',
    title: 'Find what is driving it.',
    line: 'Usually it’s more than one. In our cohort, 53% of children carried three or more infection or mold drivers at once.',
    icon: 'chain',
    groups: [
      {
        items: [
          { title: 'Why treatment isn’t working', blurb: 'The missed drivers behind relapse (mold, Lyme, methylation) and what to investigate next.', href: '/pans-treatment-not-working.html', icon: 'stuck' },
        ],
      },
      {
        label: 'Strep',
        items: [
          { title: 'PANS, PANDAS & strep', blurb: 'How strep can trigger OCD, tics and behavior changes, what to test, and why a negative throat swab doesn’t rule it out.', href: '/pans-and-strep.html', icon: 'chain' },
          { title: 'Leg pain after strep', blurb: 'Growing pains don’t respond to antibiotics. Post-strep arthritis, rheumatic fever, the red flags and the heart test almost nobody orders.', href: '/leg-pain-after-strep-children.html', icon: 'chain' },
        ],
      },
      {
        label: 'Lyme & co-infections',
        items: [
          { title: 'PANS and Lyme', blurb: 'How Lyme and co-infections can drive OCD and rage, why standard tests miss them, and what to test next.', href: '/pans-and-lyme.html', icon: 'tick' },
          { title: 'Lyme & co-infections: the full menu', blurb: 'Antibiotics vs research-backed herbals, the kill menu, per-bug dosing, and finding a Lyme doctor.', href: '/lyme.html', icon: 'tick' },
          { title: 'Bartonella and PANS', blurb: 'One of the most-missed triggers: invisible to standard labs. Why it’s missed, the signature, and how to test.', href: '/bartonella-and-pans.html', icon: 'tick' },
          { title: 'Babesia: air hunger, night sweats, fatigue', blurb: 'The most-missed tick-borne co-infection in children, and why it needs anti-malarials, not antibiotics.', href: '/babesia-air-hunger-children.html', icon: 'tick' },
        ],
      },
      {
        label: 'Parasites',
        items: [
          { title: 'Parasites & behavior', blurb: 'Pinworms, protozoa and helminths behind night-waking, teeth-grinding, rage and OCD-like behavior. The full-moon pattern, and treatment.', href: '/parasites.html', icon: 'worm' },
          { title: 'Pinworms and night waking', blurb: 'Night waking, restless sleep and irritability can point to pinworms. The tape test, and when to look further.', href: '/pinworms-night-waking-behavior.html', icon: 'worm' },
        ],
      },
      {
        label: 'Mold',
        items: [
          { title: 'Find mold yourself', blurb: 'What ERMI can and can’t tell you, and how to find and safely remediate mold without a predatory middleman.', href: '/find-mold.html', icon: 'house' },
          { title: 'Mold illness (CIRS) in children', blurb: 'The symptoms, the testing that catches it, the treatment sequence, and how it overlaps with PANS.', href: '/mold-illness-cirs-children.html', icon: 'house' },
          { title: 'Mold, anxiety and OCD', blurb: 'How mold exposure can drive anxiety and OCD through brain inflammation, and how to test your home and your child.', href: '/mold-anxiety-ocd-children.html', icon: 'house' },
        ],
      },
      {
        label: 'Gut, yeast & mast cells',
        items: [
          { title: 'Gut & microbiome', blurb: 'Which stool test to run (and skip), the gut-brain link, and how to reset it.', href: '/gut.html', icon: 'gut' },
          { title: 'Yeast & Candida', blurb: 'The giddy “drunk” affect, OCD, sugar cravings. A gentle, low-and-slow protocol for the kid who can’t take die-off.', href: '/yeast.html', icon: 'yeast' },
          { title: 'MCAS & histamine', blurb: 'The tests an MCAS doctor runs, the treatment cocktail, and why the patch isn’t the cure: find the root.', href: '/mcas.html', icon: 'mast' },
        ],
      },
    ],
    also: [
      ['Is it Lyme or PANS?', '/is-it-lyme-or-pans.html'],
      ['Bartonella rage in children', '/bartonella-rage-children.html'],
      ['Lyme: brain fog and mood swings', '/lyme-brain-fog-mood-swings-children.html'],
      ['Lyme and mold together', '/lyme-and-mold-together.html'],
      ['PANS and mold', '/pans-and-mold.html'],
      ['Candida: sugar cravings and brain fog', '/candida-sugar-cravings-brain-fog-children.html'],
      ['MCAS and PANS', '/mcas-and-pans.html'],
      ['Strep, PANDAS and autism', '/strep-pandas-and-autism.html'],
      ['Lyme and autism', '/lyme-and-autism.html'],
      ['Mold and autism', '/mold-and-autism.html'],
      ['Mold and ADHD', '/mold-and-adhd.html'],
      ['Gut and autism', '/gut-microbiome-and-autism.html'],
      ['Gut and ADHD', '/gut-microbiome-and-adhd.html'],
      ['Yeast and autism', '/yeast-candida-and-autism.html'],
    ],
  },
  {
    id: 'labs',
    short: 'Labs',
    title: 'Read the blood before you treat.',
    line: 'Find out what the blood says first. If methylation is low, detox is clogged or the batteries are drained, treatments can backfire.',
    icon: 'flask',
    groups: [
      {
        items: [
          { title: 'Where to start: the Testing Map', blurb: 'Cast a wide net once, then follow only the branches your results flag. Includes the two tests most families miss.', href: '/testing-map.html', icon: 'flask' },
          { title: 'Testing for parasites', blurb: 'Why one stool test misses most parasites, the tape test and serial samples that catch them, and which labs to ask for.', href: '/parasite-testing-children.html', icon: 'tubes' },
          { title: 'FRAT: folate receptor antibodies', blurb: 'How blocked folate to the brain can drive symptoms, and the leucovorin few families are told about.', href: '/folate-frat.html', icon: 'tubes' },
        ],
      },
      {
        label: 'The engine and the genes',
        items: [
          { title: 'Methylation, detox & energy', blurb: 'The cleanup-and-power engine as one system, and why pushing a kill before the engine runs can make a sensitive kid worse.', href: '/methylation.html', icon: 'engine' },
          { title: 'How to actually use a genetic test', blurb: 'A 23andMe file is a blueprint, not an answer. The value is the read, then overlaying the bloodwork.', href: '/how-to-use-genetics.html', icon: 'dna' },
          { title: 'Get your child’s SNPs from 23andMe', blurb: 'The raw data download, step by step, and how to run it free for the methylation and detox genes.', href: '/get-your-snps-from-23andme.html', icon: 'dna' },
          { title: 'Read your raw SNPs, free', blurb: 'Drop in a 23andMe file and get the methylation genetics read through three frameworks. Tendencies, not prescriptions.', href: `${APP}/genetics`, icon: 'dna' },
        ],
      },
    ],
    also: [
      ['Methylation, MTHFR and autism', '/methylation-mthfr-and-autism.html'],
      ['Methylation, MTHFR and ADHD', '/methylation-mthfr-and-adhd.html'],
    ],
  },
  {
    id: 'treatments',
    short: 'Treatments',
    title: 'Treat in order.',
    line: 'Where everyone starts, the immune treatments some children need, and the deeper menu. Deeper means less studied and more involved, not better.',
    icon: 'pill',
    groups: [
      {
        label: 'Where everyone starts',
        items: [
          { title: 'The Protocol', blurb: 'An anti-inflammatory plus a targeted antibiotic. Doses, how long, and what to do if your child slips.', href: '/deconstructing-pans.html#protocol', icon: 'pill' },
          { title: 'PANDAS & PANS treatment options', blurb: 'The layered map: treat the trigger, calm the inflammation, find the deeper drivers, and the immune treatments some children need.', href: '/pans-treatment-options.html', icon: 'map' },
          { title: 'Natural treatment for PANDAS: what has evidence', blurb: 'Therapy for OCD, sleep, vitamin D, omega-3s, probiotics and NAC, sorted by evidence. Alongside treating the infection, not instead of it.', href: '/natural-treatment-for-pandas.html', icon: 'leaf' },
          { title: 'Mold: the full protocol', blurb: 'Once mold is implicated: remove, drainage, binders, antifungals, nasal. The three binder schools, and the order that matters.', href: '/mold-protocol.html', icon: 'house' },
        ],
      },
      {
        label: 'Immune treatment',
        items: [
          { title: 'IVIG & immune treatment', blurb: 'Who qualifies, the infusion day demystified, what the studies show it clears and doesn’t, and the insurance fight.', href: '/ivig.html', icon: 'iv' },
          { title: 'How to get IVIG covered by insurance', blurb: 'The immune-deficiency angle, the labs that qualify, the medical-necessity letter, and the appeal.', href: '/how-to-get-ivig-covered-insurance.html', icon: 'doc' },
          { title: 'Serum immunoglobulins (SBI Protect)', blurb: 'Powdered oral IgG that binds toxins and calms gut immunity. Not IVIG. The research, who it helps, dosing.', href: '/serum-immunoglobulins.html', icon: 'pill' },
          { title: 'Intranasal immunoglobulins', blurb: 'A gentler, lower-cost cousin of IVIG aimed at the olfactory route into the brain. The early evidence, and access.', href: '/nasal-immunoglobulins.html', icon: 'drop' },
          { title: 'LDN — low-dose naltrexone', blurb: 'A tiny dose of an old drug that rebalances immunity and quiets neuroinflammation. Pediatric dosing, the evidence, plus colostrum.', href: '/ldn.html', icon: 'pill' },
        ],
      },
      {
        label: 'Low research, many anecdotal reports — run in the background',
        items: [
          { title: 'Biomagnetism', blurb: 'Low-risk, low-cost magnet therapy. Formal evidence is thin; risk is near zero. Once you know your targets, run it alongside the real work.', href: '/biomagnetism.html', icon: 'magnet' },
          { title: 'Homeopathy', blurb: 'Gentle, and contested in the studies. Parents report OCD and intrusive thoughts easing. Start classical.', href: '/homeopathy.html', icon: 'leaf' },
          { title: 'Muscle testing (self-testing)', blurb: 'Subjective and thinly studied, but free. Only after a thorough workup, to help sequence. Never a substitute for labs.', href: '/muscle-testing.html', icon: 'hand' },
        ],
      },
      {
        label: 'The deep menu · oxygen & energy',
        items: [
          { title: 'Hyperbaric oxygen (HBOT)', blurb: 'Pressurized oxygen for neuroinflammation. Hard vs soft chambers, the mixed evidence, the cost.', href: '/hbot.html', icon: 'bubble' },
          { title: 'Hyperthermia & clinics', blurb: 'Heat that kills Borrelia. The clinics, who qualifies, the real risks, and the cost.', href: '/hyperthermia.html', icon: 'bubble' },
          { title: 'Methylene blue', blurb: 'Mitochondrial and anti-biofilm support. USP grade only, and a serotonin-syndrome warning if your child is on an SSRI.', href: '/methylene-blue.html', icon: 'drop' },
          { title: 'Red light therapy', blurb: 'Near-infrared light for mitochondria and neuroinflammation. The early evidence, at home vs clinic.', href: '/red-light-therapy-autism-pans.html', icon: 'bubble' },
        ],
      },
      {
        label: 'The deep menu · gut, brain & targeted kill',
        items: [
          { title: 'FMT — fecal transplant', blurb: 'The deepest gut reset. The ASU autism trials, safe access, and why screening is the safety.', href: '/fmt.html', icon: 'gut' },
          { title: 'Helminthic therapy', blurb: 'Worms that calm an over-reactive immune system. Species, dosing, the antidote, and why non-verbal kids are off the table.', href: '/helminths.html', icon: 'worm' },
          { title: 'Neurofeedback & biofeedback', blurb: 'Training the brain and nervous system directly. The evidence in ADHD and autism, and how to find a real provider.', href: '/neurofeedback-biofeedback-autism-adhd.html', icon: 'wave' },
          { title: 'MeRT', blurb: 'EEG-guided TMS. How it differs from standard TMS, the evidence so far, and access.', href: '/mert-for-autism.html', icon: 'brain' },
          { title: 'Disulfiram for Lyme', blurb: 'The best human persister-remission data, a real toxicity ceiling, and an absolute no-alcohol rule.', href: '/disulfiram.html', icon: 'pill' },
          { title: 'Phage therapy', blurb: 'Viruses that kill bacteria and spare the gut. The real providers, access, and how to spot a quack.', href: '/phage.html', icon: 'yeast' },
          { title: 'Peptide therapies', blurb: 'TA1, BPC-157, LL-37 and more. The evidence per peptide, and why sourcing is the real risk.', href: '/peptides.html', icon: 'tubes' },
          { title: 'SOT for Lyme & Bartonella', blurb: 'How supportive oligonucleotide technique targets a bug’s genetic code over months, the cost, the clinics, and the evidence.', href: '/sot.html', icon: 'dna' },
        ],
      },
      {
        label: 'Real risks — expert supervision only',
        caution: true,
        items: [
          { title: 'Ozone therapy', blurb: 'The routes, the thin evidence, the gas-embolism rule, and why we steer away from IV forms in kids.', href: '/ozone.html', icon: 'warn' },
          { title: 'EBOO (blood ozonation)', blurb: 'Experimental, invasive, studied in adults. Never first-line; extra caution in kids.', href: '/eboo.html', icon: 'warn' },
          { title: 'Bee venom therapy', blurb: 'Melittin kills Borrelia in the lab, but anaphylaxis is the headline. EpiPen on hand, test-sting first, never for young or allergic kids.', href: '/bee-venom.html', icon: 'warn' },
        ],
      },
    ],
    also: [
      ['Nathan vs Shoemaker: two mold protocols', '/nathan-vs-shoemaker.html'],
      ['IVIG for autism', '/ivig-for-autism.html'],
      ['IVIG for Lyme and autoimmune encephalitis', '/ivig-for-lyme-autoimmune-encephalitis.html'],
      ['LDN for autism and PANS', '/ldn-for-autism-pans.html'],
      ['HBOT for autism', '/hbot-for-autism.html'],
      ['FMT for autism', '/fmt-for-autism.html'],
      ['Camel and donkey milk', '/camel-donkey-milk.html'],
    ],
  },
  {
    id: 'daily',
    short: 'Tracking & daily life',
    title: 'Track it, and get through the day.',
    line: 'A flare is not a behavior problem. Nourish the body and steady the nervous system so the medical work is tolerable, and track what moves.',
    icon: 'pulse',
    groups: [
      {
        items: [
          { title: 'Why tracking gets us out', blurb: 'One minute a night. Behaviors are symptoms, and tracked nightly they show what sets off a flare and what calms it.', href: '/why-track', icon: 'pulse' },
          { title: 'What to do during a meltdown', blurb: 'Two anchors, parent to parent: stay calm, hold the rules. What to say, what never to do.', href: '/meltdown-playbook-stay-calm-hold-the-rules.html', icon: 'hands' },
          { title: 'Diet & nutrition', blurb: 'The anti-inflammatory base, which specialty diet fits your kid’s pattern, and finding triggers without over-restricting.', href: '/diet.html', icon: 'bowl' },
          { title: 'Nervous-system regulation', blurb: 'Calming a fight-or-flight brain: vagus-nerve work, HRV, limbic retraining. The layer that makes the rest tolerable.', href: '/nervous-system.html', icon: 'wave' },
          { title: 'Brain retraining for kids', blurb: 'DNRS plus kid-sized tools (tapping, SSP, co-regulation) that make detox survivable.', href: '/brain-retraining-kids.html', icon: 'brain' },
          { title: 'Screens, dopamine & the point system', blurb: 'A reset for a screen-driven kid: points to grow good behavior, strikes (a written reflection) to deter the rest.', href: '/screen-time-dopamine-point-system.html', icon: 'screen' },
        ],
      },
    ],
  },
  {
    id: 'research',
    short: 'Research',
    title: 'What our case work keeps showing.',
    line: 'The questions that came up over and over, answered the way we answer them for a family.',
    icon: 'book',
    more: ['The research hub', '/research'],
    groups: [
      {
        label: 'What you are seeing',
        items: [
          { title: 'When your child fights every dose of medicine', blurb: 'Daily medication meltdowns are usually OCD, not defiance. Why every trick stops working, and what helps.', href: `${APP}/learn/medication-refusal`, icon: 'quote' },
          { title: 'Some kids collect infections. There is a reason, and it is testable.', blurb: 'In our cohort, children with abnormal immunoglobulins had nearly twice the rate of stacked infection drivers.', href: `${APP}/learn/collecting-infections`, icon: 'quote' },
          { title: 'Leucovorin, cerebral folate deficiency, and the FRAT test', blurb: 'Serum folate can look normal while the brain is starved of it.', href: `${APP}/learn/cerebral-folate-frat`, icon: 'quote' },
          { title: 'When safe foods suddenly become inedible', blurb: 'ARFID in a PANS child is often the illness wearing a food costume.', href: `${APP}/learn/arfid-food-window`, icon: 'quote' },
          { title: 'Uploaded is not the same as read', blurb: 'A positive result can sit in a chart for years. How to make sure every lab gets looked at.', href: `${APP}/learn/uploaded-not-extracted`, icon: 'quote' },
          { title: 'Is it OCD, or is my child being defiant?', blurb: 'How to tell PANS-driven OCD from oppositional behavior, and why the difference changes what you do.', href: `${APP}/learn/ocd-vs-defiance`, icon: 'quote' },
        ],
      },
      {
        label: 'Labs & testing',
        items: [
          { title: 'One lab says Lyme, the other says negative. Who is right?', blurb: 'A negative Quest or LabCorp result doesn’t mean never infected.', href: `${APP}/learn/conflicting-lyme-tests`, icon: 'quote' },
          { title: 'You treat the strep. The Mycoplasma is still there.', blurb: '53% of children in our cohort carried three or more infection or mold drivers at once.', href: `${APP}/learn/never-one-thing`, icon: 'quote' },
          { title: 'The immune workup almost no PANS child gets', blurb: 'Immunoglobulins, IgG subclasses and pneumococcal titers: standard, covered tests.', href: `${APP}/learn/immune-workup-nobody-orders`, icon: 'quote' },
          { title: 'Your child’s labs are two years old. What still counts?', blurb: 'Which old results still help, which need rechecking.', href: `${APP}/learn/old-labs-recheck`, icon: 'quote' },
          { title: 'Rage, night terrors and foot pain: the Bartonella signature', blurb: 'The pattern, why standard testing misses it, and what treatment looks like.', href: `${APP}/learn/bartonella-signature`, icon: 'quote' },
          { title: 'Why the strep keeps coming back: household carriers', blurb: 'Roughly a third of PANS strep recurrences trace to a family member with no symptoms.', href: `${APP}/learn/family-strep-carriers`, icon: 'quote' },
          { title: 'Babesia: the co-infection most often missed', blurb: 'Air hunger, night sweats, bone-deep fatigue, and why it needs its own treatment.', href: `${APP}/learn/babesia-missed`, icon: 'quote' },
          { title: 'Constipation is stealing your child’s appetite', blurb: 'No lunch, then a huge dinner. Why fixing the gut comes first.', href: `${APP}/learn/constipation-and-appetite`, icon: 'quote' },
          { title: 'Genetics is the blueprint, not the whole picture', blurb: 'The gene is the lock, not whether it’s turned.', href: `${APP}/learn/genetics-is-the-blueprint`, icon: 'quote' },
          { title: 'Mycoplasma IgG vs IgM: is a high IgG an active infection?', blurb: 'What each marker means, and the three tests that settle it.', href: `${APP}/learn/mycoplasma-igg-igm`, icon: 'quote' },
          { title: 'What a positive anti-neuronal antibody panel means', blurb: 'Gold-standard tests vs commercial neural panels.', href: `${APP}/learn/autoimmune-encephalitis-panel`, icon: 'quote' },
          { title: 'What to do when no doctor will order the labs', blurb: 'Practical routes to a full workup: what to say, who to ask.', href: `${APP}/learn/getting-labs-ordered`, icon: 'quote' },
        ],
      },
      {
        label: 'Treatment & sequencing',
        items: [
          { title: 'Open the exit before you increase the kill', blurb: 'Water, bowels, binders, then herbs.', href: `${APP}/learn/drainage-first`, icon: 'quote' },
          { title: 'The away trial: is your house making your child sick?', blurb: 'The cheapest, most informative mold test is leaving.', href: `${APP}/learn/mold-away-trial`, icon: 'quote' },
          { title: 'Before IVIG: the workup worth finishing first', blurb: 'What to rule out and treat first.', href: `${APP}/learn/pre-ivig-pathway`, icon: 'quote' },
          { title: 'Die-off reactions: a Herx, or getting worse?', blurb: 'How to tell a Herx from treatment failure, and what to do.', href: `${APP}/learn/herx-reactions`, icon: 'quote' },
          { title: 'When the supplement is the problem: overmethylation', blurb: 'Methylfolate, methyl-B12 and TMG can drive agitation in the wrong child.', href: `${APP}/learn/overmethylation`, icon: 'quote' },
          { title: 'What a PANS flare actually is, and how to catch one early', blurb: 'Flaring vs regressing, and the first 48 hours.', href: `${APP}/learn/what-is-a-flare`, icon: 'quote' },
          { title: 'The nose and sinuses: the reservoir nobody checks', blurb: 'One of the least-ordered tests.', href: `${APP}/learn/nasal-sinus-reservoir`, icon: 'quote' },
          { title: 'Drops are not a dose: reading tincture strength', blurb: 'How to compare tinctures and avoid under- or over-dosing.', href: `${APP}/learn/drops-are-not-a-dose`, icon: 'quote' },
          { title: 'Classical homeopathy, dosing frequency, and provings', blurb: 'Why a well-chosen remedy can start making things worse.', href: `${APP}/learn/homeopathy-provings`, icon: 'quote' },
          { title: 'What most gut tests miss in a PANS child', blurb: 'Missing beneficial species matter as much as overgrowth.', href: `${APP}/learn/gut-testing-bifidobacterium`, icon: 'quote' },
        ],
      },
      {
        label: 'What the data shows',
        items: [
          { title: 'Our kids take a median of nine supplements a day', blurb: 'Two-thirds on five or more, and half never tested for the drivers most likely behind the illness.', href: `${APP}/learn/nine-supplements`, icon: 'chart' },
          { title: 'Find the one biggest driver and knock that down first', blurb: 'Why one-symptom-at-a-time keeps failing.', href: `${APP}/learn/find-the-driver`, icon: 'chart' },
        ],
      },
    ],
  },
]

// A chapter is a local article page (public/*.html): it gets a number, in order.
export const isChapter = (href: string) => /^\/[a-z0-9-]+\.html$/.test(href.split('#')[0]) && !href.includes('#')

export type Numbered = Item & { n: number; part: number }

export function numbered(): Numbered[] {
  const out: Numbered[] = []
  PARTS.forEach((p, pi) => p.groups.forEach((g) => g.items.forEach((it) => {
    if (isChapter(it.href)) out.push({ ...it, n: out.length + 1, part: pi })
  })))
  return out
}

export const NUMBER: Record<string, number> = Object.fromEntries(numbered().map((c) => [c.href, c.n]))
