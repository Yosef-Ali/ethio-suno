'use client';

import { ETHIOPIAN_INSTRUMENTS } from '@/data/ethiopian-music';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

const TYPE_ICONS = {
  string: '🎸',
  wind: '🎺',
  percussion: '🥁',
  vocal: '🎤',
};

export function InstrumentSelector() {
  const { config, setConfig } = useEthioSunoStore();
  const selectedInstruments = config.instruments || [];

  const toggleInstrument = (id: string) => {
    const current = [...selectedInstruments];
    const index = current.indexOf(id);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(id);
    }
    setConfig({ instruments: current });
  };

  const grouped = ETHIOPIAN_INSTRUMENTS.reduce((acc, inst) => {
    if (!acc[inst.type]) acc[inst.type] = [];
    acc[inst.type].push(inst);
    return acc;
  }, {} as Record<string, typeof ETHIOPIAN_INSTRUMENTS>);

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([type, instruments]) => (
        <div key={type}>
          <h4 className="text-sm text-gray-400 mb-2 flex items-center gap-2">
            <span>{TYPE_ICONS[type as keyof typeof TYPE_ICONS]}</span>
            <span className="capitalize">{type}</span>
          </h4>
          <div className="flex flex-wrap gap-2">
            {instruments.map((inst) => (
              <button
                key={inst.id}
                onClick={() => toggleInstrument(inst.id)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  selectedInstruments.includes(inst.id)
                    ? 'bg-ethiopian-yellow text-black font-medium'
                    : 'bg-dark-700 text-gray-300 hover:bg-dark-600'
                }`}
              >
                {inst.name}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
