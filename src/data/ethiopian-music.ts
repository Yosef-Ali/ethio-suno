// Ethiopian Music Constants for Lyria 2 API
// Based on Qenet modal system and traditional instruments

export interface EthiopianScale {
  id: string;
  name: string;
  amharicName: string;
  prompt: string;
  description: string;
  mood: 'melancholic' | 'joyful' | 'spiritual' | 'nostalgic' | 'celebratory';
}

export interface EthiopianInstrument {
  id: string;
  name: string;
  amharicName: string;
  type: 'string' | 'wind' | 'percussion' | 'vocal';
  prompt: string;
  negativePrompt?: string;
}

export interface EthiopianStyle {
  id: string;
  name: string;
  region?: string;
  prompt: string;
  bpmRange: [number, number];
}

export interface EthiopianArtist {
  id: string;
  name: string;
  era: string;
  prompt: string;
  genres: string[];
}

// Qenet Modal Scales
export const ETHIOPIAN_SCALES: EthiopianScale[] = [
  {
    id: 'tizita-major',
    name: 'Tizita Major',
    amharicName: 'ትዝታ ሜጀር',
    prompt: 'Ethiopian Tizita major pentatonic scale, Habesha nostalgic melody, warm and longing',
    description: 'The most beloved scale, equivalent to Western major pentatonic. Evokes nostalgia and memory.',
    mood: 'nostalgic'
  },
  {
    id: 'tizita-minor',
    name: 'Tizita Minor',
    amharicName: 'ትዝታ ማይነር',
    prompt: 'Ethiopian Tizita minor scale, deep melancholy Addis Ababa style, sorrowful beauty',
    description: 'Minor variant expressing deeper longing and melancholy.',
    mood: 'melancholic'
  },
  {
    id: 'bati-major',
    name: 'Bati Major',
    amharicName: 'ባቲ ሜጀር',
    prompt: 'Ethiopian Bati major mode, bright Gondar highlands sound, uplifting pentatonic',
    description: 'Bright and uplifting mode from the Gondar region.',
    mood: 'joyful'
  },
  {
    id: 'bati-minor',
    name: 'Bati Minor',
    amharicName: 'ባቲ ማይነር',
    prompt: 'Ethiopian Bati minor mode, somber Ethiopian Orthodox feel, contemplative',
    description: 'Contemplative mode often used in religious contexts.',
    mood: 'spiritual'
  },
  {
    id: 'ambassel',
    name: 'Ambassel',
    amharicName: 'አምባሰል',
    prompt: 'Ethiopian Ambassel scale, spiritual meditative Lalibela church music, thirdless open harmony',
    description: 'Sacred scale with unique open, unresolved quality. Used in spiritual music.',
    mood: 'spiritual'
  },
  {
    id: 'anchihoye',
    name: 'Anchihoye',
    amharicName: 'አንቺሆዬ',
    prompt: 'Ethiopian Anchihoye scale, joyful celebratory Wollo region, non-diatonic festive',
    description: 'Unique non-diatonic scale for celebrations and joy.',
    mood: 'celebratory'
  }
];

// Traditional Instruments
export const ETHIOPIAN_INSTRUMENTS: EthiopianInstrument[] = [
  {
    id: 'krar',
    name: 'Krar',
    amharicName: 'ክራር',
    type: 'string',
    prompt: 'Ethiopian Krar lyre, soft plucked acoustic bowl-lyre, Azmari traditional five-string',
    negativePrompt: 'guitar, harp, piano'
  },
  {
    id: 'krar-electric',
    name: 'Electric Krar',
    amharicName: 'ኤሌክትሪክ ክራር',
    type: 'string',
    prompt: 'Ethiopian electric Krar, distorted wah-wah Ethio-jazz lyre, funky amplified',
  },
  {
    id: 'masenqo',
    name: 'Masenqo',
    amharicName: 'ማሲንቆ',
    type: 'string',
    prompt: 'Ethiopian Masenqo one-string bowed fiddle, Azmari bet plaintive sound, horsehair bow',
    negativePrompt: 'violin, cello, viola'
  },
  {
    id: 'begena',
    name: 'Begena',
    amharicName: 'በገና',
    type: 'string',
    prompt: 'Ethiopian Begena harp, King David ten-string meditation, deep buzzing sacred lyre, spiritual drone',
    negativePrompt: 'harp, guitar'
  },
  {
    id: 'washint',
    name: 'Washint',
    amharicName: 'ዋሽንት',
    type: 'wind',
    prompt: 'Ethiopian Washint bamboo end-blown flute, shepherd pastoral melody, breathy folk',
    negativePrompt: 'recorder, pan flute, western flute'
  },
  {
    id: 'kebero',
    name: 'Kebero',
    amharicName: 'ከበሮ',
    type: 'percussion',
    prompt: 'Ethiopian Kebero double-headed conical hand drum, Orthodox church ceremonial beat, deep resonant',
    negativePrompt: 'djembe, conga, bongo'
  },
  {
    id: 'atamo',
    name: 'Atamo',
    amharicName: 'አጣሞ',
    type: 'percussion',
    prompt: 'Ethiopian Atamo small hand drum, fast rhythmic accompaniment, high-pitched',
  }
];
