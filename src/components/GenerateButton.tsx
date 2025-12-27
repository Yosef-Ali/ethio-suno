'use client';

import { useState } from 'react';
import { Loader2, Music, Sparkles } from 'lucide-react';
import { useEthioSunoStore } from '@/store/ethio-suno-store';
import { GenerateRequest, GenerateResponse } from '@/app/api/generate/route';

interface GenerateButtonProps {
  mode: 'quick' | 'full';
}

export function GenerateButton({ mode }: GenerateButtonProps) {
  const { config, isGenerating, setGenerating, addClip, blueprint } = useEthioSunoStore();
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setError(null);
    setGenerating(true);

    try {
      if (mode === 'quick') {
        await generateQuick();
      } else {
        await generateFullSong();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  const generateQuick = async () => {
    const request: GenerateRequest = {
      config,
      durationSeconds: 15,
    };

    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });

    const data: GenerateResponse = await response.json();

    if (!data.success) {
      throw new Error(data.error || 'Generation failed');
    }

    // Handle new single-audio response format
    if (data.audio) {
      addClip({
        id: `clip-${Date.now()}`,
        audioContent: data.audio.content,
        mimeType: data.audio.mimeType,
        prompt: data.prompt,
      });
    }
  };

  const generateFullSong = async () => {
    if (!blueprint) {
      throw new Error('Please create a song structure first');
    }

    // Generate each section sequentially
    for (let i = 0; i < blueprint.sections.length; i++) {
      setGenerating(true, i);
      
      const section = blueprint.sections[i];
      const request: GenerateRequest = {
        config: {
          ...config,
          sectionType: section.type as any,
          intensity: section.intensity,
        },
        durationSeconds: 15,
      };

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      const data: GenerateResponse = await response.json();

      if (!data.success) {
        throw new Error(`Failed to generate ${section.type}: ${data.error}`);
      }

      // Handle new single-audio response format
      if (data.audio) {
        addClip({
          id: `${section.id}-${Date.now()}`,
          audioContent: data.audio.content,
          mimeType: data.audio.mimeType,
          prompt: data.prompt,
        });
      }
    }
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
          isGenerating
            ? 'bg-dark-600 cursor-not-allowed'
            : 'bg-gradient-to-r from-ethiopian-green via-ethiopian-yellow to-ethiopian-red hover:opacity-90'
        }`}
      >
        {isGenerating ? (
          <>
            <Loader2 className="animate-spin" size={24} />
            <span>Generating Ethiopian Music...</span>
          </>
        ) : (
          <>
            {mode === 'quick' ? <Sparkles size={24} /> : <Music size={24} />}
            <span>
              {mode === 'quick' ? 'Generate 30s Clip' : 'Generate Full Song'}
            </span>
          </>
        )}
      </button>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <p className="text-center text-xs text-gray-500">
        {mode === 'quick' 
          ? 'Each generation creates a 30-second instrumental clip'
          : 'Full songs are generated section by section'
        }
        {' • $0.06 per 30s'}
      </p>
    </div>
  );
}
