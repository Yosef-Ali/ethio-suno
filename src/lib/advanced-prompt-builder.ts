// Advanced Prompt Builder with Full Artist Style Control
// Combines artists, bands, scales, instruments for precise generation

import { 
  ALL_ARTISTS, 
  ETHIOPIAN_BANDS, 
  STYLE_FUSIONS,
  getArtistById,
  getBandById,
  getStyleFusionById,
  EthiopianArtistProfile,
  EthiopianBand,
  StyleFusion
} from '@/data/artists-database';
import { ETHIOPIAN_SCALES, ETHIOPIAN_INSTRUMENTS } from '@/data/ethiopian-music';
import { SongSection, SECTION_PROMPTS, getIntensityModifier } from '@/data/song-structures';

// ═══════════════════════════════════════════════════════════════
// ADVANCED CONFIGURATION TYPES
// ═══════════════════════════════════════════════════════════════

export interface AdvancedAudioConfig {
  // Artist Style Control
  primaryArtist?: string;           // Main artist influence
  secondaryArtists?: string[];      // Additional artist flavors
  artistBlendWeights?: Record<string, number>; // 0-1 weight per artist
  
  // Band Style
  band?: string;
  
  // Pre-built Fusion
  styleFusion?: string;
  
  // Musical Parameters
  scale: string;
  secondaryScale?: string;          // For modal mixture
  instruments: string[];
  
  // Tempo & Dynamics
  bpm: number;
  intensity: number;                // 0-1
  energy: 'calm' | 'moderate' | 'energetic' | 'explosive';
  
  // Mood & Character
  mood?: string;
  era?: 'golden-era' | 'modern' | 'fusion';
  
  // Production Style
  production: 'vintage-analog' | 'clean-studio' | 'live-club' | 'modern-polished';
  
  // Custom additions
  customPrompt?: string;
  customNegative?: string;
  
  // Section (for full songs)
  section?: SongSection;
}

// ═══════════════════════════════════════════════════════════════
// CORE PROMPT BUILDING
// ═══════════════════════════════════════════════════════════════

const ETHIOPIAN_AUTHENTICITY = 
  'Authentic Ethiopian Habesha music, East African horn of Africa sound. ' +
  'NOT Arabic, NOT Egyptian, NOT Middle Eastern, NOT Indian, NOT Turkish.';

const PRODUCTION_STYLES: Record<string, string> = {
  'vintage-analog': 'Vintage 1970s analog recording, warm tape saturation, analog warmth, slight tape hiss character',
  'clean-studio': 'Professional studio recording, clean mix, balanced frequencies, high fidelity',
  'live-club': 'Live club recording atmosphere, room ambience, natural reverb, intimate venue feel',
  'modern-polished': 'Modern polished production, contemporary mixing, punchy dynamics, clear separation'
};

const ENERGY_MODIFIERS: Record<string, string> = {
  'calm': 'Calm peaceful gentle, soft dynamics, sparse arrangement, breathing space',
  'moderate': 'Moderate energy, balanced dynamics, flowing arrangement',
  'energetic': 'Energetic powerful, driving rhythm, full arrangement, momentum',
  'explosive': 'Explosive maximum energy, intense dynamics, climactic, powerful crescendo'
};


// ═══════════════════════════════════════════════════════════════
// ARTIST STYLE EXTRACTION
// ═══════════════════════════════════════════════════════════════

function extractArtistStyle(artistId: string, weight: number = 1.0): string {
  const artist = getArtistById(artistId);
  if (!artist) return '';
  
  const weightModifier = weight >= 0.8 ? 'strongly influenced by' :
                         weight >= 0.5 ? 'influenced by' :
                         weight >= 0.3 ? 'hints of' : 'subtle touch of';
  
  return `${weightModifier} ${artist.name} ${artist.signature}`;
}

function extractBandStyle(bandId: string): string {
  const band = getBandById(bandId);
  if (!band) return '';
  
  return `${band.name} style, ${band.signature}, ${band.prompt}`;
}

function buildArtistBlend(config: AdvancedAudioConfig): string {
  const parts: string[] = [];
  
  // Primary artist (full influence)
  if (config.primaryArtist) {
    const artist = getArtistById(config.primaryArtist);
    if (artist) {
      parts.push(`In the style of ${artist.name}, ${artist.prompt}`);
    }
  }
  
  // Secondary artists with weights
  if (config.secondaryArtists && config.secondaryArtists.length > 0) {
    const weights = config.artistBlendWeights || {};
    
    config.secondaryArtists.forEach(artistId => {
      const weight = weights[artistId] || 0.5;
      const styleStr = extractArtistStyle(artistId, weight);
      if (styleStr) parts.push(styleStr);
    });
  }
  
  // Band style
  if (config.band) {
    const bandStyle = extractBandStyle(config.band);
    if (bandStyle) parts.push(bandStyle);
  }
  
  return parts.join('. ');
}

// ═══════════════════════════════════════════════════════════════
// SCALE & INSTRUMENT BUILDING
// ═══════════════════════════════════════════════════════════════

function buildScalePrompt(scaleId: string, isSecondary: boolean = false): string {
  const scale = ETHIOPIAN_SCALES.find(s => s.id === scaleId);
  if (!scale) return '';
  
  if (isSecondary) {
    return `with touches of ${scale.name} (${scale.amharicName})`;
  }
  return `${scale.prompt}, ${scale.name} Ethiopian Qenet scale`;
}

function buildInstrumentPrompt(instrumentIds: string[]): string {
  const instruments = instrumentIds
    .map(id => ETHIOPIAN_INSTRUMENTS.find(i => i.id === id))
    .filter(Boolean);
  
  if (instruments.length === 0) return '';
  
  const prompts = instruments.map(i => i!.prompt);
  const names = instruments.map(i => `${i!.name} (${i!.amharicName})`);
  
  return `Featuring ${names.join(', ')}. ${prompts.join('. ')}`;
}

// ═══════════════════════════════════════════════════════════════
// MAIN ADVANCED PROMPT BUILDER
// ═══════════════════════════════════════════════════════════════

export function buildAdvancedPrompt(config: AdvancedAudioConfig): {
  prompt: string;
  negativePrompt: string;
  metadata: Record<string, any>;
} {
  const parts: string[] = [];
  const negativeParts: string[] = [
    'Arabic music', 'Egyptian music', 'Middle Eastern', 'Indian music',
    'belly dance', 'oud', 'sitar', 'tabla', 'qawwali'
  ];
  
  // 1. Check for pre-built fusion first
  if (config.styleFusion) {
    const fusion = getStyleFusionById(config.styleFusion);
    if (fusion) {
      return {
        prompt: `${ETHIOPIAN_AUTHENTICITY}. ${fusion.prompt}. ${PRODUCTION_STYLES[config.production]}. ${config.bpm} BPM.`,
        negativePrompt: fusion.negativePrompt + ', vocals, singing, lyrics',
        metadata: { fusion: fusion.name, mood: fusion.mood }
      };
    }
  }
  
  // 2. Ethiopian authenticity base
  parts.push(ETHIOPIAN_AUTHENTICITY);
  
  // 3. Artist style blend
  const artistBlend = buildArtistBlend(config);
  if (artistBlend) parts.push(artistBlend);
  
  // 4. Scale/Mode
  const scalePrompt = buildScalePrompt(config.scale);
  if (scalePrompt) parts.push(scalePrompt);
  
  if (config.secondaryScale) {
    const secondaryScalePrompt = buildScalePrompt(config.secondaryScale, true);
    if (secondaryScalePrompt) parts.push(secondaryScalePrompt);
  }
  
  // 5. Instruments
  const instrumentPrompt = buildInstrumentPrompt(config.instruments);
  if (instrumentPrompt) parts.push(instrumentPrompt);
  
  // 6. Energy & Dynamics
  parts.push(ENERGY_MODIFIERS[config.energy]);
  parts.push(`Intensity level ${Math.round(config.intensity * 100)}%`);
  
  // 7. Tempo
  parts.push(`${config.bpm} BPM tempo`);
  
  // 8. Production style
  parts.push(PRODUCTION_STYLES[config.production]);
  
  // 9. Era feel
  if (config.era) {
    const eraPrompts: Record<string, string> = {
      'golden-era': '1970s Ethiopian golden age feel, vintage Addis Ababa',
      'modern': 'Contemporary Ethiopian sound, modern production',
      'fusion': 'Traditional-modern fusion, bridging eras'
    };
    parts.push(eraPrompts[config.era]);
  }
  
  // 10. Mood
  if (config.mood) {
    parts.push(`${config.mood} mood and atmosphere`);
  }
  
  // 11. Section-specific (for full songs)
  if (config.section) {
    const sectionMod = SECTION_PROMPTS[config.section.type];
    parts.push(sectionMod.prefix);
    parts.push(getIntensityModifier(config.section.intensity));
    parts.push(sectionMod.suffix);
  }
  
  // 12. Custom additions
  if (config.customPrompt) {
    parts.push(config.customPrompt);
  }
  
  // 13. Quality suffix
  parts.push('Professional high-fidelity recording, clear balanced mix');
  
  // Build negative prompt
  negativeParts.push('vocals', 'singing', 'lyrics', 'voice', 'spoken word');
  negativeParts.push('low quality', 'distorted', 'noise', 'static', 'clipping');
  
  // Add instrument-specific negatives
  config.instruments.forEach(id => {
    const inst = ETHIOPIAN_INSTRUMENTS.find(i => i.id === id);
    if (inst?.negativePrompt) {
      negativeParts.push(inst.negativePrompt);
    }
  });
  
  if (config.customNegative) {
    negativeParts.push(config.customNegative);
  }
  
  return {
    prompt: parts.join('. '),
    negativePrompt: negativeParts.join(', '),
    metadata: {
      primaryArtist: config.primaryArtist,
      secondaryArtists: config.secondaryArtists,
      band: config.band,
      scale: config.scale,
      bpm: config.bpm,
      production: config.production
    }
  };
}


// ═══════════════════════════════════════════════════════════════
// QUICK PRESET GENERATORS
// ═══════════════════════════════════════════════════════════════

export function createTizitaWithMahmoudStyle(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'mahmoud-ahmed',
    band: 'ibex-band',
    scale: 'tizita-minor',
    secondaryScale: 'tizita-major',
    instruments: ['krar', 'masenqo', 'kebero'],
    bpm: customBpm || 82,
    intensity: 0.6,
    energy: 'moderate',
    mood: 'Nostalgic melancholic longing',
    era: 'golden-era',
    production: 'vintage-analog'
  };
}

export function createRohaBandGroove(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'mahmoud-ahmed',
    secondaryArtists: ['alemayehu-eshete'],
    artistBlendWeights: { 'alemayehu-eshete': 0.4 },
    band: 'roha-band',
    scale: 'tizita-major',
    instruments: ['krar', 'masenqo', 'kebero', 'washint'],
    bpm: customBpm || 95,
    intensity: 0.7,
    energy: 'moderate',
    mood: 'Soulful groovy nightclub',
    era: 'golden-era',
    production: 'live-club'
  };
}

export function createEthioStarsDance(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'alemayehu-eshete',
    secondaryArtists: ['getachew-kassa'],
    artistBlendWeights: { 'getachew-kassa': 0.5 },
    band: 'ethio-stars',
    scale: 'anchihoye',
    secondaryScale: 'bati-major',
    instruments: ['krar-electric', 'kebero', 'atamo'],
    bpm: customBpm || 128,
    intensity: 0.85,
    energy: 'energetic',
    mood: 'Celebratory dance party Eskista',
    era: 'golden-era',
    production: 'live-club'
  };
}

export function createWaliasHiltonFunk(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'hailu-mergia',
    secondaryArtists: ['girma-beyene', 'mulatu-astatke'],
    artistBlendWeights: { 
      'girma-beyene': 0.4,
      'mulatu-astatke': 0.3 
    },
    band: 'walias-band',
    scale: 'bati-major',
    instruments: ['krar-electric', 'kebero', 'washint'],
    bpm: customBpm || 115,
    intensity: 0.8,
    energy: 'energetic',
    mood: 'Funky sophisticated Hilton nightclub',
    era: 'golden-era',
    production: 'vintage-analog'
  };
}

export function createMulatuJazz(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'mulatu-astatke',
    band: 'walias-band',
    scale: 'bati-major',
    secondaryScale: 'tizita-major',
    instruments: ['krar-electric', 'washint', 'kebero'],
    bpm: customBpm || 100,
    intensity: 0.65,
    energy: 'moderate',
    mood: 'Cool sophisticated modal jazz',
    era: 'golden-era',
    production: 'vintage-analog',
    customPrompt: 'Vibraphone lead melody, Latin jazz influence, pentatonic improvisation'
  };
}

export function createSpiritualBegena(): AdvancedAudioConfig {
  return {
    primaryArtist: 'emahoy-tsegue-maryam',
    scale: 'ambassel',
    instruments: ['begena', 'washint'],
    bpm: 55,
    intensity: 0.25,
    energy: 'calm',
    mood: 'Sacred meditative contemplative',
    production: 'clean-studio',
    customPrompt: 'King David harp, Orthodox spiritual, peaceful serene'
  };
}

export function createTilahunBallad(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'tilahun-gessesse',
    band: 'police-orchestra',
    scale: 'tizita-minor',
    instruments: ['krar', 'masenqo', 'washint'],
    bpm: customBpm || 70,
    intensity: 0.5,
    energy: 'calm',
    mood: 'Emotional powerful ballad',
    era: 'golden-era',
    production: 'vintage-analog'
  };
}

export function createShelelaSaxPower(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'getatchew-mekurya',
    scale: 'bati-major',
    secondaryScale: 'anchihoye',
    instruments: ['kebero', 'atamo'],
    bpm: customBpm || 140,
    intensity: 0.95,
    energy: 'explosive',
    mood: 'War chant power explosive',
    era: 'golden-era',
    production: 'live-club',
    customPrompt: 'Shellela Ethiopian war chant, explosive saxophone, avant-garde power'
  };
}

export function createModernTeddyAfro(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'teddy-afro',
    scale: 'tizita-major',
    secondaryScale: 'bati-major',
    instruments: ['krar-electric', 'kebero'],
    bpm: customBpm || 108,
    intensity: 0.75,
    energy: 'energetic',
    mood: 'Anthemic patriotic uplifting',
    era: 'modern',
    production: 'modern-polished',
    customPrompt: 'Reggae Ethiopian fusion, stadium anthem, unity message'
  };
}

export function createGigiExperimental(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'gigi',
    scale: 'ambassel',
    secondaryScale: 'bati-minor',
    instruments: ['krar', 'begena', 'washint'],
    bpm: customBpm || 92,
    intensity: 0.6,
    energy: 'moderate',
    mood: 'Experimental world fusion',
    era: 'fusion',
    production: 'modern-polished',
    customPrompt: 'Contemporary world music, avant-garde Ethiopian, jazz collaboration'
  };
}

export function createAsterAwekePassion(customBpm?: number): AdvancedAudioConfig {
  return {
    primaryArtist: 'aster-aweke',
    scale: 'tizita-major',
    instruments: ['krar', 'kebero', 'masenqo'],
    bpm: customBpm || 105,
    intensity: 0.7,
    energy: 'energetic',
    mood: 'Powerful emotive passionate',
    era: 'modern',
    production: 'clean-studio'
  };
}

// ═══════════════════════════════════════════════════════════════
// CUSTOM ARTIST COMBINATION BUILDER
// ═══════════════════════════════════════════════════════════════

export function combineArtistStyles(
  primaryArtistId: string,
  secondaryArtistIds: string[],
  weights: Record<string, number>,
  scale: string,
  bpm: number
): AdvancedAudioConfig {
  const primaryArtist = getArtistById(primaryArtistId);
  
  // Auto-detect best instruments from artist profiles
  const allInstruments = new Set<string>();
  if (primaryArtist?.instruments) {
    primaryArtist.instruments.forEach(i => {
      // Map artist instruments to our instrument IDs
      if (i.includes('accordion') || i.includes('keyboard') || i.includes('organ')) {
        allInstruments.add('krar-electric');
      }
      if (i.includes('saxophone')) {
        allInstruments.add('washint');
      }
    });
  }
  
  // Add default Ethiopian instruments
  allInstruments.add('kebero');
  if (allInstruments.size < 3) {
    allInstruments.add('krar');
  }
  
  return {
    primaryArtist: primaryArtistId,
    secondaryArtists: secondaryArtistIds,
    artistBlendWeights: weights,
    scale,
    instruments: Array.from(allInstruments),
    bpm,
    intensity: 0.7,
    energy: 'moderate',
    era: primaryArtist?.era.includes('Golden') ? 'golden-era' : 'modern',
    production: primaryArtist?.era.includes('Golden') ? 'vintage-analog' : 'modern-polished'
  };
}

// ═══════════════════════════════════════════════════════════════
// PRESET REGISTRY
// ═══════════════════════════════════════════════════════════════

export const QUICK_PRESETS = {
  'tizita-mahmoud': createTizitaWithMahmoudStyle,
  'roha-groove': createRohaBandGroove,
  'ethio-stars-dance': createEthioStarsDance,
  'walias-funk': createWaliasHiltonFunk,
  'mulatu-jazz': createMulatuJazz,
  'spiritual-begena': createSpiritualBegena,
  'tilahun-ballad': createTilahunBallad,
  'shellela-sax': createShelelaSaxPower,
  'teddy-afro-anthem': createModernTeddyAfro,
  'gigi-experimental': createGigiExperimental,
  'aster-passion': createAsterAwekePassion,
} as const;

export type QuickPresetName = keyof typeof QUICK_PRESETS;

export function getQuickPreset(name: QuickPresetName, customBpm?: number): AdvancedAudioConfig {
  const presetFn = QUICK_PRESETS[name];
  return presetFn(customBpm);
}
