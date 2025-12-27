'use client';

import { QUICK_PRESETS, QuickPresetName, getQuickPreset } from '@/lib/advanced-prompt-builder';
import { Sparkles, Zap } from 'lucide-react';

interface QuickStylePresetsProps {
  onSelect: (preset: ReturnType<typeof getQuickPreset>) => void;
}

const PRESET_INFO: Record<QuickPresetName, { name: string; emoji: string; description: string }> = {
  'tizita-mahmoud': {
    name: 'Tizita × Mahmoud Ahmed',
    emoji: '💔',
    description: 'Deep soulful Tizita in the style of the master'
  },
  'roha-groove': {
    name: 'Roha Band Groove',
    emoji: '🎷',
    description: 'Soulful nightclub sound from the golden era'
  },
  'ethio-stars-dance': {
    name: 'Ethio Stars Dance',
    emoji: '💃',
    description: 'High-energy Eskista dance party'
  },
  'walias-funk': {
    name: 'Walias Hilton Funk',
    emoji: '🎹',
    description: 'Polyrhythmic funk from the legendary Hilton residency'
  },
  'mulatu-jazz': {
    name: 'Mulatu Ethio-Jazz',
    emoji: '🎺',
    description: 'Cool vibraphone-led modal jazz fusion'
  },
  'spiritual-begena': {
    name: 'Spiritual Begena',
    emoji: '🙏',
    description: 'Sacred meditative King David harp'
  },
  'tilahun-ballad': {
    name: 'Tilahun Ballad',
    emoji: '👑',
    description: 'Emotional powerful ballad from The Voice'
  },
  'shellela-sax': {
    name: 'Shellela Sax Power',
    emoji: '⚔️',
    description: 'Explosive war chant saxophone'
  },
  'teddy-afro-anthem': {
    name: 'Teddy Afro Anthem',
    emoji: '🇪🇹',
    description: 'Modern patriotic reggae-Ethiopian fusion'
  },
  'gigi-experimental': {
    name: 'Gigi Experimental',
    emoji: '🌍',
    description: 'Avant-garde world music fusion'
  },
  'aster-passion': {
    name: 'Aster Aweke Passion',
    emoji: '🔥',
    description: 'Powerful emotive world music'
  },
};

export function QuickStylePresets({ onSelect }: QuickStylePresetsProps) {
  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Zap className="text-ethiopian-yellow" size={20} />
        Quick Style Presets
      </h3>
      <p className="text-sm text-gray-400 mb-4">
        One-click artist + band + scale combinations
      </p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {(Object.keys(PRESET_INFO) as QuickPresetName[]).map((presetKey) => {
          const info = PRESET_INFO[presetKey];
          return (
            <button
              key={presetKey}
              onClick={() => onSelect(getQuickPreset(presetKey))}
              className="p-4 bg-dark-700 hover:bg-dark-600 rounded-lg text-left transition-all border border-dark-600 hover:border-ethiopian-yellow group"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{info.emoji}</span>
                <span className="font-semibold text-sm group-hover:text-ethiopian-yellow transition-colors">
                  {info.name}
                </span>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2">
                {info.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
