'use client';

import { ETHIOPIAN_SCALES } from '@/data/ethiopian-music';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

const MOOD_COLORS = {
  melancholic: 'border-blue-500 bg-blue-500/10',
  joyful: 'border-ethiopian-yellow bg-ethiopian-yellow/10',
  spiritual: 'border-purple-500 bg-purple-500/10',
  nostalgic: 'border-ethiopian-green bg-ethiopian-green/10',
  celebratory: 'border-ethiopian-red bg-ethiopian-red/10',
};

export function ScaleSelector() {
  const { config, setConfig } = useEthioSunoStore();
  const selectedScale = config.scale;

  return (
    <div className="grid grid-cols-2 gap-3">
      {ETHIOPIAN_SCALES.map((scale) => (
        <button
          key={scale.id}
          onClick={() => setConfig({ scale: scale.id })}
          className={`p-4 rounded-lg border-2 transition-all text-left ${
            selectedScale === scale.id
              ? `${MOOD_COLORS[scale.mood]} border-opacity-100`
              : 'border-dark-600 hover:border-dark-500 bg-dark-700'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold">{scale.name}</span>
            {selectedScale === scale.id && (
              <span className="text-ethiopian-yellow">✓</span>
            )}
          </div>
          <span className="text-xs text-gray-400">{scale.amharicName}</span>
          <p className="text-xs text-gray-500 mt-2 line-clamp-2">
            {scale.description}
          </p>
        </button>
      ))}
    </div>
  );
}
