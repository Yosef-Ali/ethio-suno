'use client';

import { ETHIOPIAN_STYLES } from '@/data/ethiopian-styles';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

export function StyleSelector() {
  const { config, setConfig } = useEthioSunoStore();
  const selectedStyle = config.styleFusion;

  return (
    <div className="flex flex-wrap gap-2">
      {ETHIOPIAN_STYLES.map((style) => (
        <button
          key={style.id}
          onClick={() => setConfig({ styleFusion: style.id, bpm: style.bpmRange[0] + Math.floor((style.bpmRange[1] - style.bpmRange[0]) / 2) })}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedStyle === style.id
              ? 'bg-ethiopian-green text-white'
              : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
          }`}
        >
          {style.name}
          {style.region && (
            <span className="text-xs opacity-60 ml-1">({style.region})</span>
          )}
        </button>
      ))}
    </div>
  );
}
