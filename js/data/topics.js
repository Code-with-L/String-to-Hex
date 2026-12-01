/**
 * Topic groupings shared by the interactive views (`js/ui/content.js`) and the
 * prerenderer (`scripts/prerender.mjs`).
 *
 * RapidTables-style topic pages are not one long list of every note: they
 * split the notes into named subtopics (basic terms, units, components,
 * symbols, laws, how-to, calculators, conversion) and show a Contents table
 * at the top. Keeping the grouping here means the app and the static pages
 * cannot drift apart, and adding a note to a subtopic happens in one place.
 *
 * Every `href` is a hash route, so the same item works in the SPA and in the
 * prerendered HTML.
 */

import { ARTICLES } from './reference.js';
import { TOOLS, TOOL_BY_ID } from './tools.js';
import { FAMILIES } from './units.js';
import { SYMBOL_GROUPS } from './symbols.js';
import { MATH_NOTES } from './math-notes.js';

/** The calculation notes, in the order they are taught on the topic page. */
export const CALCULATION_NOTES = [
  'resistor-value',
  'resistor-power',
  'series-parallel-resistors',
  'voltage-divider',
  'led-resistor',
  'resistor-colour-code',
  'transistor-biasing',
  'mosfet-gate-resistor',
  'diode-calculation',
  'zener-regulator',
  'capacitor-code',
  'capacitor-time-constant',
  'inductor-calculation',
  'battery-runtime',
  'op-amp-gain',
  'regulator-dissipation',
  'pcb-trace-width',
  'wire-ampacity',
  'three-phase-power',
  'power-factor-correction',
  'energy-cost',
];

/** The math calculation notes, in the order they are taught on the topic page. */
export const MATH_NOTES_ORDER = [
  'quadratic-equation',
  'percentage',
  'percent-change',
  'pythagorean-theorem',
  'slope-of-line',
  'distance-between-points',
  'circle-area-circumference',
  'area-and-volume',
  'speed-distance-time',
  'ratio-proportion',
  'compound-interest',
  'mean-median-mode',
  'standard-deviation',
  'combinations-permutations',
  'expected-value',
  'logarithm-value',
  'powers-and-roots',
  'gcf-lcm',
  'rounding-significant-figures',
];

/** The text & encoding calculation notes, in the order they are taught. */
export const ENCODING_NOTES_ORDER = [
  'text-to-hex',
  'text-to-binary',
  'text-to-base64',
  'utf8-encoding',
  'unicode-code-points',
  'ascii-values',
  'reading-hex',
  'binary-arithmetic',
  'base-conversion',
  'twos-complement',
  'byte-length',
  'url-encoding',
  'html-entities',
  'hash-functions',
  'checksum',
  'ip-address-conversion',
];

/** A link to one of the standalone reference pages (not an article or tool). */
const page = (title, href) => ({ title, href });

/** Resolve one cross-reference into a link item, or null if it does not exist. */
const lookup = {
  read: (slug) => (ARTICLES[slug] ? { title: ARTICLES[slug].title, href: `#/read/${slug}` } : null),
  tool: (id) => (TOOL_BY_ID[id] ? { title: TOOL_BY_ID[id].title, href: `#/tool/${id}` } : null),
  unit: (id) => (FAMILIES[id] ? { title: `${FAMILIES[id].title} converter`, href: `#/units/${id}` } : null),
  symbol: (id) => {
    const group = SYMBOL_GROUPS.find((g) => g.id === id);
    return group ? { title: `${group.title} symbols`, href: `#/symbols/${id}` } : null;
  },
};

/** `pick(['read','ohms-law'], ['tool','ohms-law'])` -> link items, missing ones dropped. */
const pick = (...refs) => refs.map(([kind, id]) => lookup[kind]?.(id)).filter(Boolean);

const topic = (id, title, items, blurb = '') => ({ id, title, blurb, items });

/** Calculators in a tool group, in catalogue order. */
const toolsIn = (...groups) =>
  TOOLS.filter((t) => groups.includes(t.group)).map((t) => ({ title: t.title, href: `#/tool/${t.id}` }));

/* ── electricity ───────────────────────────────────────────────────────── */

export const ELECTRICITY_TOPICS = [
  topic('el-terms', 'Basic electrical terms', pick(
    ['read', 'electrical-voltage'],
    ['read', 'electrical-current'],
    ['read', 'electrical-resistance'],
    ['read', 'dc-circuit-rules'],
    ['read', 'power-factor'],
    ['read', 'electrical-units'],
  ), 'Definitions and the relationships that follow from them.'),

  topic('el-units', 'Electrical & electronic units', pick(
    ['unit', 'voltage'],
    ['unit', 'current'],
    ['unit', 'resistance'],
    ['unit', 'power'],
    ['unit', 'energy'],
    ['unit', 'charge'],
    ['unit', 'capacitance'],
    ['unit', 'inductance'],
    ['unit', 'frequency'],
    ['read', 'electrical-units'],
  ), 'Volt, ampere, ohm, watt, joule, farad, hertz and the rest.'),

  topic('el-components', 'Electronic components', [
    ...pick(
      ['read', 'capacitor'],
      ['read', 'inductor'],
      ['read', 'electronic-components'],
      ['read', 'wire-gauge-awg'],
    ),
    ...pick(
      ['tool', 'capacitor'],
      ['tool', 'inductor'],
      ['tool', 'capacitor-code'],
      ['tool', 'resistor-color'],
      ['tool', 'led-resistor'],
      ['tool', 'battery'],
    ),
  ], 'What each part does, and calculators for choosing one.'),

  topic('el-symbols', 'Electrical & electronic symbols', [
    ...SYMBOL_GROUPS.map((g) => ({ title: `${g.title} symbols`, href: `#/symbols/${g.id}` })),
    { title: 'All circuit symbols', href: '#/symbols' },
  ], 'IEC/ANSI symbol artwork with per-file attribution.'),

  topic('el-calc', 'How to calculate', pick(
    ...CALCULATION_NOTES.map((slug) => ['read', slug]),
  ), 'Worked calculations: resistors, transistors, diodes, capacitors, batteries and more.'),

  topic('el-laws', 'Electronic circuit laws', [
    ...pick(
      ['read', 'ohms-law'],
      ['read', 'kirchhoff-laws'],
      ['read', 'coulombs-law'],
    ),
    ...pick(
      ['tool', 'ohms-law'],
      ['tool', 'kirchhoff'],
      ['tool', 'coulomb'],
      ['tool', 'voltage-divider'],
      ['tool', 'three-phase'],
      ['tool', 'power-factor'],
      ['tool', 'voltage-drop'],
    ),
  ], 'The formulas, plus a solver for each one.'),

  topic('el-howto', 'How to', pick(
    ['read', 'save-electricity'],
    ['read', 'save-energy'],
    ['read', 'kilowatt-hour'],
    ['read', 'wire-gauge-awg'],
  ), 'Practical guides rather than formulas.'),

  topic('el-calcs', 'Electrical calculations', toolsIn('electrical', 'wire'),
    'Every electrical calculator on the site, one list.'),

  topic('el-conv', 'Electrical & energy conversion', [
    ...pick(
      ['unit', 'power'],
      ['unit', 'energy'],
      ['unit', 'voltage'],
      ['unit', 'current'],
      ['unit', 'charge'],
      ['unit', 'frequency'],
    ),
    { title: 'All electrical conversion notes', href: '#/learn' },
  ], 'Convert watts, kilowatt-hours, volts, amps and hertz.'),

  topic('el-ref', 'Reference', [
    { title: 'Electrical glossary & definitions', href: '#/glossary' },
    { title: 'Reference tables (resistor colours, wire gauge)', href: '#/tables' },
    { title: 'All conversion notes', href: '#/learn' },
  ], ''),
];

/* ── math ──────────────────────────────────────────────────────────────── */

export const MATH_TOPICS = [
  topic('math-calc', 'Math calculators', toolsIn('math', 'number'),
    'Solvers and converters, one list.'),

  topic('math-howto', 'How to calculate', MATH_NOTES_ORDER.map((slug) =>
    ({ title: ARTICLES[slug]?.title ?? slug, href: `#/read/${slug}` })),
    'Worked calculations: equations, percentages, geometry, growth and statistics.'),

  topic('math-algebra', 'Algebra & functions', [
    ...pick(['read', 'algebra'], ['read', 'exponent-rules'], ['read', 'logarithms']),
    ...pick(['tool', 'quadratic'], ['tool', 'scientific'], ['tool', 'log'], ['tool', 'antilog'],
      ['tool', 'exponential-growth']),
  ]),

  topic('math-geometry', 'Geometry & trigonometry', [
    ...pick(['read', 'trigonometry']),
    ...pick(['tool', 'right-triangle'], ['tool', 'pythagorean'], ['tool', 'trig']),
  ]),

  topic('math-calculus', 'Calculus', [
    ...pick(['read', 'calculus']),
    ...pick(['tool', 'convolution']),
  ]),

  topic('math-stats', 'Statistics & probability', [
    ...pick(['read', 'probability-distributions']),
    ...pick(['tool', 'stddev'], ['tool', 'weighted-average'], ['tool', 'ppm']),
  ]),

  topic('math-numbers', 'Numbers & bases', [
    ...pick(['read', 'number-bases']),
    ...pick(['tool', 'radix-calc'], ['tool', 'roman'], ['tool', 'number-words'], ['tool', 'fraction'],
      ['tool', 'decimal-fraction'], ['tool', 'percentage'], ['tool', 'ratio'], ['tool', 'gcf-lcm'],
      ['tool', 'factorial'], ['tool', 'root'], ['tool', 'divmod'], ['tool', 'percent-error'],
      ['tool', 'complex']),
  ]),

  topic('math-angle', 'Angle conversion', angleNotes(), 'Degrees and radians, both directions.'),

  topic('math-ref', 'Reference', [
    { title: 'Math and reference tables', href: '#/tables' },
    { title: 'Math glossary terms', href: '#/glossary' },
    { title: 'All articles & formulas', href: '#/learn' },
  ]),
];

/* ── text & encoding ─────────────────────────────────────────────────── */

export const TEXT_TOPICS = [
  topic('txt-calc', 'How to calculate', ENCODING_NOTES_ORDER.map((slug) =>
    ({ title: ARTICLES[slug]?.title ?? slug, href: `#/read/${slug}` })),
    'Worked calculations: text to hex/binary/Base64, UTF-8, Unicode, ASCII, bases, encodings and hashes.'),

  topic('txt-chars', 'Characters & character sets', [
    ...pick(['read', 'ascii-encoding']),
    page('ASCII table & byte breakdown', '#/ascii'),
    page('HTML entities', '#/entities'),
    ...pick(['tool', 'case-convert'], ['tool', 'counters']),
  ], 'ASCII, Unicode, code points and the bytes a character becomes.'),

  topic('txt-bases', 'Number bases & radix', [
    ...pick(['read', 'number-bases']),
    ...pick(['read', 'how-binary-to-decimal'], ['read', 'how-decimal-to-binary'],
      ['read', 'how-decimal-to-hex'], ['read', 'how-hex-to-decimal'],
      ['read', 'how-binary-to-hex'], ['read', 'how-hex-to-binary']),
    page('Number bases calculator', '#/base'),
    ...pick(['tool', 'radix-calc'], ['tool', 'roman'], ['tool', 'number-words']),
  ], 'Binary, octal, decimal and hexadecimal, both directions.'),

  topic('txt-formats', 'Encodings & checksums', [
    page('Text ⇄ hex, binary, Base64 converter', '#/convert?from=text&to=hex'),
    page('Hex ⇄ text converter', '#/convert?from=hex&to=text'),
    ...pick(['tool', 'url'], ['tool', 'hash']),
  ], 'The formats that carry text, and the digests that prove it arrived intact.'),

  topic('txt-ref', 'Reference', [
    { title: 'Text and encoding tables', href: '#/tables' },
    { title: 'Encoding glossary terms', href: '#/glossary' },
    { title: 'All articles & formulas', href: '#/learn' },
  ]),
];

/** Conversion notes for one kicker, e.g. "Angle conversion". */
function notesFor(kicker) {
  return Object.entries(ARTICLES)
    .filter(([, a]) => a.kicker === kicker)
    .map(([slug, a]) => ({ title: a.title, href: `#/read/${slug}` }));
}

function angleNotes() {
  return notesFor('Angle conversion');
}

/* ── reference ─────────────────────────────────────────────────────────── */

/** Ordering for the conversion-note subtopics, so the page reads sensibly. */
const CONVERSION_ORDER = [
  'Length', 'Weight', 'Temperature', 'Area', 'Volume', 'Speed', 'Pressure', 'Force', 'Torque',
  'Time', 'Energy', 'Power', 'Voltage', 'Current', 'Charge', 'Resistance', 'Capacitance',
  'Inductance', 'Frequency', 'Angle', 'Data', 'Light', 'Illuminance', 'Number', 'Concentration',
];

/** Every "… conversion" kicker turned into a subtopic, in CONVERSION_ORDER. */
export const CONVERSION_TOPICS = (() => {
  const byKicker = new Map();
  for (const [slug, a] of Object.entries(ARTICLES)) {
    const kicker = a.kicker || '';
    if (!/conversion$/i.test(kicker)) continue;
    if (!byKicker.has(kicker)) byKicker.set(kicker, []);
    byKicker.get(kicker).push({ title: a.title, href: `#/read/${slug}` });
  }
  const rank = (kicker) => {
    const base = kicker.replace(/\s*conversion$/i, '');
    const i = CONVERSION_ORDER.indexOf(base);
    return i === -1 ? CONVERSION_ORDER.length : i;
  };
  return [...byKicker.keys()]
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((kicker) => topic(
      `conv-${kicker.replace(/\s*conversion$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      kicker,
      byKicker.get(kicker),
      'Worked conversion notes for this family of units.',
    ));
})();

/* ── conversion hub ────────────────────────────────────────────────────── */

/** Conversion-notes group id per unit family, for RapidTables-style family pages. */
const CONV_FAMILY = {
  length: 'conv-length', mass: 'conv-weight', temperature: 'conv-temperature',
  energy: 'conv-energy', power: 'conv-power', voltage: 'conv-voltage',
  current: 'conv-current', frequency: 'conv-frequency', angle: 'conv-angle',
};

/** Worked conversion notes for one unit family (empty when the family has no notes). */
export function familyConversionNotes(fam) {
  const id = CONV_FAMILY[fam];
  if (!id) return [];
  return CONVERSION_TOPICS.find((g) => g.id === id)?.items ?? [];
}

/** Unit families that have their own converter page, in menu order. */
export const CONVERSION_CATEGORIES = [
  { id: 'length', title: 'Length conversion' }, { id: 'mass', title: 'Weight conversion' }, { id: 'temperature', title: 'Temperature conversion' },
  { id: 'area', title: 'Area conversion' }, { id: 'volume', title: 'Volume conversion' }, { id: 'speed', title: 'Speed conversion' },
  { id: 'time', title: 'Time conversion' }, { id: 'pressure', title: 'Pressure conversion' }, { id: 'energy', title: 'Energy conversion' },
  { id: 'power', title: 'Power conversion' }, { id: 'frequency', title: 'Frequency conversion' }, { id: 'force', title: 'Force conversion' },
  { id: 'angle', title: 'Angle conversion' }, { id: 'data', title: 'Data storage conversion' }, { id: 'voltage', title: 'Voltage conversion' },
  { id: 'current', title: 'Current conversion' }, { id: 'resistance', title: 'Resistance conversion' }, { id: 'charge', title: 'Electric charge conversion' },
  { id: 'capacitance', title: 'Capacitance conversion' }, { id: 'inductance', title: 'Inductance conversion' }, { id: 'concentration', title: 'Concentration conversion' },
  { id: 'light', title: 'Light conversion' }, { id: 'illuminance', title: 'Illuminance conversion' }, { id: 'torque', title: 'Torque conversion' },
];

/**
 * Subtopics for the /conversion/ hub: the unit converters, number & text
 * conversion, then one subtopic per conversion family with its worked notes.
 */
export const CONVERSION_PAGE_TOPICS = [
  topic('cv-units', 'Unit converters', CONVERSION_CATEGORIES.map((c) => page(c.title, `#/units/${c.id}`)),
    'One converter per family, with every pair reachable.'),

  topic('cv-text', 'Number & text conversion', [
    page('Text, hex, binary, decimal, octal, Base64 converter', '#/convert'),
    page('ASCII table', '#/ascii'),
    page('Number base converter', '#/base'),
    page('Text & encoding topic', '#/text'),
    ...pick(['read', 'number-bases'], ['read', 'ascii-encoding']),
  ], 'Radix, encoding and byte-level conversion.'),

  ...CONVERSION_TOPICS,
];

export const REFERENCE_TOPICS = [
  topic('ref-electricity', 'Electricity & electronics', pick(
    ['read', 'electrical-voltage'],
    ['read', 'electrical-current'],
    ['read', 'electrical-resistance'],
    ['read', 'electrical-units'],
    ['read', 'dc-circuit-rules'],
    ['read', 'ohms-law'],
    ['read', 'kirchhoff-laws'],
    ['read', 'coulombs-law'],
    ['read', 'power-factor'],
    ['read', 'capacitor'],
    ['read', 'inductor'],
    ['read', 'electronic-components'],
    ['read', 'wire-gauge-awg'],
  ), 'Definitions, laws and component guides.'),

  topic('ref-calc', 'How to calculate', pick(
    ...CALCULATION_NOTES.map((slug) => ['read', slug]),
  ), 'Worked calculations for the values you have to design with.'),

  topic('ref-mathcalc', 'Mathematics — how to calculate', pick(
    ...MATH_NOTES_ORDER.map((slug) => ['read', slug]),
  ), 'Worked calculations: equations, percentages, geometry, growth and statistics.'),

  topic('ref-text', 'Text & encoding — how to calculate', pick(
    ...ENCODING_NOTES_ORDER.map((slug) => ['read', slug]),
  ), 'Worked calculations: hex, binary, Base64, UTF-8, ASCII and hashes.'),

  topic('ref-math', 'Math & numbers', pick(
    ['read', 'algebra'],
    ['read', 'exponent-rules'],
    ['read', 'logarithms'],
    ['read', 'trigonometry'],
    ['read', 'calculus'],
    ['read', 'probability-distributions'],
    ['read', 'number-bases'],
  ), 'Formulas and cheat sheets.'),

  topic('ref-computing', 'Computing & data', pick(
    ['read', 'number-bases'],
    ['read', 'ascii-encoding'],
    ['read', 'parts-per-million'],
  ), 'Encodings, radix and data units.'),

  topic('ref-howto', 'Everyday energy & how-to', pick(
    ['read', 'kilowatt-hour'],
    ['read', 'save-electricity'],
    ['read', 'save-energy'],
  ), 'Practical guides and day-to-day reference.'),

  ...CONVERSION_TOPICS,
];

export const TOPIC_SETS = {
  electricity: ELECTRICITY_TOPICS,
  math: MATH_TOPICS,
  text: TEXT_TOPICS,
  reference: REFERENCE_TOPICS,
};

/* ── where does an article belong? ─────────────────────────────────────── */

const TOPIC_LABELS = {
  electricity: { label: 'Electricity & Electronics', href: '#/electricity' },
  math: { label: 'Mathematics', href: '#/math' },
  text: { label: 'Text & Encoding', href: '#/text' },
  reference: { label: 'Reference', href: '#/learn' },
};

/**
 * slug -> the topic and subtopic it is filed under. Used for breadcrumbs and
 * for the "keep reading" list, so every note points at its neighbours rather
 * than at whatever happens to be first in the list.
 */
export const ARTICLE_TOPIC = (() => {
  const map = new Map();
  for (const [key, groups] of Object.entries(TOPIC_SETS)) {
    for (const g of groups) {
      for (const item of g.items) {
        const m = /^#\/read\/(.+)$/.exec(item.href);
        if (!m || map.has(m[1])) continue;
        map.set(m[1], {
          topic: key,
          groupId: g.id,
          groupTitle: g.title,
          label: TOPIC_LABELS[key].label,
          href: TOPIC_LABELS[key].href,
        });
      }
    }
  }
  return map;
})();

/** The topic an article belongs to (falls back to the reference index). */
export function articleTopic(slug) {
  return ARTICLE_TOPIC.get(slug) ?? {
    topic: 'reference',
    groupId: 'ref-misc',
    groupTitle: 'Reference',
    label: 'Reference',
    href: '#/learn',
  };
}

/** The other articles in the same subtopic, for the "keep reading" list. */
export function articleSiblings(slug, limit = 3) {
  const info = articleTopic(slug);
  const groups = TOPIC_SETS[info.topic] ?? [];
  const group = groups.find((g) => g.id === info.groupId);
  if (!group) return [];
  return group.items
    .map((i) => /^#\/read\/(.+)$/.exec(i.href)?.[1])
    .filter((s) => s && s !== slug)
    .slice(0, limit);
}
