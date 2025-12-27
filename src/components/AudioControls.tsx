'use client';

import { useState } from 'react';
import { Sliders, Volume2, Clock, Gauge } from 'lucide-react';

interface AudioControlsProps {
  bpm: number;
  intensity: number;
  energy: 'calm' | 'moderate' | 'energetic' | 'explosive';
  production: 'vintage-analog' | 'clean-studio' | 'live-club' | 'modern-polished';
  era: 'golden-era' | 'modern' | 'fusion';
  onBpmChange: (bpm: number) => void;
  onIntensityChange: (intensity: number) => void;
  onEnergyChange: (energy: 'calm' | 'moderate' | 'energetic' | 'explosive') => void;
  onProductionChange: (production: 'vintage-analog' | 'clean-studio' | 'live-club' | 'modern-polished') => void;
  onEraChange: (era: 'golden-era' | 'modern' | 'fusion') => void;
}

const ENERGY_OPTIONS = [
  { value: 'calm', label: '🧘 Calm', color: 'bg-blue-500' },
  { value: 'moderate', label: '🎵 Moderate', color: 'bg-ethiopian-green' },
  { value: 'energetic', label: '🔥 Energetic', color: 'bg-ethiopian-yellow' },
  { value: 'explosive', label: '⚡ Explosive', color: 'bg-ethiopian-red' },
] as const;

const PRODUCTION_OPTIONS = [
  { value: 'vintage-analog', label: '📻 Vintage Analog', desc: '1970s tape warmth' },
  { value: 'clean-studio', label: '🎙️ Clean Studio', desc: 'Professional clarity' },
  { value: 'live-club', label: '🎤 Live Club', desc: 'Nightclub atmosphere' },
  { value: 'modern-polished', label: '💿 Modern', desc: 'Contemporary polish' },
] as const;

const ERA_OPTIONS = [
  { value: 'golden-era', label: '🏆 Golden Era', desc: '1960s-1980s' },
  { value: 'modern', label: '✨ Modern', desc: '1990s-Present' },
  { value: 'fusion', label: '🔀 Fusion', desc: 'Best of both' },
] as const;

export function AudioControls({
  bpm,
  intensity,
  energy,
  production,
  era,
  onBpmChange,
  onIntensityChange,
  onEnergyChange,
  onProductionChange,
  onEraChange,
}: AudioControlsProps) {
  return (
    <div className="card space-y-6">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Sliders className="text-ethiopian-yellow" size={20} />
        Audio Controls
      </h3>

      {/* BPM Control */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Clock size={16} className="text-gray-400" />
            Tempo
          </label>
          <span className="text-ethiopian-yellow font-mono">{bpm} BPM</span>
        </div>
        <input
          type="range"
          min={40}
          max={180}
          value={bpm}
          onChange={(e) => onBpmChange(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>40 (Spiritual)</span>
          <span>90 (Tizita)</span>
          <span>120 (Funk)</span>
          <span>180 (Eskista)</span>
        </div>
      </div>

      {/* Intensity Control */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Gauge size={16} className="text-gray-400" />
            Intensity
          </label>
          <span className="text-ethiopian-yellow font-mono">{Math.round(intensity * 100)}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={intensity * 100}
          onChange={(e) => onIntensityChange(parseInt(e.target.value) / 100)}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Sparse</span>
          <span>Balanced</span>
          <span>Full</span>
          <span>Maximum</span>
        </div>
      </div>

      {/* Energy Level */}
      <div>
        <label className="text-sm font-medium mb-2 block">Energy Level</label>
        <div className="grid grid-cols-4 gap-2">
          {ENERGY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onEnergyChange(opt.value)}
              className={`px-3 py-2 rounded-lg text-sm transition-all ${
                energy === opt.value
                  ? `${opt.color} text-white`
                  : 'bg-dark-700 hover:bg-dark-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>


      {/* Production Style */}
      <div>
        <label className="text-sm font-medium mb-2 block">Production Style</label>
        <div className="grid grid-cols-2 gap-2">
          {PRODUCTION_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onProductionChange(opt.value)}
              className={`px-3 py-2 rounded-lg text-left transition-all ${
                production === opt.value
                  ? 'bg-ethiopian-green/20 border-ethiopian-green border-2'
                  : 'bg-dark-700 hover:bg-dark-600 border-2 border-dark-600'
              }`}
            >
              <span className="font-medium text-sm">{opt.label}</span>
              <p className="text-xs text-gray-500">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Era Feel */}
      <div>
        <label className="text-sm font-medium mb-2 block">Era Feel</label>
        <div className="grid grid-cols-3 gap-2">
          {ERA_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onEraChange(opt.value)}
              className={`px-3 py-2 rounded-lg transition-all ${
                era === opt.value
                  ? 'bg-ethiopian-yellow/20 border-ethiopian-yellow border-2'
                  : 'bg-dark-700 hover:bg-dark-600 border-2 border-dark-600'
              }`}
            >
              <span className="font-medium text-sm">{opt.label}</span>
              <p className="text-xs text-gray-500">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
