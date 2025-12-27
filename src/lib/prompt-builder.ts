import { ALL_ARTISTS, ETHIOPIAN_BANDS, getArtistById, getBandById } from '../data/artists-complete';
import { STYLE_FUSIONS, getStyleFusionById, mixStyles } from '../data/style-fusions';

export const ETHIOPIAN_SCALES = {
  'tizita-major': { name: 'Tizita Major', amharic: 'ትዝታ ሜጀር', prompt: 'Ethiopian Tizita major pentatonic scale, warm nostalgic', mood: 'nostalgic' },
  'tizita-minor': { name: 'Tizita Minor', amharic: 'ትዝታ ማይነር', prompt: 'Ethiopian Tizita minor scale, deep melancholy', mood: 'melancholic' },
  'bati-major': { name: 'Bati Major', amharic: 'ባቲ ሜጀር', prompt: 'Ethiopian Bati major mode, bright uplifting', mood: 'joyful' },
  'bati-minor': { name: 'Bati Minor', amharic: 'ባቲ ማይነር', prompt: 'Ethiopian Bati minor mode, contemplative spiritual', mood: 'spiritual' },
  'ambassel': { name: 'Ambassel', amharic: 'አምባሰል', prompt: 'Ethiopian Ambassel scale, spiritual meditative thirdless', mood: 'sacred' },
  'anchihoye': { name: 'Anchihoye', amharic: 'አንቺሆዬ', prompt: 'Ethiopian Anchihoye scale, joyful celebratory', mood: 'celebratory' }
} as const;

export const ETHIOPIAN_INSTRUMENTS = {
  'krar': { name: 'Krar', amharic: 'ክራር', type: 'string', prompt: 'Ethiopian Krar lyre, soft plucked bowl-lyre, Azmari traditional', negative: 'guitar, harp' },
  'krar-electric': { name: 'Electric Krar', amharic: 'ኤሌክትሪክ ክራር', type: 'string', prompt: 'Ethiopian electric Krar, distorted wah-wah Ethio-jazz lyre', negative: '' },
  'masenqo': { name: 'Masenqo', amharic: 'ማሲንቆ', type: 'string', prompt: 'Ethiopian Masenqo one-string bowed fiddle, Azmari bet plaintive', negative: 'violin, cello' },
  'begena': { name: 'Begena', amharic: 'በገና', type: 'string', prompt: 'Ethiopian Begena harp, King David ten-string meditation, sacred drone', negative: 'harp' },
  'washint': { name: 'Washint', amharic: 'ዋሽንት', type: 'wind', prompt: 'Ethiopian Washint bamboo flute, shepherd pastoral melody', negative: 'recorder' },
  'kebero': { name: 'Kebero', amharic: 'ከበሮ', type: 'percussion', prompt: 'Ethiopian Kebero double-headed drum, Orthodox ceremonial', negative: 'djembe, conga' },
  'atamo': { name: 'Atamo', amharic: 'አጣሞ', type: 'percussion', prompt: 'Ethiopian Atamo small hand drum, fast rhythmic', negative: '' },
  'vibraphone': { name: 'Vibraphone', type: 'modern', prompt: 'Vibraphone Ethio-jazz lead, Mulatu Astatke style', negative: '' },
  'organ': { name: 'Hammond Organ', type: 'modern', prompt: 'Hammond organ Ethio-funk, Hailu Mergia style', negative: '' },
  'saxophone': { name: 'Saxophone', type: 'modern', prompt: 'Ethiopian jazz saxophone, Getatchew Mekurya style', negative: '' }
} as const;

export interface PromptConfig {
  primaryArtist?: string; secondaryArtists?: string[]; band?: string;
  scale?: string; scales?: string[]; instruments?: string[];
  bpm?: number; intensity?: number;
  era?: 'golden-era' | 'modern' | 'contemporary' | 'traditional';
  mood?: string; sectionType?: 'intro' | 'verse' | 'chorus' | 'bridge' | 'outro' | 'solo';
  customPrompt?: string; customNegative?: string; styleFusion?: string;
}

export interface GeneratedPrompt {
  prompt: string; negativePrompt: string;
  metadata: { artists: string[]; band?: string; scales: string[]; instruments: string[]; bpm: number; intensity: number; mood: string; estimatedCost: number; };
}

const BASE_NEGATIVE = ['Arabic music', 'Egyptian music', 'Middle Eastern', 'Indian music', 'vocals', 'singing', 'lyrics', 'low quality'];

export function buildEthiopianPrompt(config: PromptConfig): GeneratedPrompt {
  if (config.styleFusion) {
    const fusion = getStyleFusionById(config.styleFusion);
    if (fusion) return { prompt: fusion.prompt + (config.customPrompt ? '. ' + config.customPrompt : ''), negativePrompt: fusion.negativePrompt, metadata: { artists: fusion.artists, band: fusion.bands?.[0], scales: fusion.scales, instruments: fusion.instruments, bpm: fusion.bpm, intensity: fusion.intensity, mood: fusion.mood, estimatedCost: 0.06 } };
  }

  const promptParts: string[] = ['Ethiopian Habesha music, East African authentic sound'];
  const negativeParts: string[] = [...BASE_NEGATIVE];
  const artistNames: string[] = [], usedScales: string[] = [], usedInstruments: string[] = [];
  let dominantMood = config.mood || 'Authentic Ethiopian';

  if (config.primaryArtist) { const artist = getArtistById(config.primaryArtist); if (artist) { promptParts.push(artist.prompt); artistNames.push(artist.name); dominantMood = artist.mood; usedScales.push(...artist.scales); if (artist.negativePrompt) negativeParts.push(artist.negativePrompt); } }
  if (config.secondaryArtists) config.secondaryArtists.forEach(id => { const artist = getArtistById(id); if (artist) { promptParts.push(`${artist.name} influence, ${artist.signature}`); artistNames.push(artist.name); } });
  if (config.band) { const band = getBandById(config.band); if (band) promptParts.push(band.prompt); }

  const scales = config.scales || (config.scale ? [config.scale] : []);
  scales.forEach(scaleId => { const scale = ETHIOPIAN_SCALES[scaleId as keyof typeof ETHIOPIAN_SCALES]; if (scale) { promptParts.push(scale.prompt); usedScales.push(scaleId); } });

  if (config.instruments) config.instruments.forEach(instId => { const inst = ETHIOPIAN_INSTRUMENTS[instId as keyof typeof ETHIOPIAN_INSTRUMENTS]; if (inst) { promptParts.push(inst.prompt); usedInstruments.push(instId); if (inst.negative) negativeParts.push(inst.negative); } });

  const bpm = config.bpm || 95, intensity = config.intensity ?? 0.6;
  promptParts.push(`${bpm} BPM tempo`);
  promptParts.push(intensity < 0.3 ? 'soft, gentle, sparse' : intensity < 0.6 ? 'moderate, balanced' : intensity < 0.85 ? 'energetic, powerful' : 'explosive, maximum intensity');

  const sectionPrompts: Record<string, string> = { intro: 'Gentle introduction, building slowly', verse: 'Melodic verse section, steady rhythm', chorus: 'Powerful chorus, emotional peak', bridge: 'Contrasting bridge, transitional', outro: 'Gentle fade out, peaceful ending', solo: 'Solo section, improvisational' };
  if (config.sectionType && sectionPrompts[config.sectionType]) promptParts.push(sectionPrompts[config.sectionType]);

  if (config.customPrompt) promptParts.push(config.customPrompt);
  promptParts.push('Professional studio recording, high fidelity, clear mix');
  if (config.customNegative) negativeParts.push(config.customNegative);

  return { prompt: promptParts.join('. '), negativePrompt: Array.from(new Set(negativeParts)).join(', '), metadata: { artists: artistNames, band: config.band, scales: Array.from(new Set(usedScales)), instruments: usedInstruments, bpm, intensity, mood: dominantMood, estimatedCost: 0.06 } };
}

export const QuickPrompts = {
  mahmoudTizita: () => buildEthiopianPrompt({ primaryArtist: 'mahmoud-ahmed', scale: 'tizita-minor', instruments: ['krar', 'masenqo', 'kebero'], bpm: 85, intensity: 0.5 }),
  mulatuJazz: () => buildEthiopianPrompt({ primaryArtist: 'mulatu-astatke', band: 'walias-band', scales: ['bati-major', 'tizita-major'], instruments: ['vibraphone', 'krar-electric'], bpm: 105, intensity: 0.7 }),
  hailuFunk: () => buildEthiopianPrompt({ primaryArtist: 'hailu-mergia', band: 'walias-band', scale: 'bati-major', instruments: ['organ', 'kebero'], bpm: 120, intensity: 0.85 }),
  tilahunBallad: () => buildEthiopianPrompt({ primaryArtist: 'tilahun-gessesse', scale: 'tizita-major', instruments: ['krar', 'washint'], bpm: 75, intensity: 0.5 }),
  getatchewShellela: () => buildEthiopianPrompt({ primaryArtist: 'getatchew-mekurya', scale: 'anchihoye', instruments: ['saxophone', 'kebero'], bpm: 140, intensity: 1.0 }),
  spiritual: () => buildEthiopianPrompt({ scale: 'ambassel', instruments: ['begena', 'washint'], bpm: 55, intensity: 0.2, customPrompt: 'sacred contemplative' }),
  celebratory: () => buildEthiopianPrompt({ scale: 'anchihoye', instruments: ['kebero', 'atamo', 'krar-electric'], bpm: 130, intensity: 0.9, customPrompt: 'Eskista dance celebration' })
};

export { ALL_ARTISTS, ETHIOPIAN_BANDS, STYLE_FUSIONS, getArtistById, getBandById, getStyleFusionById, mixStyles };
