// The SAMPLE Case Review packet. "Wren" is the same invented child as
// /sample-synthesis. Every name, date, number and office below is made up.
// No real family's record is used (Rachel's rule: never reference other
// people's kids). Practitioners are described by role, never by a real name.

export { KID, STORY, KINDS, GAPS, GAP_STATES } from '../sample-synthesis/wren'

export const CALL_DATE = 'Nov 24, 2026'

// The pieces of the packet, in the order the family receives them.
export type DocId = 'actions' | 'tree' | 'tests' | 'letter' | 'timeline' | 'missing' | 'map' | 'who' | 'records' | 'follow'
export const DOCS: Array<{ id: DocId; title: string; pages: string; what: string }> = [
  { id: 'actions', title: 'Action Items', pages: '12 pages', what: 'One thing at a time, in a fixed order: what to do this week, the one-stick draw, draw day, what goes where, safety, the house, food, and what to do when results land.' },
  { id: 'tree', title: 'The Decision Tree', pages: '4 pages', what: 'Starts from what you see at home, not from a lab value. Each branch names the one test that tells the causes apart, and what you do if it is yes and if it is no.' },
  { id: 'tests', title: 'Tests to Order', pages: '3 pages', what: 'Every test with its CPT and ICD-10 codes, the finding in her own record that justifies it, what it changes, and the exact words to use when a doctor pushes back.' },
  { id: 'letter', title: 'Letter to the Doctor', pages: '2 pages', what: 'Gentle, curious, written as a team. It asks for advice, lays out the coded list, and is ready to paste into a portal message.' },
  { id: 'timeline', title: 'Birth-to-Now Timeline', pages: '3 pages', what: 'Pregnancy to this week, dated, as one story. Every exposure, illness, treatment and what happened after.' },
  { id: 'missing', title: 'What’s Missing, and Why', pages: '1 page', what: 'Five reasons a result can be missing, and only one of them means “order it.” Each gap, named, with the right next move.' },
  { id: 'map', title: 'The Whole Map', pages: '3 pages', what: 'Options beyond the standard — homeopathy, biomagnetism, phage, targeted supplements — each with a verdict for this child and where it fits in the order.' },
  { id: 'who', title: 'Who to See, and Why', pages: '1 page', what: 'The kind of clinician for each open question, why that one, and what to bring. In a real review these are named people.' },
  { id: 'records', title: 'Records Request', pages: '1 page', what: 'A ready-to-send records release for each office, so the missing pages come to you.' },
  { id: 'follow', title: 'After the Call', pages: 'ongoing', what: 'Rachel researches the open questions after the call and follows up in writing. Minta has the whole review loaded, so you can ask anything between visits.' },
]

// Mirrors the real Action-Items packet's fixed section order (1 this week, no doctor -> 12 one ask), trimmed to a page.
export const ACTION_SECTIONS: Array<{ n: string; h: string; items: string[]; red?: string }> = [
  { n: '1', h: 'This week — no doctor needed', items: ['Book throat PCR swabs for Wren and everyone at home, same day', 'Protein at breakfast and a snack before sports; log meal times in the tracker', 'Look at her tonsils with a flashlight; note stones or deep pockets'] },
  { n: '2', h: 'Get the requisition signed', items: ['2a · The list for the doctor: one draw, five tubes, codes on its own page', '2d · Send the letter through the portal', 'No answer in 5 days: see 5b'] },
  { n: '3', h: 'Book the draw — one place, one sitting', items: ['Children’s hospital outpatient lab (ask for a child life specialist)', 'Or a mobile phlebotomist who takes outside kits and can spin + freeze', 'Ask both questions before you book'] },
  { n: '4', h: 'Draw day', items: ['5 tubes · about 18 mL · well under the limit for her weight (≈ 49 mL)', 'Morning, after 8–10 hours of water only', 'If a tube runs short, priority: ferritin/iron → Mycoplasma → immune → zinc → CBC', '4b · What has to happen for each test to come back valid'], red: 'Zinc: royal-blue trace-element tube, spun promptly. Never a restick.' },
  { n: '5', h: 'What goes where', items: ['Doctor → Labcorp: iron, CBC, Mycoplasma, immune panel', 'Swabs: the pediatrician’s office', 'A denied test: hold the tube, ask the self-pay price'] },
  { n: '5b', h: 'If the doctor won’t sign', items: ['Minors can’t use direct-to-consumer labs', 'Ask the specialist who saw her in 2024 to order', 'Or a telehealth clinician who orders PANS workups'] },
  { n: '6', h: 'Safety — this week', items: ['Rage that turns physical: tell her doctor, in writing', 'Keep sharp things put away during a flare'] },
  { n: '7', h: 'The house', items: ['You moved out of the leak; sleep improved', 'Hold on mold testing unless the swabs and iron come back clean'] },
  { n: '8', h: 'Biomagnetism — optional', items: ['Alongside everything above, never instead of it', 'Track two weeks before and after'] },
  { n: '9', h: 'The tracker, and Minta about food', items: ['Log rage, checking, the tic, hours since she ate', 'Ask Minta for this week’s food-chaining steps'] },
  { n: '10', h: 'While you wait', items: ['No new supplements until after the draw', 'Calories over perfect nutrition'] },
  { n: '11', h: 'When results land', items: ['Upload everything (the + in Minta)', 'Rachel reads them against this plan'] },
  { n: '12', h: 'One ask from Rachel', items: ['Tell one parent who is where you were. None of this is a condition of anything.'] },
]

export const TREE_TRUNK = '“Her strep antibody rose after a household strep, and each of her worst flares followed an infection. I’d like to find out whether someone at home is carrying it, and whether her immune system is clearing infections the way it should.”'

export type Cause = { name: string; looks: string; test: string; yes: string; no: string }
export const TREE_BRANCHES: Array<{ see: string; first: string; causes: Cause[] }> = [
  {
    see: 'Rage within 2–3 days of a sore throat or a sick sibling',
    first: 'Film the worst ten minutes. Note who at home is sick.',
    causes: [
      { name: 'A strep carrier at home', looks: 'Flares follow the brother’s illnesses', test: 'Throat PCR, whole household', yes: 'Treat the carrier with their doctor, re-swab after', no: 'Mycoplasma moves up' },
      { name: 'Mycoplasma', looks: 'Winter cough; azithromycin beat amoxicillin', test: 'Myco IgM + IgG + PCR', yes: 'A second infection to sequence', no: 'One less thing to wonder about' },
      { name: 'Weak antibody response', looks: 'Infections that linger or come back', test: 'IgG subclasses + pneumococcal titers', yes: 'An immunologist, and a different plan', no: 'Her clearance is not the problem' },
    ],
  },
  {
    see: 'Meltdowns 3+ hours after eating, or right after sports',
    first: 'Log the time she last ate at the hardest moment.',
    causes: [
      { name: 'Blood-sugar dips', looks: 'Evenings, after activity, after sweets', test: 'The tracker, two weeks', yes: 'Protein + a pre-sport snack; an amplifier, not the cause', no: 'Look at iron' },
      { name: 'Low iron', looks: 'Ferritin 14 → 19 in two years', test: 'Ferritin + iron + TIBC', yes: 'Ask why the iron isn’t absorbing', no: 'Iron is off the list' },
    ],
  },
  {
    see: 'A slow creep — more checking, more hand-washing, no illness',
    first: 'Flashlight on the tonsils. Count checking episodes for a week.',
    causes: [
      { name: 'Tonsil crypts holding strep', looks: 'Stones, deep pockets, bad breath', test: 'What you see + PCR', yes: 'An ENT opinion', no: 'Back to the household swab' },
      { name: 'Zinc running low', looks: 'Picky eating, slow healing', test: 'Plasma zinc + copper', yes: 'Simple to correct with her doctor', no: 'Off the list' },
    ],
  },
]

export const UNFINISHED = [
  { what: 'Azithromycin, Oct 2024', result: 'Rage eased by about half in three weeks', gap: 'Stopped at six weeks. Nothing recorded about what happened after.' },
  { what: 'Iron drops, since 2024', result: 'Ferritin barely moved', gap: 'Never asked why. Dose, timing with milk, or absorption.' },
  { what: 'Protein at breakfast, Nov 2026', result: 'Two calmer weeks on the tracker', gap: 'Too new to call. Keep logging.' },
]

export const TREE_TABLE = [
  ['Throat PCR, household', 'Rage after illness', 'A source to close'],
  ['Mycoplasma IgM/IgG/PCR', 'Rage after illness', 'A second infection'],
  ['IgG subclasses + titers', 'Rage after illness', 'Immunologist'],
  ['Ferritin + iron + TIBC', 'Evening meltdowns', 'Absorption question'],
  ['Zinc + copper', 'Slow creep', 'Correct with her doctor'],
]

export type OrderTest = { name: string; cpt: string; icd: string; why: string; changes: string; ifTheySay: string; youSay: string }
export const ORDER_TESTS: OrderTest[] = [
  {
    name: 'Strep A throat PCR — Wren + household', cpt: 'Labcorp 180800 · CPT 87651', icd: 'Z20.818 · A49.1',
    why: 'Flared within 48 hours of her brother’s strep (Jan 2026); anti-DNase B rose to 395.',
    changes: 'A positive in anyone at home explains why the flares keep re-lighting.',
    ifTheySay: '“Her rapid strep was negative.”',
    youSay: '“I understand. Rapid tests can miss a carrier, and the PCR is more sensitive. Could we swab the household too, so we aren’t guessing?”',
  },
  {
    name: 'Mycoplasma IgM + IgG, respiratory PCR', cpt: 'Labcorp 139845 · CPT 86738 ×2, 87581', icd: 'A49.3',
    why: 'Winter cough every year; azithromycin helped more than amoxicillin.',
    changes: 'Names a second infection, or rules it out.',
    ifTheySay: '“She isn’t coughing right now.”',
    youSay: '“That makes sense. The antibodies can still show whether it’s been part of this. What would you need to see to feel comfortable ordering it?”',
  },
  {
    name: 'Ferritin + iron + TIBC', cpt: 'CPT 82728, 83540, 83550', icd: 'E61.1 · D50.9',
    why: 'Ferritin 14 → 17 → 19 over two years, on an iron supplement.',
    changes: 'If still low, the question becomes why the iron isn’t absorbing.',
    ifTheySay: '“Her hemoglobin is normal.”',
    youSay: '“It is, and I’m glad. Her stores have stayed low for two years, though. Could we look at why?”',
  },
  {
    name: 'IgG subclasses + pneumococcal titers', cpt: 'CPT 82784, 82787 ×4, 86317 ×23', icd: 'D80.3 · D89.9',
    why: 'Ordered Feb 2026 and never resulted. Chase the requisition before re-ordering.',
    changes: 'Shows whether she makes enough antibody to clear infections.',
    ifTheySay: '“That’s an immunology test.”',
    youSay: '“It is. If anything comes back low, would you be willing to refer us? I’d value your read on it first.”',
  },
  {
    name: 'Plasma zinc + copper + ceruloplasmin', cpt: 'CPT 84630, 82525, 82390', icd: 'E60 · E61.0',
    why: 'A past zinc you remember as low, with no page to show for it.',
    changes: 'Simple to correct if it’s low.',
    ifTheySay: '“We don’t usually check that.”',
    youSay: '“Since it can ride on the same draw, could we add it? It would save her another stick.”',
  },
]

export const LETTER = `Dear Dr. ___,

Thank you for seeing Wren, and for staying with us through a
hard couple of years. I'd love your advice on a pattern I've
been tracking.

Each of her three worst stretches followed an infection at
home. After her brother's strep in January, her anti-DNase B
went from 120 to 395, and she started an eye-blinking tic.
I've kept nightly notes since September and can bring the
chart.

I'm wondering whether we're missing a carrier, or something
about how she clears infections. Would you be open to these,
on one draw if possible?

  1. Strep A throat PCR for Wren and our household
     Labcorp 180800 · CPT 87651 · Z20.818, A49.1
  2. Mycoplasma IgM/IgG + respiratory PCR
     Labcorp 139845 · CPT 86738 x2, 87581 · A49.3
  3. Ferritin, iron, TIBC · CPT 82728, 83540, 83550 · E61.1
  4. IgG subclasses + pneumococcal titers (ordered in
     February, never drawn) · CPT 82787 x4, 86317 x23 · D80.3
  5. Zinc, copper, ceruloplasmin · CPT 84630, 82525, 82390

If any of these don't seem right to you, I'd really value
knowing why. You know her, and I want us working on this
together.

With thanks,
Wren's mom`

export type Verdict = 'now' | 'if' | 'hold' | 'no'
export const VERDICTS: Record<Verdict, string> = { now: 'Worth it now', if: 'Worth it if…', hold: 'Hold for now', no: 'Not indicated' }
export const MAP: Array<{ name: string; v: Verdict; step: string; why: string }> = [
  { name: 'Closing the infection loop', v: 'now', step: 'Step 1', why: 'The household swab and the Mycoplasma panel come first. Everything else is read against them.' },
  { name: 'Targeted supplements', v: 'if', step: 'Step 2', why: 'After the draw, not before. Iron absorption first; zinc only if the number says so. No new supplements until then.' },
  { name: 'Classical homeopathy', v: 'if', step: 'Step 3', why: 'Worth it once the infection picture is clear, with a certified classical homeopath. Never a daily remedy without them — daily dosing can cause a proving.' },
  { name: 'Biomagnetism', v: 'if', step: 'Any time', why: 'Low risk, worth a try with a trained practitioner. Track two weeks before and after so you can tell.' },
  { name: 'Phage therapy', v: 'hold', step: 'Reserve', why: 'Kept in reserve for an infection that stays after antibiotics and herbs. Not where Wren is.' },
  { name: 'Mold workup', v: 'hold', step: 'Revisit', why: 'You moved out of the leak and sleep improved. Revisit if the swabs and iron come back clean.' },
]

export const WHO: Array<{ role: string; why: string; bring: string }> = [
  { role: 'Her pediatrician', why: 'Already knows her, and can order the swabs and the one-stick draw.', bring: 'The letter, the tracker chart' },
  { role: 'A PANS-literate clinician', why: 'If the pediatrician says no, or results come back positive and need sequencing.', bring: 'This packet, the results' },
  { role: 'Pediatric immunologist', why: 'Only if IgG subclasses or pneumococcal titers come back low.', bring: 'The immune panel, infection history' },
  { role: 'Feeding therapist (ARFID)', why: 'Weekly troubleshooting, because the food window moves.', bring: 'Her 11 safe foods, the Minta food log' },
  { role: 'Certified classical homeopath', why: 'Step 3, once infections are addressed.', bring: 'The timeline' },
]

export const RECORDS_EMAIL = `To: Medical Records, [her pediatrician's office]
Subject: Records request for Wren ___ (DOB 03/14/2017)

Hello,

I'm Wren's parent and legal guardian. Under HIPAA, I'm
requesting a complete copy of her records from 2017 to
today, sent electronically to this address:

  - Office visit notes and after-visit summaries
  - All lab results, including any ordered but not drawn
    (especially the February 2026 immune panel)
  - Referral letters and specialist notes you received
  - Medication and vaccination history

A signed release is attached. Thank you so much.`

export const FOLLOW = [
  { when: 'After the call', what: 'Rachel researches the open questions, then sends the packet in writing; the call summary is loaded into Minta' },
  { when: 'Weeks 1–4', what: 'Rachel checks in on the swabs, the draw and the letter' },
  { when: 'Any time', what: 'Ask Minta anything: what a result means, what to ask the doctor, why this week was hard' },
  { when: 'When results land', what: 'Upload them; Rachel reads them against this plan' },
]

// ---- the extra research (beyond the core packet) --------------------------
export type ExtraId = 'research' | 'meds' | 'environment' | 'iep' | 'school'
export const EXTRA_DOCS: Array<{ id: ExtraId; title: string; pages: string; what: string }> = [
  { id: 'research', title: 'Research Notes, Before & After', pages: '4 pages', what: 'The questions her case raised, looked up in the current studies before the call, and the open ones chased down after it.' },
  { id: 'meds', title: 'Medication Research', pages: '3 pages', what: 'Every current medication — psych meds included — checked against her antibiotics, steroids and supplements, with the questions to bring the prescriber.' },
  { id: 'environment', title: 'The Environment Around Your Home', pages: '3 pages', what: 'What is near the house and in it: farms and spray seasons, water, mold history, air. What matters for this child, and what doesn’t.' },
  { id: 'iep', title: 'IEP / 504 Accommodations', pages: '2 pages', what: 'Accommodation requests written around her actual flare pattern, ready for the school meeting.' },
  { id: 'school', title: 'Letter to the School', pages: '1 page', what: 'A short, warm letter for the teacher and the nurse: what to watch for, what helps, and when to call home.' },
]

export const RESEARCH_Q: Array<{ when: 'Before' | 'After'; q: string; found: string; src: string }> = [
  { when: 'Before', q: 'Her ASO came down but anti-DNase B went up. Does that matter?', found: 'The two antibodies rise and fall on different clocks, and one can climb while the other is falling. Read each on its own range, over time.', src: 'Standard serology references; PANS Consortium guidance' },
  { when: 'Before', q: 'Should the household be swabbed when a child keeps re-flaring?', found: 'Treatment guidelines for PANS discuss looking for strep in close contacts when infections recur. That’s the basis for the household PCR.', src: 'Cooperstock et al., J Child Adolesc Psychopharmacol, 2017' },
  { when: 'After', q: 'Ferritin barely moved in two years on daily iron. Why?', found: 'Iron taken with milk absorbs poorly, and studies in adults found alternate-day dosing can absorb better than daily. A question for her doctor, not a change to make alone.', src: 'Stoffel et al., Lancet Haematology, 2017' },
  { when: 'After', q: 'Is the eye-blinking tic likely to stay?', found: 'Tics that arrive with a flare often move with it. The tracker will show whether it fades as the flare does.', src: 'Tracked against her own nights' },
]

export const MEDS: Array<{ med: string; meta: string; checks: Array<{ with: string; note: string; level: 'ask' | 'watch' | 'ok' }> }> = [
  {
    med: 'Sertraline 25 mg', meta: 'Started Sep 2026 by her psychiatrist',
    checks: [
      { with: 'Azithromycin', level: 'ask', note: 'Both carry heart-rhythm (QT) cautions. Ask the prescriber whether an ECG is wanted before they overlap.' },
      { with: 'St. John’s wort, 5-HTP', level: 'ask', note: 'Not with an SSRI (serotonin risk). Neither is in her plan; say so if anyone suggests them.' },
      { with: 'Dose changes', level: 'watch', note: 'Some children in a flare are sensitive to SSRIs. Log agitation or sleep changes after any dose change and share the chart.' },
    ],
  },
  {
    med: 'Oral steroids (past)', meta: 'Croup, Feb 2024',
    checks: [
      { with: 'Her flare pattern', level: 'watch', note: 'Her worst stretch began two weeks after a steroid burst. Tell any prescriber about this before another course.' },
    ],
  },
  {
    med: 'Iron drops', meta: 'Daily since 2024',
    checks: [
      { with: 'Milk, zinc', level: 'watch', note: 'Space iron away from milk and from a zinc supplement, if one is started.' },
      { with: 'Some antibiotics', level: 'ok', note: 'Iron blocks absorption of a few antibiotics (not azithromycin). Spacing is the fix if one is ever prescribed.' },
    ],
  },
]
export const MED_LEVEL: Record<'ask' | 'watch' | 'ok', string> = { ask: 'Ask the prescriber', watch: 'Watch + log', ok: 'Good to know' }

export const ENV: Array<{ k: string; v: string; read: string; level: 'look' | 'fine' | 'past' }> = [
  { k: 'Farmland within 1 mile', v: 'Two orchards to the east', read: 'Spraying runs roughly April to June. Note on the tracker whether spring is harder; keep windows shut on spray days.', level: 'look' },
  { k: 'Drinking water', v: 'City water, chloramine', read: 'The utility’s yearly water report shows no violations. Nothing to change.', level: 'fine' },
  { k: 'Mold history', v: 'Leaking rental, 2022–2025', read: 'Sleep improved after the move. Revisit only if swabs and iron come back clean.', level: 'past' },
  { k: 'This house', v: 'Built 1998, no water damage seen', read: 'Check under sinks and the attic once with a moisture meter. No testing first.', level: 'fine' },
  { k: 'Air', v: 'Wood smoke in winter', read: 'A HEPA filter in her bedroom is a cheap, reasonable step.', level: 'look' },
]
export const ENV_LEVEL: Record<'look' | 'fine' | 'past', string> = { look: 'Worth a look', fine: 'Fine', past: 'In the past' }

export const IEP: Array<{ pattern: string; ask: string }> = [
  { pattern: 'Hardest 3+ hours after eating', ask: 'A protein snack at 10 am and 2 pm, and before PE, without asking permission each time' },
  { pattern: 'Flares follow strep in the house or class', ask: 'The nurse notifies the family the same day when strep is confirmed in her class' },
  { pattern: 'Checking and hand-washing during flares', ask: 'An unrestricted bathroom and water pass; no penalty for leaving to wash' },
  { pattern: 'Flare weeks come and go', ask: 'A reduced-workload plan the family can switch on for flare weeks, with extended time on tests' },
  { pattern: 'Rage when overwhelmed', ask: 'A named quiet space and one trusted adult; a break before consequences' },
  { pattern: 'Appointments and draws', ask: 'Absences for medical visits excused without make-up penalty' },
]

export const SCHOOL_LETTER = `Dear Ms. ___ and Nurse ___,

Thank you for everything you already do for Wren. I wanted
to share a few things that help her, because you see her
more hours of the day than we do.

Wren has a medical condition where infections, especially
strep, can bring on hard weeks: more worry, more checking,
and sometimes rage that isn't like her. It isn't defiance,
and it passes.

What helps most:
  - A snack mid-morning and before PE. Hunger makes
    everything harder for her.
  - Letting her wash her hands or step out without asking.
  - A quiet minute with you before anything escalates.

Could you let us know the same day if strep goes around
the class? It helps us get ahead of it.

We're so grateful to have you on her team.

Warmly,
Wren's mom`

// ---- the range of the work, from real Case Reviews ------------------------
// Generalized on purpose: no names, ages, places, dates or rare details. These
// describe the KIND of thing found, never a specific child.
export const FOUND: Array<{ verb: string; line: string }> = [
  { verb: 'Found', line: 'A missed antibody deficiency, after years of labs called “normal”' },
  { verb: 'Linked', line: 'A child’s flares to a carrier at home, and got the whole family swabbed' },
  { verb: 'Spotted', line: 'That a steroid given for something else came right before the flares' },
  { verb: 'Wrote', line: 'IEP accommodations around the afternoon crash' },
  { verb: 'Chased', line: 'A test that was ordered, never drawn, and sitting in the chart for a year' },
  { verb: 'Unlocked', line: 'A password-protected lab report nobody had ever read' },
  { verb: 'Matched', line: 'A psych medication change to the week behavior got worse' },
  { verb: 'Traced', line: 'Evening meltdowns to blood-sugar dips, not the infection everyone was chasing' },
  { verb: 'Revived', line: 'A treatment that helped once and was stopped with no outcome recorded' },
  { verb: 'Pulled in', line: 'Years of missing records with releases written for the family to send' },
]
// 2,300+ and 75+ are counted from the Plan B database (Nov 2026: 2,309 lab
// files, 75 children). There is no reliable count of Case Reviews, so the third
// item states what is true instead of a number.
export const COUNTS: Array<{ n: string; k: string; wide?: boolean }> = [
  { n: '2,300+', k: 'lab reports read' },
  { n: '75+', k: 'children’s labs read' },
  { n: 'Every Case Review', k: 'done by Rachel, personally — including 3 presented live at Documenting Hope, Orlando', wide: true },
]

// ---- slots that stay hidden until Rachel fills them -----------------------
// Family quotes: ONLY with the family's written permission to publish. First
// name or initial + the child's age, nothing else that could identify them.
// The block renders only when this array has entries.
export const FAMILY_QUOTES: Array<{ quote: string; who: string; childAge: string }> = []

// "Why I do this — 60 seconds with Rachel". Renders only when set
// (an embeddable URL, e.g. a YouTube /embed/ link).
export const RACHEL_VIDEO_URL: string = ''

// Honest capacity line. Renders only when Rachel sets a number.
export const MONTHLY_CAPACITY: number | null = null
