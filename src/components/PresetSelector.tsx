'use client';

import { QuickPrompts } from '@/lib/prompt-builder';
import { useEthioSunoStore } from '@/store/ethio-suno-store';
import { Wand2 } from 'lucide-react';

type PresetName = keyof typeof QuickPrompts;

const PRESET_LABELS: Record<PresetName, { name: string; emoji: string }> = {
  'mahmoudTizita': { name: 'Mahmoud Tizita', emoji: '🎷' },
  'mulatuJazz': { name: 'Mulatu Jazz', emoji: '🎺' },
  'hailuFunk': { name: 'Hailu Funk', emoji: '🎹' },
  'tilahunBallad': { name: 'Tilahun Ballad', emoji: '💔' },
  'getatchewShellela': { name: 'Shellela War Chant', emoji: '🎺' },
  'spiritual': { name: 'Spiritual Begena', emoji: '🙏' },
  'celebratory': { name: 'Celebratory Eskista', emoji: '💃' },
};

export function PresetSelector() {
  const { setConfig } = useEthioSunoStore();

  const applyPreset = (presetName: PresetName) => {
    const result = QuickPrompts[presetName]();
    setConfig({
      scale: result.metadata.scales[0],
      instruments: result.metadata.instruments,
      bpm: result.metadata.bpm,
      customPrompt: result.prompt,
    });
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Wand2 size={20} className="text-ethiopian-yellow" />
        Quick Presets
      </h3>
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESET_LABELS).map(([key, { name, emoji }]) => (
          <button
            key={key}
            onClick={() => applyPreset(key as PresetName)}
            className="px-4 py-2 bg-dark-700 hover:bg-dark-600 rounded-lg text-sm transition-all flex items-center gap-2"
          >
            <span>{emoji}</span>
            <span>{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
