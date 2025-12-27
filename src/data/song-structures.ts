// Song Structure Types for Multi-Clip Generation

export type SectionType = 'intro' | 'verse' | 'chorus' | 'bridge' | 'outro' | 'instrumental' | 'solo';

export interface SongSection {
  id: string;
  type: SectionType;
  duration: 30; // Lyria 2 generates 30s clips
  intensity: number; // 0-1
  prompt: string;
  seed?: number;
  generatedAudio?: string; // base64 WAV
  status: 'pending' | 'generating' | 'complete' | 'error';
}

export interface SongBlueprint {
  id: string;
  title: string;
  totalDuration: number; // in seconds
  bpm: number;
  scale: string;
  style: string;
  instruments: string[];
  sections: SongSection[];
  basePrompt: string;
  negativePrompt: string;
  createdAt: Date;
  status: 'draft' | 'generating' | 'complete' | 'error';
}

// Pre-built song structure templates
export const SONG_TEMPLATES: Record<string, Omit<SongSection, 'id' | 'prompt' | 'status' | 'generatedAudio'>[]> = {
  'short-loop': [
    { type: 'instrumental', duration: 30, intensity: 0.7 }
  ],
  'simple-song': [
    { type: 'intro', duration: 30, intensity: 0.4 },
    { type: 'verse', duration: 30, intensity: 0.6 },
    { type: 'chorus', duration: 30, intensity: 0.9 },
    { type: 'outro', duration: 30, intensity: 0.3 }
  ],
  'full-song': [
    { type: 'intro', duration: 30, intensity: 0.4 },
    { type: 'verse', duration: 30, intensity: 0.6 },
    { type: 'chorus', duration: 30, intensity: 0.85 },
    { type: 'verse', duration: 30, intensity: 0.65 },
    { type: 'chorus', duration: 30, intensity: 0.9 },
    { type: 'bridge', duration: 30, intensity: 0.5 },
    { type: 'chorus', duration: 30, intensity: 1.0 },
    { type: 'outro', duration: 30, intensity: 0.3 }
  ],
  'ethio-jazz-suite': [
    { type: 'intro', duration: 30, intensity: 0.3 },
    { type: 'verse', duration: 30, intensity: 0.5 },
    { type: 'solo', duration: 30, intensity: 0.7 },
    { type: 'verse', duration: 30, intensity: 0.6 },
    { type: 'chorus', duration: 30, intensity: 0.85 },
    { type: 'instrumental', duration: 30, intensity: 0.75 },
    { type: 'outro', duration: 30, intensity: 0.4 }
  ],
  'tizita-ballad': [
    { type: 'intro', duration: 30, intensity: 0.25 },
    { type: 'verse', duration: 30, intensity: 0.5 },
    { type: 'verse', duration: 30, intensity: 0.6 },
    { type: 'chorus', duration: 30, intensity: 0.75 },
    { type: 'instrumental', duration: 30, intensity: 0.5 },
    { type: 'outro', duration: 30, intensity: 0.2 }
  ]
};

// Section-specific prompt modifiers
export const SECTION_PROMPTS: Record<SectionType, { prefix: string; suffix: string }> = {
  intro: {
    prefix: 'Gentle introduction, building slowly,',
    suffix: 'sparse arrangement, establishing mood'
  },
  verse: {
    prefix: 'Melodic verse section,',
    suffix: 'steady rhythm, storytelling feel'
  },
  chorus: {
    prefix: 'Powerful chorus, emotional peak,',
    suffix: 'full arrangement, memorable hook'
  },
  bridge: {
    prefix: 'Contrasting bridge section, different mood,',
    suffix: 'building tension, transitional'
  },
  outro: {
    prefix: 'Gentle fade out, concluding,',
    suffix: 'resolution, peaceful ending'
  },
  instrumental: {
    prefix: 'Instrumental break, virtuosic,',
    suffix: 'showcasing instruments'
  },
  solo: {
    prefix: 'Solo section, improvisational,',
    suffix: 'expressive, featuring lead instrument'
  }
};

// Intensity modifiers
export const INTENSITY_MODIFIERS: Record<string, string> = {
  low: 'soft, gentle, minimal, sparse',
  medium: 'moderate energy, balanced, flowing',
  high: 'energetic, powerful, full, driving',
  peak: 'maximum intensity, climactic, explosive'
};

export function getIntensityModifier(intensity: number): string {
  if (intensity < 0.3) return INTENSITY_MODIFIERS.low;
  if (intensity < 0.6) return INTENSITY_MODIFIERS.medium;
  if (intensity < 0.85) return INTENSITY_MODIFIERS.high;
  return INTENSITY_MODIFIERS.peak;
}
