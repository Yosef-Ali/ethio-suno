// Zustand Store for Ethio-Suno State Management
import { create } from 'zustand';
import { SongBlueprint, SongSection, SONG_TEMPLATES } from '@/data/song-structures';
import { PromptConfig } from '@/lib/prompt-builder';
import { v4 as uuidv4 } from 'uuid';

interface GeneratedClip {
  id: string;
  audioContent: string;
  mimeType: string;
  prompt: string;
  seed?: number;
  createdAt: Date;
}

interface EthioSunoState {
  // Current configuration
  config: PromptConfig;
  setConfig: (config: Partial<PromptConfig>) => void;

  // Song blueprint
  blueprint: SongBlueprint | null;
  setBlueprint: (blueprint: SongBlueprint | null) => void;
  createBlueprintFromTemplate: (templateName: string, title: string) => void;
  updateSection: (sectionId: string, updates: Partial<SongSection>) => void;

  // Generated clips
  clips: GeneratedClip[];
  addClip: (clip: Omit<GeneratedClip, 'createdAt'>) => void;
  clearClips: () => void;

  // Generation state
  isGenerating: boolean;
  currentSectionIndex: number;
  setGenerating: (isGenerating: boolean, sectionIndex?: number) => void;

  // Audio playback
  currentPlayingClipId: string | null;
  setPlayingClip: (clipId: string | null) => void;
}

export const useEthioSunoStore = create<EthioSunoState>((set, get) => ({
  // Initial config
  config: {
    scale: 'tizita-major',
    styleFusion: 'ethio-jazz',
    instruments: ['krar', 'kebero'],
    bpm: 95,
  },

  setConfig: (updates) => set((state) => ({
    config: { ...state.config, ...updates }
  })),

  // Blueprint management
  blueprint: null,

  setBlueprint: (blueprint) => set({ blueprint }),

  createBlueprintFromTemplate: (templateName, title) => {
    const template = SONG_TEMPLATES[templateName];
    if (!template) return;

    const { config } = get();
    const basePrompt = ''; // Will be built per section

    const sections: SongSection[] = template.map((t) => ({
      id: uuidv4(),
      type: t.type,
      duration: t.duration,
      intensity: t.intensity,
      prompt: '',
      status: 'pending' as const,
    }));

    const blueprint: SongBlueprint = {
      id: uuidv4(),
      title,
      totalDuration: sections.length * 30,
      bpm: config.bpm || 95,
      scale: config.scale || 'tizita-major',
      style: config.styleFusion || 'ethio-jazz',
      instruments: config.instruments || [],
      sections,
      basePrompt,
      negativePrompt: '',
      createdAt: new Date(),
      status: 'draft',
    };

    set({ blueprint });
  },

  updateSection: (sectionId, updates) => set((state) => {
    if (!state.blueprint) return state;

    return {
      blueprint: {
        ...state.blueprint,
        sections: state.blueprint.sections.map((s) =>
          s.id === sectionId ? { ...s, ...updates } : s
        ),
      },
    };
  }),

  // Clips management
  clips: [],

  addClip: (clip) => set((state) => ({
    clips: [...state.clips, { ...clip, createdAt: new Date() }]
  })),

  clearClips: () => set({ clips: [] }),

  // Generation state
  isGenerating: false,
  currentSectionIndex: -1,

  setGenerating: (isGenerating, sectionIndex = -1) => set({
    isGenerating,
    currentSectionIndex: sectionIndex,
  }),

  // Playback
  currentPlayingClipId: null,
  setPlayingClip: (clipId) => set({ currentPlayingClipId: clipId }),
}));

// Selector hooks for common patterns
export const useConfig = () => useEthioSunoStore((state) => state.config);
export const useBlueprint = () => useEthioSunoStore((state) => state.blueprint);
export const useClips = () => useEthioSunoStore((state) => state.clips);
export const useIsGenerating = () => useEthioSunoStore((state) => state.isGenerating);
