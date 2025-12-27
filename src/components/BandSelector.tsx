'use client';

import { ETHIOPIAN_BANDS, EthiopianBand } from '@/data/artists-database';
import { Building, Music } from 'lucide-react';

interface BandSelectorProps {
  selected: string | null;
  onChange: (bandId: string | null) => void;
}

export function BandSelector({ selected, onChange }: BandSelectorProps) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-semibold text-gray-400 flex items-center gap-2">
        <Building size={16} />
        Band Style
      </h4>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {ETHIOPIAN_BANDS.map((band) => (
          <button
            key={band.id}
            onClick={() => onChange(selected === band.id ? null : band.id)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selected === band.id
                ? 'bg-ethiopian-red/20 border-ethiopian-red'
                : 'bg-dark-700 border-dark-600 hover:border-dark-500'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{band.name}</p>
                {band.amharicName && (
                  <p className="text-xs text-gray-400">{band.amharicName}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  {band.active[0]}-{band.active[1]}
                </p>
                {band.venue && (
                  <p className="text-xs text-ethiopian-yellow mt-1">📍 {band.venue}</p>
                )}
              </div>
              {selected === band.id && (
                <span className="text-ethiopian-red">✓</span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-2 line-clamp-2">
              {band.signature}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
