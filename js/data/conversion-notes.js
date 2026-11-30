/**
 * Additional worked conversion notes.
 *
 * Kickers end in "conversion", so these are picked up automatically into
 * the matching conv-* subtopic on /conversion/ and /learn/, no manual
 * filing needed. They fill the sparse Voltage and Current families.
 */

export const CONVERSION_NOTES = {
  // ── voltage ──
  'millivolt-to-volt': {
    title: 'millivolt to volt',
    kicker: 'Voltage conversion',
    summary: 'Convert millivolt (mV) to volt (V).',
    blocks: [
      { k: 'definition', t: 'A millivolt is one thousandth of a volt. "milli-" means ×10⁻³, so converting to volts divides by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'V = mV ÷ 1000', note: 'Move the decimal point three places left.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 mV = 0.001 V' },
      { k: 'formula', eq: '150 mV = 0.15 V' },
      { k: 'formula', eq: '3500 mV = 3.5 V' },
      { k: 'callout', icon: 'info', t: 'Multimeters, sensors and op-amp outputs are often specified in millivolts; divide by 1000 before comparing with a voltage-supply rating.' },
    ],
  },
  'volt-to-millivolt': {
    title: 'volt to millivolt',
    kicker: 'Voltage conversion',
    summary: 'Convert volt (V) to millivolt (mV).',
    blocks: [
      { k: 'definition', t: 'One volt is a thousand millivolts. Converting to millivolts multiplies by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'mV = V × 1000', note: 'Move the decimal point three places right.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 V = 1000 mV' },
      { k: 'formula', eq: '3.3 V = 3300 mV' },
      { k: 'formula', eq: '0.45 V = 450 mV' },
      { k: 'callout', icon: 'info', t: 'Useful for reading small signals on a display calibrated in volts — a 2 mV change is 0.002 V.' },
    ],
  },
  'microvolt-to-volt': {
    title: 'microvolt to volt',
    kicker: 'Voltage conversion',
    summary: 'Convert microvolt (µV) to volt (V).',
    blocks: [
      { k: 'definition', t: 'A microvolt is one millionth of a volt. "micro-" means ×10⁻⁶, so converting to volts divides by 1 000 000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'V = µV ÷ 1 000 000 = µV × 10⁻⁶', note: 'Move the decimal point six places left.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 µV = 0.000001 V' },
      { k: 'formula', eq: '250 µV = 0.00025 V' },
      { k: 'formula', eq: '1 000 000 µV = 1 V' },
      { k: 'callout', icon: 'info', t: 'Strain gauges and shunt sensors produce signals in microvolts; at this size you need an instrumentation amplifier, not a plain voltmeter.' },
    ],
  },
  'volt-to-microvolt': {
    title: 'volt to microvolt',
    kicker: 'Voltage conversion',
    summary: 'Convert volt (V) to microvolt (µV).',
    blocks: [
      { k: 'definition', t: 'One volt is a million microvolts. Converting to microvolts multiplies by 1 000 000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'µV = V × 1 000 000 = V × 10⁶', note: 'Move the decimal point six places right.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 V = 1 000 000 µV' },
      { k: 'formula', eq: '0.002 V = 2000 µV' },
      { k: 'formula', eq: '0.5 V = 500 000 µV' },
      { k: 'callout', icon: 'info', t: '1 µV is exactly 1 µV in scientific notation 1e-6 V; adding values in volts and then converting is safer than converting each first.' },
    ],
  },

  // ── current ──
  'microamp-to-amp': {
    title: 'microamp to amp',
    kicker: 'Current conversion',
    summary: 'Convert microamp (µA) to amp (A).',
    blocks: [
      { k: 'definition', t: 'A microamp is one millionth of an amp. Converting to amps divides by 1 000 000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'A = µA ÷ 1 000 000 = µA × 10⁻⁶', note: 'Move the decimal point six places left.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 µA = 0.000001 A' },
      { k: 'formula', eq: '500 µA = 0.0005 A' },
      { k: 'formula', eq: '1 000 000 µA = 1 A' },
      { k: 'callout', icon: 'info', t: 'Leakage currents, battery self-discharge and sensor quiescent current are specified in microamps; convert before checking against a wattage or battery-life budget.' },
    ],
  },
  'amp-to-microamp': {
    title: 'amp to microamp',
    kicker: 'Current conversion',
    summary: 'Convert amp (A) to microamp (µA).',
    blocks: [
      { k: 'definition', t: 'One amp is a million microamps. Converting to microamps multiplies by 1 000 000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'µA = A × 1 000 000 = A × 10⁶', note: 'Move the decimal point six places right.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 A = 1 000 000 µA' },
      { k: 'formula', eq: '0.001 A = 1000 µA' },
      { k: 'formula', eq: '0.02 A = 20 000 µA' },
      { k: 'callout', icon: 'info', t: 'Handy for comparing a small output current with a sensor rating quoted in microamps.' },
    ],
  },
  'kiloamp-to-amp': {
    title: 'kiloamp to amp',
    kicker: 'Current conversion',
    summary: 'Convert kiloamp (kA) to amp (A).',
    blocks: [
      { k: 'definition', t: 'A kiloamp is a thousand amps. Converting to amps multiplies by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'A = kA × 1000', note: 'Move the decimal point three places right.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 kA = 1000 A' },
      { k: 'formula', eq: '2.5 kA = 2500 A' },
      { k: 'formula', eq: '50 kA = 50 000 A' },
      { k: 'callout', icon: 'info', t: 'kA appears in short-circuit ratings and arc-flash studies; breaking capacity is quoted in kiloamps.' },
    ],
  },
  'amp-to-kiloamp': {
    title: 'amp to kiloamp',
    kicker: 'Current conversion',
    summary: 'Convert amp (A) to kiloamp (kA).',
    blocks: [
      { k: 'definition', t: 'One kiloamp is a thousand amps. Converting to kiloamps divides by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'kA = A ÷ 1000', note: 'Move the decimal point three places left.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 A = 0.001 kA' },
      { k: 'formula', eq: '2500 A = 2.5 kA' },
      { k: 'formula', eq: '10 000 A = 10 kA' },
      { k: 'callout', icon: 'info', t: 'Use kA when comparing a calculated fault current with a breaker\'s short-circuit rating.' },
    ],
  },
  'milliamp-to-microamp': {
    title: 'milliamp to microamp',
    kicker: 'Current conversion',
    summary: 'Convert milliamp (mA) to microamp (µA).',
    blocks: [
      { k: 'definition', t: 'A milliamp is a thousand microamps. Converting to microamps multiplies by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'µA = mA × 1000', note: 'Move the decimal point three places right.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 mA = 1000 µA' },
      { k: 'formula', eq: '0.02 mA = 20 µA' },
      { k: 'formula', eq: '4.5 mA = 4500 µA' },
      { k: 'callout', icon: 'info', t: 'Useful when comparing a milliamp-rated device with a microamp-rated sensor.' },
    ],
  },
  'microamp-to-milliamp': {
    title: 'microamp to milliamp',
    kicker: 'Current conversion',
    summary: 'Convert microamp (µA) to milliamp (mA).',
    blocks: [
      { k: 'definition', t: 'A microamp is one thousandth of a milliamp. Converting to milliamps divides by 1000.' },
      { k: 'h3', t: 'Conversion formula' },
      { k: 'formula', eq: 'mA = µA ÷ 1000', note: 'Move the decimal point three places left.' },
      { k: 'h3', t: 'Examples' },
      { k: 'formula', eq: '1 µA = 0.001 mA' },
      { k: 'formula', eq: '500 µA = 0.5 mA' },
      { k: 'formula', eq: '20 000 µA = 20 mA' },
      { k: 'callout', icon: 'info', t: 'Small sensor currents in microamps become readable in milliamps for a multimeter display.' },
    ],
  },
};
