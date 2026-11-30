// The Field Guide (/learn): the home for every deconstructed treatment. Each
// guide tells you what it is, the studies behind it, the risks, and (the part
// no one explains) how to actually access it.
//
// 2026-11-29 (Rachel: "very AI, early days. More graphics, more like the main
// site."): rebuilt in the site's plate language. Seven chapters, one idea each,
// each with a drawn figure; the guides read as an index, not a card grid.
// Wording tightened to the current rules (PANS doesn't have to be sudden; one
// immune story; behaviors are symptoms; no outcome promises; no other family's
// child as an example).

import { CONDITION_LINKS, conditionHref } from '../_components/conditions'
import { hand } from '../case-review/hand'
import ChapterRail from './ChapterRail'
import { DepthFigure, DriversFigure, EngineFigure, OnsetFigure, RailsFigure, RoutesFigure, TallyFigure } from './figures'
import './learn.css'

export const metadata = {
  title: 'PANS & PANDAS Field Guide for Parents — Plan B for PANS',
  description:
    'The PANS & PANDAS field guide for parents: what PANDAS is, the symptoms, how it is diagnosed, every treatment deconstructed: what it is, the studies behind it, and — the part no one explains — how to actually access it and get help.',
}

type Item = { title: string; blurb: string; href: string }
type Group = { label?: string; caution?: boolean; items: Item[] }
type Chapter = {
  id: string
  short: string
  name: string
  title: string
  lede: string
  figure: React.ReactNode
  caption: string
  groups: Group[]
}

const APP = 'https://app.planbforpans.com'

// Start from what you are seeing: the Plan B condition pages, then autism.
const CONDITIONS: [string, string][] = [
  ...CONDITION_LINKS.map((l): [string, string] => [l.seeing, conditionHref(l.k)]),
  ['Autism and the body', '/for-autism'],
  ['My child doesn’t speak', '/for-autism/non-speakers'],
]

const FIVE = ['What it is', 'The research', 'The real risks', 'How to actually get it', 'How to vet a practitioner']

const DEEP: Group[] = [
  {
    label: 'Oxygen & energy',
    items: [
      { title: 'Hyperbaric Oxygen (HBOT)', blurb: 'Pressurized oxygen for neuroinflammation. Hard vs soft chambers, the mixed evidence, the cost, and the easiest antidote on the map.', href: '/hbot.html' },
      { title: 'Hyperthermia & Clinics', blurb: 'Heat that kills Borrelia. The clinics, who qualifies, the real risks, and the cost.', href: '/hyperthermia.html' },
      { title: 'Methylene Blue', blurb: 'Mitochondrial and anti-biofilm support. USP grade only, and a serotonin-syndrome warning if your child is on an SSRI.', href: '/methylene-blue.html' },
      { title: 'Red Light Therapy', blurb: 'Near-infrared light for mitochondria and neuroinflammation. The early evidence in autism and PANS, at home vs clinic.', href: '/red-light-therapy-autism-pans.html' },
    ],
  },
  {
    label: 'Gut reset',
    items: [
      { title: 'FMT — Fecal Transplant', blurb: 'The deepest gut reset. The ASU autism trials, safe access, and why screening is the safety.', href: '/fmt.html' },
      { title: 'Helminthic Therapy', blurb: 'Worms that calm an over-reactive immune system. Species, dosing, the antidote, and why non-verbal kids are off the table.', href: '/helminths.html' },
    ],
  },
  {
    label: 'Brain & nervous system',
    items: [
      { title: 'Neurofeedback & Biofeedback', blurb: 'Training the brain and nervous system directly. The evidence in ADHD and autism, and how to find a real provider.', href: '/neurofeedback-biofeedback-autism-adhd.html' },
      { title: 'MeRT', blurb: 'Magnetic e-Resonance Therapy: EEG-guided TMS. How it differs from standard TMS, the evidence so far, and access.', href: '/mert-for-autism.html' },
    ],
  },
  {
    label: 'Targeted kill',
    items: [
      { title: 'Disulfiram for Lyme', blurb: 'The best human persister-remission data, a real toxicity ceiling, and an absolute no-alcohol rule.', href: '/disulfiram.html' },
      { title: 'Phage Therapy', blurb: 'Viruses that kill bacteria and spare the gut. The real providers, access, and how to spot a quack.', href: '/phage.html' },
      { title: 'Peptide Therapies', blurb: 'TA1, BPC-157, LL-37 and more. The evidence per peptide, and why sourcing, not the molecule, is the real risk.', href: '/peptides.html' },
    ],
  },
  {
    label: 'Real risks — expert supervision only',
    caution: true,
    items: [
      { title: 'Ozone Therapy', blurb: 'Oxidative therapy for chronic infection. The routes, the thin evidence, the gas-embolism rule, and why we steer away from IV forms in kids.', href: '/ozone.html' },
      { title: 'EBOO (Blood Ozonation)', blurb: '“Ozone dialysis” for refractory chronic Lyme and mold. Experimental, invasive, studied in adults. Never first-line; extra caution in kids.', href: '/eboo.html' },
      { title: 'Bee Venom Therapy', blurb: 'Melittin kills Borrelia in the lab, but anaphylaxis is the headline. EpiPen on hand, test-sting first, never for young or allergic kids.', href: '/bee-venom.html' },
    ],
  },
]

const CASES: (Group & { short: string })[] = [
  {
    label: 'What you are seeing',
    short: 'What you see',
    items: [
      { title: 'When your child fights every dose of medicine', blurb: 'Daily medication meltdowns are usually OCD, not defiance. Why every trick stops working, and what helps.', href: `${APP}/learn/medication-refusal` },
      { title: 'Some kids collect infections. There is a reason, and it is testable.', blurb: 'In our cohort, children with abnormal immunoglobulins had nearly twice the rate of stacked infection drivers. The blood test most never get.', href: `${APP}/learn/collecting-infections` },
      { title: 'Leucovorin, cerebral folate deficiency, and the FRAT test', blurb: 'Serum folate can look normal while the brain is starved of it. The antibody test that says whether leucovorin is the right lever.', href: `${APP}/learn/cerebral-folate-frat` },
      { title: 'When safe foods suddenly become inedible', blurb: 'ARFID in a PANS child is often the illness wearing a food costume. Why the food range collapses, and what helps.', href: `${APP}/learn/arfid-food-window` },
      { title: 'Uploaded is not the same as read', blurb: 'A positive result can sit in a chart for years. How to make sure every lab actually gets looked at.', href: `${APP}/learn/uploaded-not-extracted` },
      { title: 'Rage flares and siblings: a family safety plan', blurb: 'When a flare makes a child violent toward a brother or sister. Safe room, code word, when to call 988 or 911, and caring for everyone else.', href: `${APP}/learn/rage-flare-safety-plan` },
    ],
  },
  {
    label: 'Labs & testing',
    short: 'Labs & testing',
    items: [
      { title: 'One lab says Lyme, the other says negative. Who is right?', blurb: 'Specialty tick-borne panels and standard two-tier testing often disagree. A negative Quest or LabCorp result doesn’t mean never infected.', href: `${APP}/learn/conflicting-lyme-tests` },
      { title: 'You treat the strep. The Mycoplasma is still there.', blurb: 'In our cohort, 53% of children carried three or more infection or mold drivers at once. Why one-at-a-time keeps failing.', href: `${APP}/learn/never-one-thing` },
      { title: 'The immune workup almost no PANS child gets', blurb: 'Immunoglobulins, IgG subclasses and pneumococcal titers: standard, covered tests that explain constant reinfection.', href: `${APP}/learn/immune-workup-nobody-orders` },
      { title: 'Your child’s labs are two years old. What still counts?', blurb: 'Which old results still help, which need rechecking, and why a stale abnormal is never today’s emergency.', href: `${APP}/learn/old-labs-recheck` },
      { title: 'Rage, night terrors and foot pain: the Bartonella signature', blurb: 'The pattern that points toward Bartonella, why standard testing misses it, and what treatment realistically looks like.', href: `${APP}/learn/bartonella-signature` },
      { title: 'Why the strep keeps coming back: household carriers', blurb: 'Roughly a third of PANS strep recurrences trace to a family member with no symptoms. Finding a carrier, and decontaminating a house.', href: `${APP}/learn/family-strep-carriers` },
      { title: 'Babesia: the co-infection most often missed', blurb: 'Air hunger, night sweats, bone-deep fatigue. Why it’s overlooked, and why it needs its own treatment.', href: `${APP}/learn/babesia-missed` },
      { title: 'Constipation is stealing your child’s appetite', blurb: 'No lunch, then a huge dinner. Why a backed-up gut does exactly that, and why fixing it comes first.', href: `${APP}/learn/constipation-and-appetite` },
      { title: 'Genetics is the blueprint, not the whole picture', blurb: 'What a methylation panel can and can’t tell you. The gene is the lock, not whether it’s turned.', href: `${APP}/learn/genetics-is-the-blueprint` },
      { title: 'Going under anesthesia? Make it count.', blurb: 'A procedure can set off a flare. How to prepare, and how to get blood, swabs, a tonsil and dental exam done under one anesthesia.', href: `${APP}/learn/anesthesia-make-it-count` },
    ],
  },
  {
    label: 'Infections',
    short: 'Infections',
    items: [
      { title: 'Open the exit before you increase the kill', blurb: 'Antimicrobials in a constipated, under-hydrated child backfire. The order that works: water, bowels, binders, then herbs.', href: `${APP}/learn/drainage-first` },
      { title: 'The away trial: is your house making your child sick?', blurb: 'The cheapest, most informative mold test is leaving. What it can and can’t tell you, and how to run one.', href: `${APP}/learn/mold-away-trial` },
      { title: 'What a positive anti-neuronal antibody panel means', blurb: 'Gold-standard antibody tests vs commercial neural panels, and how to read one negative beside a dozen positives.', href: `${APP}/learn/autoimmune-encephalitis-panel` },
      { title: 'Before IVIG: the workup worth finishing first', blurb: 'IVIG can be transformative, and it can fail for reasons knowable beforehand. What to rule out and treat first.', href: `${APP}/learn/pre-ivig-pathway` },
    ],
  },
  {
    label: 'Treatment & sequencing',
    short: 'Treatment order',
    items: [
      { title: 'Is it OCD, or is my child being defiant?', blurb: 'How to tell PANS-driven OCD from oppositional behavior, and why the difference changes what you do.', href: `${APP}/learn/ocd-vs-defiance` },
      { title: 'Die-off reactions: a Herx, or getting worse?', blurb: 'What a Herxheimer reaction looks like, how to tell it from treatment failure, and exactly what to do.', href: `${APP}/learn/herx-reactions` },
      { title: 'When the supplement is the problem: overmethylation', blurb: 'Methylfolate, methyl-B12 and TMG can drive irritability, aggression and agitation in the wrong child. How to spot it.', href: `${APP}/learn/overmethylation` },
      { title: 'What a PANS flare actually is, and how to catch one early', blurb: 'Flaring vs regressing, what usually triggers it, and what to do in the first 48 hours.', href: `${APP}/learn/what-is-a-flare` },
      { title: 'Every fall, and worst after Halloween', blurb: 'Why so many PANS kids flare in the fall, and an October checklist: swabs, vitamin D, a candy plan, allergies, sleep.', href: `${APP}/learn/october-flare-checklist` },
      { title: 'Antihistamines and PANS: what we know', blurb: 'Zyrtec, Pepcid, DAO and quercetin, honestly graded. No PANS trial yet, and the warnings that matter for a PANS child.', href: `${APP}/learn/antihistamines-and-pans` },
      { title: 'The nose and sinuses: the reservoir nobody checks', blurb: 'Chronic nasal and sinus colonization is a recognized PANS driver, and one of the least-ordered tests.', href: `${APP}/learn/nasal-sinus-reservoir` },
      { title: 'Drops are not a dose: reading tincture strength', blurb: 'Twelve drops of one brand isn’t twelve of another. How to compare tinctures and avoid under- or over-dosing.', href: `${APP}/learn/drops-are-not-a-dose` },
      { title: 'Classical homeopathy, dosing frequency, and provings', blurb: 'Why a well-chosen remedy can start making things worse, and classical practice vs frequent dosing.', href: `${APP}/learn/homeopathy-provings` },
      { title: 'What most gut tests miss in a PANS child', blurb: 'Missing beneficial species matter as much as overgrowth, and most stool tests don’t report it at the level that counts.', href: `${APP}/learn/gut-testing-bifidobacterium` },
    ],
  },
  {
    label: 'Environment',
    short: 'Environment',
    items: [
      { title: 'What to do when no doctor will order the labs', blurb: 'Practical routes to a full workup, ordered and covered: what to say, who to ask, and what to do when everyone says no.', href: `${APP}/learn/getting-labs-ordered` },
    ],
  },
  {
    label: 'What the data shows',
    short: 'What the data shows',
    items: [
      { title: 'Mycoplasma IgG vs IgM: is a high IgG an active infection?', blurb: 'What each marker means, why doctors disagree, and the three tests that settle it.', href: `${APP}/learn/mycoplasma-igg-igm` },
      { title: 'Our kids take a median of nine supplements a day', blurb: 'Two-thirds on five or more, and half never tested for the drivers most likely behind the illness.', href: `${APP}/learn/nine-supplements` },
      { title: 'Find the one biggest driver and knock that down first', blurb: 'Why one-symptom-at-a-time keeps failing, and how to find the single driver worth going after first.', href: `${APP}/learn/find-the-driver` },
    ],
  },
]

const CHAPTERS: Chapter[] = [
  {
    id: 'start',
    short: 'Start here',
    name: 'Start here',
    title: 'Understand it, then begin.',
    lede: 'PANS can arrive overnight. It can also creep in and flare with each illness. Either way, the first steps are the same.',
    figure: <OnsetFigure />,
    caption: 'Two ways in. Neither has to be sudden to count.',
    groups: [
      {
        label: 'What it is',
        items: [
          { title: 'What is PANDAS? PANS & PANDAS explained', blurb: 'What the names mean (Pediatric Autoimmune Neuropsychiatric Disorders Associated with Streptococcal infections; Pediatric Acute-onset Neuropsychiatric Syndrome), how a child can change, and the first three steps.', href: '/understanding-pans.html' },
          { title: 'PANDAS & PANS symptoms: the full checklist', blurb: 'OCD or food restriction plus the cluster around it: anxiety, rage, tics, regression, handwriting changes, bedwetting, sleep. Why it comes in waves.', href: '/pans-symptoms-children.html' },
          { title: 'PANS vs PANDAS: what is the difference?', blurb: 'PANDAS is the strep-triggered form; PANS is the wider umbrella. How much they overlap, and why the first steps are largely the same.', href: '/pans-vs-pandas.html' },
          { title: 'My child changed overnight — could it be PANS?', blurb: 'New OCD, tics or rage. A calm first read on what a fast change can mean, and what to do first. (It can also creep in slowly.)', href: '/sudden-onset-ocd-tics-child.html' },
          { title: 'Constipation in kids that won’t go away', blurb: 'The usual causes and red flags, then the signs it may be more: relief only on antibiotics, behavior changes alongside it, and what to test.', href: '/constipation-in-children-hidden-causes.html' },
          { title: 'Skin picking in kids: when it’s more than a habit', blurb: 'Why children pick, how to help, when to see a doctor, and when picking that arrives with other changes is worth raising as PANS.', href: '/skin-picking-in-children.html' },
        ],
      },
      {
        label: 'Getting a diagnosis',
        items: [
          { title: 'How to get a PANDAS or PANS diagnosis', blurb: 'No single blood test exists. The clinical criteria, the labs worth asking for, and what to do if your doctor has never heard of PANS.', href: '/how-to-get-pans-diagnosis.html' },
          { title: 'Printable PANDAS symptoms checklist', blurb: 'Check what you’ve seen and when each began, following the published PANS criteria. Print it for the doctor.', href: '/pandas-symptoms-checklist.html' },
        ],
      },
      {
        label: 'The basics, in plain English',
        items: [
          { title: 'Start here: understand this first', blurb: 'For a parent with zero biology. Genes are the blueprint, methylation the maintenance crew, mitochondria the batteries, the infection what lit the fire. And the order: understand and find, support the engine, then the deep kill.', href: '/start-here.html' },
          { title: 'Where to start: the Testing Map', blurb: 'Cast a wide net once (Tier 1), then follow only the branches your results flag. Includes the two tests most families miss: a methylation panel and an organic acids test.', href: '/testing-map.html' },
          { title: 'How to actually use a genetic test', blurb: 'A 23andMe file is a blueprint, not an answer. The value is the read, which Minta does free, then overlays the bloodwork. Three steps to order both.', href: '/how-to-use-genetics.html' },
        ],
      },
      {
        label: 'Treatment',
        items: [
          { title: 'The Protocol', blurb: 'Where everyone starts: an anti-inflammatory plus a targeted antibiotic. Doses, how long, and what to do if your child slips.', href: '/deconstructing-pans.html#protocol' },
          { title: 'PANDAS & PANS treatment options', blurb: 'The layered map: treat the trigger, calm the inflammation, find the deeper drivers, and the immune treatments, such as IVIG, some children need.', href: '/pans-treatment-options.html' },
          { title: 'Natural treatment for PANDAS: what has evidence', blurb: 'Therapy for OCD, sleep, vitamin D, omega-3s, probiotics and NAC, sorted by evidence. Alongside treating the infection, not instead of it.', href: '/natural-treatment-for-pandas.html' },
        ],
      },
    ],
  },
  {
    id: 'engine',
    short: 'The engine',
    name: 'Check the engine first',
    title: 'Before anything else, check the engine.',
    lede: 'If methylation is low, detox is clogged or the batteries are drained, treatments can backfire. No specialist owns this engine. Plan B was built around it.',
    figure: <EngineFigure />,
    caption: 'Genes say the crew might be short-staffed. Blood says whether it is.',
    groups: [
      {
        items: [
          { title: 'Methylation, Detox & Energy', blurb: 'The cleanup-and-power engine as one system. Naviaux’s Cell Danger Response, and why pushing a kill before the engine runs can make a sensitive kid worse.', href: '/methylation.html' },
          { title: 'Read your raw SNPs, free', blurb: 'Drop in a 23andMe file and get your methylation genetics read through three frameworks (Yasko, Lynch, Kara Fitzgerald). Tendencies, not prescriptions.', href: `${APP}/genetics` },
        ],
      },
    ],
  },
  {
    id: 'daily',
    short: 'Daily foundation',
    name: 'Support & regulate',
    title: 'The daily foundation runs under everything.',
    lede: 'Nourish the body and steady the nervous system so the medical work is tolerable. Alongside it, never instead of it.',
    figure: <RailsFigure />,
    caption: 'A flare is not a behavior problem. The behaviors are symptoms.',
    groups: [
      {
        items: [
          { title: 'Diet & Nutrition', blurb: 'Food as a real lever: the anti-inflammatory base, which specialty diet fits your kid’s pattern, and finding triggers without over-restricting.', href: '/diet.html' },
          { title: 'Nervous-System Regulation', blurb: 'Calming a fight-or-flight brain: vagus-nerve work, HRV, limbic retraining. The layer that makes the rest tolerable.', href: '/nervous-system.html' },
          { title: 'What to do during a meltdown', blurb: 'Two anchors, parent to parent: stay calm, hold the rules. What to say, what never to do, and why a flare is not a behavior problem.', href: '/meltdown-playbook-stay-calm-hold-the-rules.html' },
          { title: 'Brain Retraining for Kids', blurb: 'DNRS (Annie Hopper) first, plus kid-sized tools (tapping, SSP, co-regulation) that make detox survivable.', href: '/brain-retraining-kids.html' },
          { title: 'Screens, Dopamine & the Point System', blurb: 'A carrot-and-stick reset for a screen-driven kid: points to grow good behavior, strikes (a written reflection) to deter the rest.', href: '/screen-time-dopamine-point-system.html' },
        ],
      },
    ],
  },
  {
    id: 'drivers',
    short: 'Root drivers',
    name: 'Find the root drivers',
    title: 'If the protocol isn’t enough, look for the drivers.',
    lede: 'Usually it’s more than one. In our cohort, 53% of children carried three or more infection or mold drivers at once.',
    figure: <DriversFigure />,
    caption: 'Several drivers at once is common. Treating one at a time keeps failing.',
    groups: [
      {
        label: 'Start here',
        items: [
          { title: 'Why Treatment Isn’t Working', blurb: 'The missed drivers behind relapse (mold, Lyme, methylation) and what to investigate next.', href: '/pans-treatment-not-working.html' },
          { title: 'Interventions for Non-Speakers', blurb: 'Plan B’s research hub for non-speaking children: AAC and play-based therapy now, the medical checks in order, the immune branch, leucovorin, and what failed in trials. Graded by evidence, updated as studies come out.', href: '/for-autism/non-speakers' },
          { title: 'Is it autism or PANS?', blurb: 'We think autism and PANS are one immune story, at different ages. Why they look alike, why autistic kids can also get PANS, and why a label should never block the workup.', href: '/is-it-autism-or-pans.html' },
        ],
      },
      {
        label: 'Infections',
        items: [
          { title: 'PANS, PANDAS & Strep', blurb: 'How strep can trigger OCD, tics and behavior changes through molecular mimicry, what to test, and why a negative throat swab doesn’t rule it out.', href: '/pans-and-strep.html' },
          { title: 'Leg pain after strep: growing pains, or something else?', blurb: 'Growing pains don’t respond to antibiotics. Post-strep arthritis and rheumatic fever, the red flags, why ASO and anti-DNase B both matter, and the heart test almost nobody orders.', href: '/leg-pain-after-strep-children.html' },
          { title: 'PANS and Lyme', blurb: 'How Lyme and co-infections can drive OCD and rage, why standard tests miss them, and what to test next.', href: '/pans-and-lyme.html' },
          { title: 'Lyme & Co-infections', blurb: 'Antibiotics vs research-backed herbals, the kill menu, per-bug dosing, and finding a Lyme doctor.', href: '/lyme.html' },
          { title: 'Parasites & Behavior', blurb: 'Pinworms, protozoa and helminths behind night-waking, teeth-grinding, rage and OCD-like behavior. The full-moon pattern, and treatment.', href: '/parasites.html' },
          { title: 'Testing for Parasites', blurb: 'Why one stool test misses most parasites, the tape test and serial samples that catch them, and which labs to ask for.', href: '/parasite-testing-children.html' },
        ],
      },
      {
        label: 'Environmental',
        items: [
          { title: 'Find Mold Yourself', blurb: 'What ERMI can and can’t tell you, and how to find and safely remediate mold without a predatory middleman.', href: '/find-mold.html' },
          { title: 'Mold: the full protocol', blurb: 'Once mold is implicated: remove, drainage, binders, antifungals, nasal. The three binder schools, and the order that matters.', href: '/mold-protocol.html' },
        ],
      },
      {
        label: 'Gut & mast cell',
        items: [
          { title: 'Gut & Microbiome', blurb: 'Which stool test to run (and skip), the gut-brain link, and how to reset it.', href: '/gut.html' },
          { title: 'Yeast & Candida', blurb: 'The giddy “drunk” affect, OCD, sugar cravings. A gentle, low-and-slow protocol for the kid who can’t take die-off.', href: '/yeast.html' },
          { title: 'MCAS & Histamine', blurb: 'The tests an MCAS doctor runs, the treatment cocktail, and why the patch isn’t the cure: find the root.', href: '/mcas.html' },
        ],
      },
      {
        label: 'Low research, many anecdotal reports — run in the background',
        items: [
          { title: 'Biomagnetism', blurb: 'Low-risk, low-cost magnet therapy (the Joan Randall Protocol). Formal evidence is thin; risk is near zero. Once you know your targets, run it alongside the real work.', href: '/biomagnetism.html' },
          { title: 'Homeopathy', blurb: 'Gentle, and contested in the studies. Parents report OCD and intrusive thoughts easing. Once you know your targets, weave it in. Start classical.', href: '/homeopathy.html' },
          { title: 'Muscle Testing (self-testing)', blurb: 'The sway test, O-ring and arm test, step by step. Subjective and thinly studied, but free. Only after a thorough workup, to help sequence. Never a substitute for labs.', href: '/muscle-testing.html' },
        ],
      },
    ],
  },
  {
    id: 'immune',
    short: 'Immune',
    name: 'Immune treatment',
    title: 'Calm, steady, or supply the immune system.',
    lede: 'For an immune system that over-reacts, or can’t make enough of its own antibodies.',
    figure: <RoutesFigure />,
    caption: 'Four tools, three routes. IVIG is the best known and the most involved.',
    groups: [
      {
        items: [
          { title: 'IVIG & Immune Treatment', blurb: 'Who qualifies, the infusion day demystified, what the studies show it clears and doesn’t, and the insurance fight.', href: '/ivig.html' },
          { title: 'Serum Immunoglobulins (SBI Protect)', blurb: 'Powdered oral IgG that binds toxins and calms gut immunity. Not IVIG. The gut-barrier research, who it helps, dosing, and the evidence.', href: '/serum-immunoglobulins.html' },
          { title: 'Intranasal Immunoglobulins', blurb: 'A gentler, lower-cost cousin of IVIG aimed at the olfactory route into the brain. The early evidence, and access.', href: '/nasal-immunoglobulins.html' },
          { title: 'LDN — Low-Dose Naltrexone', blurb: 'Jill Crista’s lead “regulate immunity” tool: a tiny dose of an old drug that rebalances immunity and quiets neuroinflammation. Pediatric dosing, the evidence, plus colostrum.', href: '/ldn.html' },
        ],
      },
    ],
  },
  {
    id: 'deep',
    short: 'Deep menu',
    name: 'The deep menu',
    title: 'Most families never need past here.',
    lede: 'When the standard path is exhausted, this is what hasn’t been tried, grouped by what it targets. Red marks the few with genuine risk.',
    figure: <DepthFigure groups={DEEP.map((g) => ({ label: g.caution ? 'Real risks' : g.label!, n: g.items.length, caution: g.caution }))} />,
    caption: 'Deeper means less studied and more involved, not better.',
    groups: DEEP,
  },
  {
    id: 'cases',
    short: 'Real cases',
    name: 'Answers from real cases',
    title: 'The questions that came up, over and over.',
    lede: 'Thirty questions from our own case work, answered the way we answer them for a family.',
    figure: <TallyFigure groups={CASES.map((g) => ({ label: g.short, n: g.items.length }))} />,
    caption: 'One square per question.',
    groups: CASES,
  },
]

function Index({ groups }: { groups: Group[] }) {
  return (
    <div className="fg-index">
      {groups.map((g, gi) => (
        <div key={g.label ?? gi} className={g.caution ? 'fg-group caution' : 'fg-group'}>
          {g.label && <h3 className="fg-glabel">{g.label}</h3>}
          <ul>
            {g.items.map((it) => (
              <li key={it.href}>
                <a href={it.href}>
                  <span className="fg-t">{it.title}</span>
                  <span className="fg-b">{it.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function LearnPage() {
  const total = CHAPTERS.reduce((s, c) => s + c.groups.reduce((n, g) => n + g.items.length, 0), 0)
  return (
    <main className={`fg ${hand.variable}`}>
      <header className="fg-hero">
        <div className="fg-wrap fg-hero-grid">
          <div>
            <p className="fg-fig fg-rise">Fig. 00 · The Plan B Field Guide</p>
            <h1 className="fg-rise d1">The Field Guide</h1>
            <p className="fg-sub fg-rise d2">Every PANS treatment, deconstructed.</p>
            <p className="fg-dek fg-rise d3">
              The hardest moment is when the standard path stops working and no one tells you what&rsquo;s left. This is what&rsquo;s left: {total} guides, in the order a family meets them.
            </p>
            <a className="cta-teal fg-rise d4" href="/tree.html">Open the whole Map</a>
            <p className="fg-maphint fg-rise d4">Every chapter below is one branch of it.</p>
          </div>
          <ol className="fg-route" aria-label="The seven chapters">
            {CHAPTERS.map((c, i) => (
              <li key={c.id} style={{ ['--i' as string]: i }}>
                <a href={`#${c.id}`}>
                  <span className="fg-stop">{String(i + 1).padStart(2, '0')}</span>
                  <span className="fg-stopname">{c.name}</span>
                  <span className="fg-stopn">{c.groups.reduce((n, g) => n + g.items.length, 0)}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <section className="fg-seeing" aria-labelledby="fg-seeing-h">
        <div className="fg-wrap">
          <p id="fg-seeing-h" className="fg-fig">Or start from what you&rsquo;re seeing</p>
          <ul>
            {CONDITIONS.map(([t, href]) => (
              <li key={href}><a href={href}>{t}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fg-before reveal" aria-label="How every guide is built, and a note from Rachel">
        <div className="fg-wrap fg-before-grid">
          <figure className="fg-five">
            <figcaption className="fg-fig">Every guide answers the same five questions</figcaption>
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

      <ChapterRail chapters={CHAPTERS.map(({ id, short }) => ({ id, short }))} />

      {CHAPTERS.map((c, i) => (
        <section key={c.id} id={c.id} className="fg-ch" aria-labelledby={`${c.id}-h`}>
          <div className="fg-wrap fg-ch-grid">
            <div className="fg-ch-side reveal">
              <div className="fg-ch-head">
                <p className="fg-fig">Fig. {String(i + 1).padStart(2, '0')} · {c.name}</p>
                <p className="fg-count">{c.groups.reduce((n, g) => n + g.items.length, 0)} {c.id === 'cases' ? 'answers' : 'guides'}</p>
              </div>
              <h2 id={`${c.id}-h`}>{c.title}</h2>
              <p className="fg-lede">{c.lede}</p>
              <figure className="fg-plate">
                {c.figure}
                <figcaption>{c.caption}</figcaption>
              </figure>
            </div>
            <Index groups={c.groups} />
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
