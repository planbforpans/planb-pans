// The Field Guide's line-art icons, in the homepage's tile style (64 x 40, a
// 1.4 ink line, teal-light or signal-red accents). Plain SVG markup so the same
// drawings serve /learn (React) and every article (public/field-guide/skin.js,
// via /learn/guide-data).

const A = 'stroke="var(--teal-light)"'
const R = 'fill="var(--signal)" stroke="none"'

export const ICONS = {
  // Part I: behaviors are symptoms
  brain: `<path d="M24 34 V29 C17 28 13 23 13 17 C13 9 20 4 29 4 C38 4 45 9 45 17 C45 22 42 25 42 28 V34" /><path d="M42 28 H47 L45 21" /><path d="M22 14 C25 11 29 14 27 17 C25 20 30 22 33 19 C36 16 34 12 37 11" ${A} />`,
  spark: `<path d="M2 30 H22 L26 14 L31 36 L35 6 L40 30 H62" /><circle cx="35" cy="6" r="2.2" ${R} />`,
  list: `<rect x="16" y="3" width="32" height="34" rx="1.5" /><path d="M22 12 l2.5 2.5 L29 10 M22 21 l2.5 2.5 L29 19 M22 30 l2.5 2.5 L29 28" ${A} /><path d="M33 12 H43 M33 21 H43 M33 30 H40" />`,
  pair: `<circle cx="25" cy="20" r="14" /><circle cx="39" cy="20" r="14" /><path d="M32 8.5 C35 12 35 28 32 31.5" ${A} />`,
  map: `<path d="M6 8 L22 3 L42 9 L58 4 V32 L42 37 L22 31 L6 36 Z" /><path d="M22 3 V31 M42 9 V37" /><path d="M12 24 C18 14 26 26 32 18 S44 12 50 16" ${A} stroke-dasharray="2 3" /><circle cx="50" cy="16" r="2.2" ${R} />`,
  tic: `<path d="M4 22 H14 L17 14 L20 28 L23 18 L26 22 H38 L41 12 L44 32 L47 22 H60" /><path d="M38 22 L41 12 L44 32 L47 22" ${A} />`,
  fork: `<path d="M22 4 V16 M18 4 V14 a4 4 0 0 0 8 0 V4 M22 18 V36" /><path d="M42 36 V4 C36 8 36 20 42 22" /><path d="M10 30 L54 10" stroke="var(--signal)" />`,
  hands: `<circle cx="20" cy="10" r="5" /><circle cx="44" cy="12" r="4" /><path d="M12 36 V26 a8 8 0 0 1 16 0 V36 M38 36 V27 a6 6 0 0 1 12 0 V36" /><path d="M28 27 C32 24 35 24 38 27" ${A} />`,
  drop: `<path d="M32 4 C26 14 20 20 20 27 a12 12 0 0 0 24 0 C44 20 38 14 32 4 Z" /><path d="M27 28 a5 5 0 0 0 5 5" ${A} />`,
  pencil: `<path d="M8 36 C14 30 18 34 22 28 C26 22 30 30 34 24 C38 18 40 26 44 22" ${A} /><path d="M40 30 L56 6 L60 9 L44 33 L39 35 Z M53 10 L57 13" />`,
  smile: `<circle cx="32" cy="20" r="15" /><circle cx="26" cy="16" r="1.4" fill="currentColor" /><circle cx="38" cy="16" r="1.4" fill="currentColor" /><path d="M24 23 C28 29 36 29 40 23" /><path d="M50 8 l4 -4 M52 14 h5" ${A} />`,
  hand: `<path d="M22 36 V18 a3 3 0 0 1 6 0 V8 a3 3 0 0 1 6 0 V16 a3 3 0 0 1 6 0 V20 a3 3 0 0 1 6 0 V28 C46 33 42 36 36 36 Z" /><circle cx="31" cy="25" r="1.6" ${R} />`,
  gut: `<path d="M20 6 H44 a6 6 0 0 1 0 12 H22 a5 5 0 0 0 0 10 H40 a4 4 0 0 1 0 8 H30" /><path d="M26 12 h12 M30 23 h8" ${A} />`,
  // Part II: infections and triggers
  chain: `<circle cx="11" cy="20" r="6" /><circle cx="24" cy="20" r="6" /><circle cx="37" cy="20" r="6" /><circle cx="50" cy="20" r="6" /><circle cx="50" cy="20" r="2" ${R} /><path d="M58 14 l4 -4 M58 26 l4 4" ${A} />`,
  tick: `<ellipse cx="32" cy="23" rx="10" ry="12" /><circle cx="32" cy="8" r="4" /><path d="M23 17 L12 10 M22 23 H9 M23 29 L12 36 M41 17 L52 10 M42 23 H55 M41 29 L52 36" /><path d="M28 22 h8" ${A} />`,
  worm: `<path d="M6 28 C12 16 18 16 22 24 S32 34 38 22 S50 10 56 18" /><circle cx="56" cy="18" r="2.2" ${R} /><path d="M10 34 H54" ${A} stroke-dasharray="2 3" />`,
  house: `<path d="M8 20 L32 4 L56 20 M14 16 V37 H50 V16" /><path d="M27 37 V26 H37 V37" /><circle cx="20" cy="24" r="1.6" fill="currentColor" /><circle cx="45" cy="26" r="1.4" fill="currentColor" /><circle cx="42" cy="22" r="1" fill="currentColor" /><path d="M16 31 c2 -2 4 0 6 -2 M42 32 c2 -2 4 0 6 -2" ${A} />`,
  yeast: `<circle cx="24" cy="22" r="10" /><circle cx="38" cy="14" r="6" /><circle cx="46" cy="28" r="5" /><circle cx="22" cy="20" r="2.4" ${A} />`,
  mast: `<circle cx="32" cy="20" r="14" /><circle cx="27" cy="16" r="1.6" fill="currentColor" /><circle cx="35" cy="14" r="1.6" fill="currentColor" /><circle cx="37" cy="23" r="1.6" fill="currentColor" /><circle cx="28" cy="25" r="1.6" fill="currentColor" /><path d="M48 10 l5 -3 M50 20 h6 M48 30 l5 3" stroke="var(--signal)" />`,
  stuck: `<path d="M4 30 H20 C26 30 26 12 32 12 H60" /><path d="M32 12 V36" stroke-dasharray="2 3" /><path d="M40 6 L48 6 L44 12 Z" ${R} /><path d="M4 36 H60" ${A} />`,
  // Part III: labs and testing
  flask: `<path d="M26 3 V15 L14 34 a2.5 2.5 0 0 0 2 4 H48 a2.5 2.5 0 0 0 2 -4 L38 15 V3" /><path d="M22 3 H42 M19 27 H45" /><circle cx="29" cy="32" r="1.3" fill="currentColor" /><circle cx="36" cy="30" r="1.8" fill="currentColor" />`,
  tubes: `<path d="M16 4 V32 a4 4 0 0 0 8 0 V4 M30 4 V32 a4 4 0 0 0 8 0 V4 M44 4 V32 a4 4 0 0 0 8 0 V4" /><path d="M12 4 H56" /><path d="M16 22 h8 M30 16 h8 M44 26 h8" ${A} /><circle cx="48" cy="31" r="1.6" ${R} />`,
  dna: `<path d="M22 2 C22 14 42 14 42 20 S22 26 22 38 M42 2 C42 14 22 14 22 20 S42 26 42 38" /><path d="M25 7 H39 M25 33 H39 M28 20 H36" ${A} />`,
  engine: `<circle cx="20" cy="15" r="9" /><circle cx="44" cy="15" r="9" /><circle cx="32" cy="30" r="8" /><path d="M20 15 L44 15 L32 30 Z" ${A} />`,
  doc: `<rect x="14" y="3" width="26" height="34" rx="1.5" /><path d="M19 11 H35 M19 17 H35 M19 23 H29" /><circle cx="44" cy="26" r="7" /><path d="M49 31 L56 38" />`,
  // Part IV: treatments
  pill: `<rect x="10" y="13" width="44" height="14" rx="7" /><path d="M32 13 V27" /><path d="M36 17 h12" ${A} />`,
  iv: `<path d="M22 3 H42 V22 a10 10 0 0 1 -20 0 Z" /><path d="M22 12 H42" ${A} /><path d="M32 32 V38" /><circle cx="32" cy="35" r="1.6" ${R} />`,
  leaf: `<path d="M10 34 C10 14 26 4 54 6 C54 30 38 38 10 34 Z" /><path d="M10 34 C22 24 32 18 44 14" ${A} />`,
  bubble: `<circle cx="22" cy="24" r="12" /><circle cx="42" cy="14" r="8" /><circle cx="48" cy="31" r="4" /><path d="M16 20 a6 6 0 0 1 6 -6" ${A} />`,
  magnet: `<path d="M16 4 V22 a16 16 0 0 0 32 0 V4 H40 V22 a8 8 0 0 1 -16 0 V4 Z" /><path d="M16 9 H24 M40 9 H48" stroke="var(--signal)" /><path d="M8 30 c-3 -4 -3 -10 0 -14 M56 30 c3 -4 3 -10 0 -14" ${A} />`,
  warn: `<path d="M32 4 L58 36 H6 Z" /><path d="M32 16 V26" stroke="var(--signal)" /><circle cx="32" cy="31" r="1.4" ${R} />`,
  // Part V: tracking and daily life
  pulse: `<path d="M2 30 L14 30 L18 30 L22 10 L27 36 L31 22 L35 30 L62 30" /><circle cx="22" cy="10" r="2.2" ${R} />`,
  wave: `<path d="M4 20 C10 8 16 8 22 20 S34 32 40 20 S52 8 60 20" /><path d="M4 30 C14 26 20 34 32 30 S50 26 60 30" ${A} />`,
  bowl: `<path d="M8 18 H56 C56 30 46 36 32 36 C18 36 8 30 8 18 Z" /><path d="M24 14 C24 8 30 10 30 4 M36 14 C36 8 42 10 42 4" ${A} />`,
  screen: `<rect x="20" y="3" width="24" height="34" rx="3" /><path d="M29 33 H35" /><path d="M24 22 L29 15 L34 20 L40 11" ${A} />`,
  // Part VI: research
  book: `<path d="M32 8 C24 3 14 3 6 6 V36 C14 33 24 33 32 37 C40 33 50 33 58 36 V6 C50 3 40 3 32 8 Z M32 8 V37" /><path d="M12 14 H26 M12 20 H26 M38 14 H52 M38 20 H48" ${A} />`,
  chart: `<path d="M8 4 V36 H60" /><rect x="16" y="22" width="7" height="14" /><rect x="28" y="14" width="7" height="22" /><rect x="40" y="18" width="7" height="18" /><path d="M14 20 L30 10 L44 14 L56 6" ${A} /><circle cx="56" cy="6" r="2" ${R} />`,
  quote: `<path d="M10 6 H54 a4 4 0 0 1 4 4 V24 a4 4 0 0 1 -4 4 H30 L21 35 V28 H10 a4 4 0 0 1 -4 -4 V10 a4 4 0 0 1 4 -4 Z" /><path d="M16 14 H48 M16 20 H38" ${A} />`,
} as const

export type IconName = keyof typeof ICONS

export const ICON_ATTRS = 'viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
