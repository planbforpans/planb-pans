// Plan B for Autism symptom pages (Rachel, 2026-11-29: "stimming, banging, non verbal, ARFID").
// Body-first: what a behavior can be telling you, when it's a red flag, what to track, what to ask.
import { conditionHref } from '../_components/conditions'

// No outcome promises, no real-family examples, American spelling. Not medical advice.

export type Pair = [string, string]
export type Symptom = {
  slug: string
  title: string
  desc: string
  eyebrow: string
  h1: string
  h1em: string
  lede: string
  icon: string // SVG path data, drawn in the site's line style
  calm: Pair
  telling: Pair[]
  red: string[]
  track: string[]
  ask: Pair[]
  extra?: { eyebrow: string; h: string; items: Pair[] }
  next: { label: string; href: string; note: string }[]
}

export const SYMPTOMS: Record<string, Symptom> = {
  stimming: {
    slug: 'stimming',
    title: 'Stimming and autism: what a change can be telling you',
    desc: 'Stimming is often how an autistic child regulates. What matters is change: new stims, more of them, or stims that hurt. What a change can point to in the body, red flags, what to track and what to ask the doctor.',
    eyebrow: 'Stimming',
    h1: 'Stimming is often regulating.',
    h1em: 'A change in it is worth a look.',
    lede: 'Rocking, flapping, spinning, humming, chewing, repeating sounds. For many autistic children this is how the body settles. When the stimming changes, more of it, a new kind, or stimming that hurts, the body may be telling you something.',
    icon: 'M8 40c6-10 10-10 16 0s10 10 16 0 10-10 16 0M8 24c6-10 10-10 16 0s10 10 16 0 10-10 16 0',
    calm: ['Never shame the stim.', 'Stopping a stim that is regulating can leave a child with no way to cope. Watch for changes, not for stimming itself.'],
    telling: [
      ['Pain somewhere', 'Teeth, ears, belly or head. A child who cannot say “it hurts” may rock, press or hit instead.'],
      ['Constipation or reflux', 'A full or burning belly can push stimming up, especially after meals or at night.'],
      ['Ear or sinus pressure', 'Pressing on the head or ears, or new head movements, during or after a cold.'],
      ['Sleep loss', 'A short night lowers every threshold the next day.'],
      ['Sensory overload', 'Noise, light, crowds or transitions. Stimming that rises in certain places points here.'],
      ['Seizures', 'Staring spells, a blank look, or repeated movements the child seems unaware of are worth an EEG question.'],
      ['An infection-driven flare, including PANS/PANDAS', 'New stims, tics or rituals that arrive with or after strep, Mycoplasma or another illness, or flare with each one.'],
      ['Nutrition gaps', 'Chewing and mouthing non-food things (pica) can go with low iron or zinc, and lead exposure is worth ruling out.'],
    ],
    red: [
      'Stimming that starts suddenly, or jumps sharply over days',
      'Any self-injury: hitting, biting or banging that leaves marks',
      'New loss of words or skills',
      'Staring spells, jerks, or movements your child does not seem aware of',
      'Stimming with signs of pain: holding the head, ear or belly, crying at night',
    ],
    track: ['How much stimming each day, and what kind', 'Sleep the night before', 'Bowel movements', 'Anyone sick at home, and your child’s own colds and fevers', 'Food, and any new treatment, with the day it started'],
    ask: [
      ['An ear and dental check', 'for hidden pain'],
      ['A constipation check', 'and whether reflux could be part of it'],
      ['Ferritin, zinc and a lead level', 'if there is chewing or mouthing of non-food things'],
      ['A strep PCR throat swab and a Mycoplasma PCR', 'if the change came with or after an illness'],
      ['An EEG, ideally including sleep', 'if there are staring spells or blank moments'],
    ],
    next: [
      { label: 'PANS & PANDAS and autism', href: 'pans-and-autism', note: 'When stims and tics arrive with infections' },
      { label: 'Head-banging', href: 'head-banging', note: 'When the stim hurts' },
    ],
  },
  'head-banging': {
    slug: 'head-banging',
    title: 'Head-banging and autism: often a pain signal',
    desc: 'Head-banging in autistic children is often a sign of pain or pressure: ears, sinuses, teeth, reflux, constipation or headache. What it can be telling you, red flags, what to track and what to ask the doctor.',
    eyebrow: 'Head-banging',
    h1: 'Head-banging is often a message.',
    h1em: 'Many times, it means something hurts.',
    lede: 'A child who cannot say “my ear hurts” or “my stomach burns” may bang their head instead. It is worth looking for pain first, before treating it as behavior.',
    icon: 'M22 50c-8-4-12-12-10-22 2-12 12-18 22-16s16 12 14 22c-1 6-6 10-12 12M44 22l8-6M47 30l9-1M44 38l8 5',
    calm: ['Keep your child safe, and don’t punish it.', 'Pad the spot, stay close, and look for what is driving it. Punishment can take away the only way your child has to tell you something is wrong.'],
    telling: [
      ['Ear infection or ear pressure', 'Banging one side, pulling an ear, or worse when lying down.'],
      ['Sinus pressure or headache', 'Worse in the morning, during colds or allergy season.'],
      ['Dental pain', 'New teeth, cavities or grinding.'],
      ['Reflux', 'Banging at night or after meals, arching, or refusing foods that burn.'],
      ['Constipation', 'A full, painful belly can show up anywhere in behavior.'],
      ['Sleep loss', 'Banging when overtired, or at night waking from sleep.'],
      ['Frustration with no way to say it', 'A way to communicate, such as AAC, can lower it.'],
      ['Seizures', 'Banging with blank spells, or right after waking, is worth an EEG question.'],
      ['An infection-driven flare, including PANS/PANDAS', 'Banging, rage or self-injury that arrives with an illness, or flares with each one.'],
      ['Low iron', 'Low iron stores can affect sleep and mood, and are simple to check.'],
    ],
    red: [
      'Any injury: bruising, bleeding, swelling',
      'Head-banging that is new, or suddenly much worse',
      'With fever, vomiting, unusual sleepiness, or after a fall: get care right away',
      'With new loss of words or skills',
      'Banging that wakes your child from sleep',
    ],
    track: ['Time of day, and how long after eating', 'Which side of the head, and any ear pulling', 'Bowel movements', 'Sleep, and night wakings', 'Colds, fevers, and anyone sick at home'],
    ask: [
      ['An ear exam and a dental exam', 'to look for hidden pain'],
      ['Whether reflux or constipation could be part of it', ''],
      ['A sinus check', 'if it is worse with colds or in the morning'],
      ['Ferritin (iron stores)', ''],
      ['A sleep study or EEG', 'if it happens at night or with blank spells'],
      ['A strep PCR throat swab and a Mycoplasma PCR', 'if it came with or after an illness'],
      ['An occupational therapist', 'for a safety plan, and a speech therapist for AAC'],
    ],
    next: [
      { label: 'Stimming', href: 'stimming', note: 'What a change in stimming can mean' },
      { label: 'Non-speakers', href: 'non-speakers', note: 'AAC and the medical checks, graded by evidence' },
    ],
  },
  nonverbal: {
    slug: 'nonverbal',
    title: 'Nonverbal autism: the body checks to ask about',
    desc: 'Nonverbal or minimally verbal autism: the body checks worth asking about, including hearing, sleep EEG, folate receptor antibodies, iron and infections, when lost words are a red flag, and where to start with AAC.',
    eyebrow: 'Nonverbal and minimally verbal',
    h1: 'Some children never started talking. Some had words and lost them.',
    h1em: 'Both deserve a look at the body.',
    lede: 'Start a way to communicate now, and check the body in parallel. Words that were lost, especially after an illness, are a reason to look harder, not to wait.',
    icon: 'M10 18h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H26l-9 7v-7h-7a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4ZM16 29h4M24 29h4M32 29h4',
    calm: ['Every way of communicating counts.', 'Pointing, signs, a tablet, a letter board. Studies have not found that AAC holds speech back.'],
    telling: [
      ['Hearing', 'Fluid behind the ears can come and go with colds and muffle sound.'],
      ['Apraxia', 'A child who understands but cannot plan the mouth movements for speech.'],
      ['Seizures in sleep', 'Some children have seizure activity mostly during sleep, which a sleep EEG can show.'],
      ['Folate getting into the brain', 'Folate receptor antibodies (the FRAT test) can block it. Worth asking about when speech stalled or slipped.'],
      ['An infection-driven flare, including PANS/PANDAS', 'Words that faded with an illness, or come and go with each one.'],
      ['Low iron', 'Low iron stores affect sleep and attention, and are simple to check.'],
    ],
    red: [
      'Loss of words or skills at any age: see the doctor promptly',
      'Words that went away after an illness',
      'Staring spells, or regression with sleep changes',
      'No response to name, or to sounds, which needs a hearing test',
    ],
    track: ['Words, signs and AAC use each day', 'Sleep', 'Colds, fevers, and anyone sick at home', 'Any new treatment, and the day it started'],
    ask: [
      ['A full hearing test', 'with tympanometry for fluid'],
      ['A speech evaluation that looks for apraxia', ''],
      ['A sleep EEG', 'if words were lost, or with staring spells'],
      ['The FRAT test (folate receptor antibodies)', 'when speech stalled or slipped'],
      ['Ferritin (iron stores)', ''],
      ['A strep PCR throat swab and a Mycoplasma PCR', 'if words faded with an illness'],
    ],
    next: [
      { label: 'Interventions for non-speakers', href: 'non-speakers', note: 'The full research hub: AAC, the medical checks in order, the immune branch and leucovorin, graded by evidence' },
      { label: 'PANS & PANDAS and autism', href: 'pans-and-autism', note: 'When skills fade with infections' },
    ],
  },
  arfid: {
    slug: 'arfid',
    title: 'Autism, picky eating and ARFID: look at the body too',
    desc: 'Many autistic children eat a short list of foods. When eating narrows, or new fears appear, the body may be part of it: constipation, reflux, low zinc or iron, blood-sugar swings or an infection-driven flare. Food chaining, weekly troubleshooting and what to ask.',
    eyebrow: 'ARFID and picky eating',
    h1: 'A short list of safe foods is common.',
    h1em: 'When it narrows, look at the body too.',
    lede: 'Sensory preferences are real. But when foods drop off the list, or a fear of choking or throwing up appears, the gut, nutrients and infections can be part of the story.',
    icon: 'M12 34h40a20 20 0 0 1-40 0ZM20 26c0-6 4-6 4-12M30 26c0-6 4-6 4-12M40 26c0-6 4-6 4-12',
    calm: ['Never shame the eating.', 'Pressure tends to shrink the list. Keep safe foods safe, and add from there in small steps.'],
    telling: [
      ['Constipation', 'A full belly lowers appetite and can make eating feel bad.'],
      ['Reflux or eosinophilic esophagitis (EoE)', 'Pain with eating, eating very slowly, or food that seems to stick.'],
      ['Nausea or dental pain', 'Both can quietly narrow the list.'],
      ['Low zinc', 'Zinc affects taste and appetite.'],
      ['Low iron', 'Low iron can go with chewing non-food things (pica).'],
      ['Blood-sugar swings', 'Meltdowns after hunger, exercise or sweets can follow long gaps between meals.'],
      ['An infection-driven flare, including PANS/PANDAS', 'Eating that narrowed fast, or a new fear of choking, vomiting or contamination.'],
    ],
    red: [
      'Weight loss, or dropping off the growth curve',
      'Foods dropping off the list quickly',
      'A sudden fear of choking or throwing up',
      'Signs of dehydration, or refusing to drink',
    ],
    track: ['Foods eaten each day', 'Bowel movements', 'Meltdowns, and how long since the last meal', 'Colds, fevers, and anyone sick at home'],
    ask: [
      ['A review of the growth chart', ''],
      ['A constipation check', ''],
      ['Whether reflux or EoE could be part of it', 'and a GI referral if so'],
      ['Ferritin, zinc, vitamin D and B12', ''],
      ['A strep PCR throat swab and a Mycoplasma PCR', 'if eating narrowed suddenly'],
      ['A feeding therapist', 'who works alongside looking at the body'],
    ],
    extra: {
      eyebrow: 'What families work on',
      h: 'Small steps, checked every week.',
      items: [
        ['Food chaining', 'Move from a safe food in small steps: the same food in a new shape, then a new brand, then a close cousin.'],
        ['Weekly troubleshooting', 'The list moves. Check in each week on what was gained or lost, rather than writing one plan and waiting.'],
        ['Protein at each meal and snack', 'Protein steadies blood sugar, and the body uses it to make glutathione, one of its main detox tools.'],
        ['Steady blood sugar', 'Pair carbs with protein or fat, and don’t let hunger build for long stretches.'],
        ['Treat constipation', 'A comfortable belly is often the first step to a wider list.'],
      ],
    },
    next: [
      { label: 'Plan B for ARFID', href: conditionHref('arfid'), note: 'When eating suddenly narrows: what to track, which tests, what to bring to the doctor' },
      { label: 'Sudden food refusal and fear of choking', href: '/sudden-food-refusal-arfid-pans.html', note: 'The guide to PANS and ARFID' },
    ],
  },
}
