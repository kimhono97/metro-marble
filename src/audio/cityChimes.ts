/**
 * City-specific station arrival chimes (P-011).
 * Original, short (0.45-0.75s), gentle-volume procedural Web Audio phrases inspired by each
 * city's metro soundscape — never quoting copyrighted melodies. Unlisted cities fall back to
 * the default warm 2-note chime.
 */

export interface CityChimeNote {
  wave: OscillatorType;
  /** Starting frequency in Hz */
  freq: number;
  /** Optional ending frequency for subtle pitch glide */
  endFreq?: number;
  /** Start offset in seconds from trigger time */
  offset: number;
  /** Note duration in seconds */
  duration: number;
  /** Peak gain (kept <= 0.20 so repeated turns never fatigue) */
  gain: number;
}

/** Fallback chime used for unlisted / future cities (warm 2-note marimba: D5 -> A5) */
export const DEFAULT_ARRIVE_CHIME: readonly CityChimeNote[] = [
  { wave: 'sine', freq: 587.33, offset: 0, duration: 0.18, gain: 0.16 },
  { wave: 'sine', freq: 880.0, offset: 0.11, duration: 0.26, gain: 0.18 },
];

export const CITY_ARRIVE_CHIMES: Readonly<Record<string, readonly CityChimeNote[]>> = {
  // Seoul: bright Pyeongjo pentatonic (C5-D5-E5-G5) marimba-bell lilt
  seoul: [
    { wave: 'sine', freq: 523.25, offset: 0.0, duration: 0.14, gain: 0.14 },
    { wave: 'sine', freq: 587.33, offset: 0.1, duration: 0.14, gain: 0.14 },
    { wave: 'sine', freq: 659.25, offset: 0.2, duration: 0.15, gain: 0.15 },
    { wave: 'sine', freq: 783.99, offset: 0.3, duration: 0.3, gain: 0.17 },
    { wave: 'triangle', freq: 1567.98, offset: 0.3, duration: 0.16, gain: 0.04 },
  ],

  // Tokyo: sparkling major-7th platform electric bell arpeggio (F5-A5-C6-E6)
  tokyo: [
    { wave: 'sine', freq: 698.46, offset: 0.0, duration: 0.14, gain: 0.13 },
    { wave: 'sine', freq: 880.0, offset: 0.1, duration: 0.14, gain: 0.14 },
    { wave: 'sine', freq: 1046.5, offset: 0.2, duration: 0.16, gain: 0.15 },
    { wave: 'sine', freq: 1318.51, offset: 0.31, duration: 0.34, gain: 0.16 },
    { wave: 'triangle', freq: 659.25, offset: 0.31, duration: 0.28, gain: 0.05 },
  ],

  // Beijing: calm pentatonic 3-note chime (G5-A5-D6) with soft fifth undertone
  beijing: [
    { wave: 'sine', freq: 783.99, offset: 0.0, duration: 0.16, gain: 0.14 },
    { wave: 'sine', freq: 880.0, offset: 0.14, duration: 0.16, gain: 0.15 },
    { wave: 'sine', freq: 1174.66, offset: 0.28, duration: 0.32, gain: 0.16 },
    { wave: 'sine', freq: 587.33, offset: 0.28, duration: 0.28, gain: 0.06 },
  ],

  // Moscow: warm resonant hall triad (D4-A4-D5) with soft brass-like triangle body
  moscow: [
    { wave: 'triangle', freq: 293.66, offset: 0.0, duration: 0.22, gain: 0.13 },
    { wave: 'sine', freq: 440.0, offset: 0.14, duration: 0.22, gain: 0.15 },
    { wave: 'sine', freq: 587.33, offset: 0.28, duration: 0.36, gain: 0.17 },
    { wave: 'triangle', freq: 587.33, offset: 0.28, duration: 0.24, gain: 0.05 },
  ],

  // Singapore: crisp modern 3-note digital MRT chime (E5-G#5-B5)
  singapore: [
    { wave: 'sine', freq: 659.25, offset: 0.0, duration: 0.12, gain: 0.14 },
    { wave: 'sine', freq: 830.61, offset: 0.11, duration: 0.12, gain: 0.15 },
    { wave: 'sine', freq: 987.77, offset: 0.22, duration: 0.26, gain: 0.17 },
  ],

  // London: understated 2-note descending-then-warm Tube chime (G5 -> E5 with soft octave)
  london: [
    { wave: 'triangle', freq: 783.99, offset: 0.0, duration: 0.17, gain: 0.13 },
    { wave: 'sine', freq: 783.99, offset: 0.0, duration: 0.19, gain: 0.08 },
    { wave: 'triangle', freq: 659.25, offset: 0.17, duration: 0.28, gain: 0.14 },
    { wave: 'sine', freq: 659.25, offset: 0.17, duration: 0.3, gain: 0.09 },
  ],

  // Berlin: crisp 3-tone rising S/U-Bahn electronic triad (C5-E5-G5)
  berlin: [
    { wave: 'triangle', freq: 523.25, offset: 0.0, duration: 0.12, gain: 0.13 },
    { wave: 'triangle', freq: 659.25, offset: 0.11, duration: 0.12, gain: 0.14 },
    { wave: 'triangle', freq: 783.99, offset: 0.22, duration: 0.28, gain: 0.15 },
    { wave: 'sine', freq: 783.99, offset: 0.22, duration: 0.3, gain: 0.08 },
  ],

  // Delhi: warm bell phrase with a quick grace-note ornament (D5->E5 into A5)
  delhi: [
    { wave: 'sine', freq: 587.33, endFreq: 659.25, offset: 0.0, duration: 0.09, gain: 0.12 },
    { wave: 'sine', freq: 659.25, offset: 0.08, duration: 0.18, gain: 0.15 },
    { wave: 'sine', freq: 880.0, offset: 0.24, duration: 0.34, gain: 0.17 },
    { wave: 'triangle', freq: 440.0, offset: 0.24, duration: 0.28, gain: 0.05 },
  ],

  // Madrid: warm Spanish acoustic-bell 3-note chime (E5-G#5-B5 with gentle A4 resonance)
  madrid: [
    { wave: 'triangle', freq: 659.25, offset: 0.0, duration: 0.14, gain: 0.13 },
    { wave: 'sine', freq: 830.61, offset: 0.12, duration: 0.16, gain: 0.15 },
    { wave: 'sine', freq: 987.77, offset: 0.25, duration: 0.34, gain: 0.17 },
    { wave: 'triangle', freq: 493.88, offset: 0.25, duration: 0.28, gain: 0.05 },
  ],

  // New York: bright jazz "blue note" doorbell — G5, Bb5 sliding up to B5, then D6 over a soft G4
  newyork: [
    { wave: 'triangle', freq: 783.99, offset: 0.0, duration: 0.12, gain: 0.13 },
    { wave: 'sine', freq: 932.33, endFreq: 987.77, offset: 0.11, duration: 0.15, gain: 0.15 },
    { wave: 'sine', freq: 1174.66, offset: 0.25, duration: 0.32, gain: 0.16 },
    { wave: 'triangle', freq: 392.0, offset: 0.25, duration: 0.28, gain: 0.05 },
  ],

  // Mexico City: marimba (Chiapas) tremolo on G5, then C6 and E6 over a soft C5
  mexicocity: [
    { wave: 'triangle', freq: 783.99, offset: 0.0, duration: 0.06, gain: 0.11 },
    { wave: 'triangle', freq: 783.99, offset: 0.06, duration: 0.06, gain: 0.12 },
    { wave: 'sine', freq: 1046.5, offset: 0.13, duration: 0.14, gain: 0.15 },
    { wave: 'sine', freq: 1318.51, offset: 0.26, duration: 0.32, gain: 0.16 },
    { wave: 'triangle', freq: 523.25, offset: 0.26, duration: 0.3, gain: 0.05 },
  ],
  // Bangkok: gong-circle (khong wong) pentatonic fall D6-B5-G5, the last stroke over a soft G4 gong
  bangkok: [
    { wave: 'sine', freq: 1174.66, offset: 0.0, duration: 0.13, gain: 0.13 },
    { wave: 'sine', freq: 987.77, offset: 0.12, duration: 0.14, gain: 0.14 },
    { wave: 'sine', freq: 783.99, offset: 0.25, duration: 0.36, gain: 0.16 },
    { wave: 'triangle', freq: 392.0, endFreq: 388.0, offset: 0.25, duration: 0.4, gain: 0.05 },
  ],
  // Paris: a musette turn E6-D#6-E6 lifting to A6 in waltz time, over a soft A4 reed-like hum
  paris: [
    { wave: 'triangle', freq: 1318.51, offset: 0.0, duration: 0.08, gain: 0.11 },
    { wave: 'triangle', freq: 1244.51, offset: 0.08, duration: 0.08, gain: 0.1 },
    { wave: 'triangle', freq: 1318.51, offset: 0.16, duration: 0.1, gain: 0.12 },
    { wave: 'sine', freq: 1760.0, offset: 0.28, duration: 0.34, gain: 0.15 },
    { wave: 'triangle', freq: 440.0, endFreq: 441.5, offset: 0.28, duration: 0.36, gain: 0.05 },
  ],
  // Riyadh: an oud phrase in maqam Hijaz — D5, E flat and the augmented step up to F sharp, then G5
  // over a soft D4
  riyadh: [
    { wave: 'triangle', freq: 587.33, offset: 0.0, duration: 0.09, gain: 0.12 },
    { wave: 'triangle', freq: 622.25, offset: 0.09, duration: 0.09, gain: 0.12 },
    { wave: 'sine', freq: 739.99, offset: 0.18, duration: 0.14, gain: 0.15 },
    { wave: 'sine', freq: 783.99, offset: 0.32, duration: 0.34, gain: 0.16 },
    { wave: 'triangle', freq: 293.66, offset: 0.32, duration: 0.34, gain: 0.05 },
  ],
  // Cairo: a qanun figure in maqam Kurd — D5 and the half step up to E flat, then the leap to G5,
  // over a soft D4 (Riyadh's Hijaz climbs through the augmented second instead)
  cairo: [
    { wave: 'triangle', freq: 587.33, offset: 0.0, duration: 0.1, gain: 0.12 },
    { wave: 'triangle', freq: 622.25, offset: 0.1, duration: 0.12, gain: 0.12 },
    { wave: 'sine', freq: 783.99, offset: 0.24, duration: 0.38, gain: 0.16 },
    { wave: 'triangle', freq: 293.66, offset: 0.24, duration: 0.38, gain: 0.05 },
  ],
  // Casablanca: a guembri figure in A minor pentatonic — A4, C5, D5 — after two quick qraqeb clicks,
  // over a low A3 string
  casablanca: [
    { wave: 'square', freq: 2349.32, offset: 0.0, duration: 0.025, gain: 0.03 },
    { wave: 'square', freq: 2349.32, offset: 0.07, duration: 0.025, gain: 0.03 },
    { wave: 'triangle', freq: 440.0, offset: 0.14, duration: 0.12, gain: 0.14 },
    { wave: 'triangle', freq: 523.25, offset: 0.26, duration: 0.12, gain: 0.14 },
    { wave: 'sine', freq: 587.33, offset: 0.38, duration: 0.34, gain: 0.16 },
    { wave: 'triangle', freq: 220.0, endFreq: 219.0, offset: 0.14, duration: 0.56, gain: 0.05 },
  ],
  // São Paulo: a tamborim tick, then a cavaquinho figure in G major — D5, G5 and a held B5 on the
  // offbeat — over a low B3 from the seven-string guitar
  saopaulo: [
    { wave: 'square', freq: 1760.0, offset: 0.0, duration: 0.02, gain: 0.03 },
    { wave: 'triangle', freq: 587.33, offset: 0.06, duration: 0.08, gain: 0.12 },
    { wave: 'triangle', freq: 783.99, offset: 0.16, duration: 0.1, gain: 0.13 },
    { wave: 'sine', freq: 987.77, offset: 0.3, duration: 0.34, gain: 0.15 },
    { wave: 'triangle', freq: 246.94, endFreq: 246.0, offset: 0.06, duration: 0.58, gain: 0.05 },
  ],
  // Sydney: a jig pickup in G major — D5, then B4 and G5 in the lilt of the bush band — after a
  // lagerphone jingle, over a low B3
  sydney: [
    { wave: 'square', freq: 1975.53, offset: 0.0, duration: 0.03, gain: 0.025 },
    { wave: 'triangle', freq: 587.33, offset: 0.06, duration: 0.14, gain: 0.14 },
    { wave: 'triangle', freq: 493.88, offset: 0.2, duration: 0.08, gain: 0.13 },
    { wave: 'sine', freq: 783.99, offset: 0.3, duration: 0.38, gain: 0.16 },
    { wave: 'triangle', freq: 246.94, offset: 0.06, duration: 0.6, gain: 0.05 },
  ],
  // Santiago: Andean charango & zampoña rising D-minor pentatonic chime (D5-F5-A5-D6 over D4)
  santiago: [
    { wave: 'triangle', freq: 587.33, offset: 0.0, duration: 0.12, gain: 0.13 },
    { wave: 'sine', freq: 698.46, offset: 0.1, duration: 0.12, gain: 0.14 },
    { wave: 'sine', freq: 880.0, offset: 0.2, duration: 0.14, gain: 0.15 },
    { wave: 'sine', freq: 1174.66, offset: 0.31, duration: 0.34, gain: 0.16 },
    { wave: 'triangle', freq: 293.66, offset: 0.31, duration: 0.3, gain: 0.05 },
  ],
  // Taipei: a muyu woodblock tick, then a guzheng G-major pentatonic rise — G5, A5, D6 — settling
  // on a held B5 over a low B3
  taipei: [
    { wave: 'square', freq: 1318.51, offset: 0.0, duration: 0.02, gain: 0.03 },
    { wave: 'triangle', freq: 783.99, offset: 0.05, duration: 0.1, gain: 0.13 },
    { wave: 'triangle', freq: 880.0, offset: 0.15, duration: 0.1, gain: 0.14 },
    { wave: 'sine', freq: 1174.66, offset: 0.25, duration: 0.12, gain: 0.14 },
    { wave: 'sine', freq: 987.77, offset: 0.36, duration: 0.34, gain: 0.16 },
    { wave: 'triangle', freq: 246.94, offset: 0.05, duration: 0.6, gain: 0.05 },
  ],
  // Milan: the double ding of a tram bell (E6 twice) answered by a short A-minor arpeggio (A5-C6-E6 over A4)
  milan: [
    { wave: 'triangle', freq: 1318.51, offset: 0.0, duration: 0.09, gain: 0.12 },
    { wave: 'triangle', freq: 1318.51, offset: 0.12, duration: 0.09, gain: 0.12 },
    { wave: 'sine', freq: 880.0, offset: 0.3, duration: 0.12, gain: 0.14 },
    { wave: 'sine', freq: 1046.5, offset: 0.4, duration: 0.12, gain: 0.15 },
    { wave: 'sine', freq: 1318.51, offset: 0.5, duration: 0.3, gain: 0.16 },
    { wave: 'triangle', freq: 440.0, offset: 0.5, duration: 0.3, gain: 0.05 },
  ],
};

export function getCityArriveChime(cityId?: string): readonly CityChimeNote[] {
  if (cityId && CITY_ARRIVE_CHIMES[cityId]) {
    return CITY_ARRIVE_CHIMES[cityId];
  }
  return DEFAULT_ARRIVE_CHIME;
}
