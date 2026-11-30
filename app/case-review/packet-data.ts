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

export const ACTION_SECTIONS: Array<{ n: string; h: string; items: string[]; red?: string }> = [
  { n: '01', h: 'This week — no doctor needed', items: ['Book throat PCR swabs for Wren and everyone at home, same day', 'Protein at breakfast and a snack before sports; log meal times in the tracker', 'Look at her tonsils with a flashlight; note stones or deep pockets'] },
  { n: '02', h: 'Get the requisition signed', items: ['Send the letter (page 2d) through the portal', 'The list for the doctor: one draw, five tubes', 'If no answer in 5 days: see 5b'] },
  { n: '03', h: 'Book the draw — one place, everything, one sitting', items: ['Children’s hospital outpatient lab (asks for a child life specialist)', 'Or a mobile phlebotomist who takes outside kits and can spin + freeze', 'Ask both questions before you book'] },
  { n: '04', h: 'Draw day', items: ['5 tubes · about 18 mL · well under the limit for her weight (≈ 49 mL)', 'Morning, after 8–10 hours of water only', 'If a tube runs short, priority: ferritin/iron → Mycoplasma → immune → zinc → CBC'], red: 'Zinc: royal-blue trace-element tube, spun promptly. Never a restick.' },
  { n: '05', h: 'What goes where', items: ['Doctor → Labcorp: iron, CBC, Mycoplasma, immune panel', 'Swabs: the pediatrician’s office', 'A denied test: hold the tube, ask the self-pay price'] },
  { n: '5b', h: 'If the doctor won’t sign', items: ['Minors can’t use direct-to-consumer labs', 'Ask the specialist who saw her in 2024 to order', 'Or a telehealth clinician who orders PANS workups'] },
  { n: '06', h: 'Safety', items: ['Rage that turns physical: tell her doctor, in writing', 'Keep sharp things put away during a flare'] },
  { n: '07', h: 'The house', items: ['You moved out of the leak; sleep improved', 'Hold on mold testing unless the swabs and iron come back clean'] },
  { n: '08', h: 'Tracker + Minta about food', items: ['Log rage, checking, the tic, hours since she ate', 'Ask Minta for this week’s food-chaining steps'] },
  { n: '09', h: 'While you wait', items: ['No new supplements until after the draw', 'Calories over perfect nutrition'] },
  { n: '10', h: 'When results land', items: ['Upload everything (the + in Minta)', 'Rachel reads them against this plan'] },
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
