'use client';

import { useState } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { useEthioSunoStore } from '@/store/ethio-suno-store';
import { SONG_TEMPLATES, SectionType } from '@/data/song-structures';

const SECTION_COLORS: Record<SectionType, string> = {
  intro: 'bg-blue-500',
  verse: 'bg-ethiopian-green',
  chorus: 'bg-ethiopian-yellow',
  bridge: 'bg-purple-500',
  outro: 'bg-gray-500',
  instrumental: 'bg-orange-500',
  solo: 'bg-pink-500',
};

const SECTION_LABELS: Record<SectionType, string> = {
  intro: 'Intro',
  verse: 'Verse',
  chorus: 'Chorus',
  bridge: 'Bridge',
  outro: 'Outro',
  instrumental: 'Instrumental',
  solo: 'Solo',
};

export function SongStructureEditor() {
  const { blueprint, createBlueprintFromTemplate, updateSection } = useEthioSunoStore();
  const [songTitle, setSongTitle] = useState('Untitled Ethiopian Song');

  const templates = Object.keys(SONG_TEMPLATES);

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Song Structure</h3>

      {/* Song Title */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">Song Title</label>
        <input
          type="text"
          value={songTitle}
          onChange={(e) => setSongTitle(e.target.value)}
          className="w-full px-4 py-2 bg-dark-700 rounded-lg border border-dark-600 focus:border-ethiopian-yellow focus:outline-none"
          placeholder="Enter song title..."
        />
      </div>

      {/* Template Selection */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">Choose Template</label>
        <div className="flex flex-wrap gap-2">
          {templates.map((template) => (
            <button
              key={template}
              onClick={() => createBlueprintFromTemplate(template, songTitle)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                blueprint?.id.includes(template)
                  ? 'bg-ethiopian-green text-white'
                  : 'bg-dark-700 hover:bg-dark-600'
              }`}
            >
              {template.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Section Timeline */}
      {blueprint && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">
              Total: {blueprint.totalDuration}s ({Math.floor(blueprint.totalDuration / 60)}:{(blueprint.totalDuration % 60).toString().padStart(2, '0')})
            </span>
            <span className="text-sm text-gray-500">
              Est. Cost: ${((blueprint.sections.length * 0.06)).toFixed(2)}
            </span>
          </div>

          {/* Visual Timeline */}
          <div className="flex gap-1 h-16 rounded-lg overflow-hidden">
            {blueprint.sections.map((section, index) => (
              <div
                key={section.id}
                className={`flex-1 ${SECTION_COLORS[section.type]} flex items-center justify-center relative group cursor-pointer transition-all hover:opacity-80`}
                style={{ opacity: 0.5 + section.intensity * 0.5 }}
              >
                <span className="text-xs font-bold text-white drop-shadow">
                  {SECTION_LABELS[section.type]}
                </span>
                <span className="absolute bottom-1 text-[10px] text-white/70">
                  30s
                </span>
              </div>
            ))}
          </div>

          {/* Section Details */}
          <div className="space-y-3 mt-4">
            {blueprint.sections.map((section, index) => (
              <div
                key={section.id}
                className="flex items-center gap-4 p-3 bg-dark-700 rounded-lg"
              >
                <div className={`w-3 h-3 rounded-full ${SECTION_COLORS[section.type]}`} />
                <span className="font-medium w-24">{SECTION_LABELS[section.type]}</span>
                
                {/* Intensity Slider */}
                <div className="flex-1">
                  <label className="text-xs text-gray-500">Intensity</label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={section.intensity * 100}
                    onChange={(e) => updateSection(section.id, { intensity: parseInt(e.target.value) / 100 })}
                    className="w-full"
                  />
                </div>

                {/* Status */}
                <div className="w-24 text-right">
                  {section.status === 'complete' ? (
                    <span className="text-ethiopian-green text-sm">✓ Done</span>
                  ) : section.status === 'generating' ? (
                    <span className="text-ethiopian-yellow text-sm animate-pulse">Generating...</span>
                  ) : section.status === 'error' ? (
                    <span className="text-red-500 text-sm">Error</span>
                  ) : (
                    <span className="text-gray-500 text-sm">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!blueprint && (
        <div className="text-center py-8 text-gray-500">
          Select a template above to start building your song
        </div>
      )}
    </div>
  );
}
