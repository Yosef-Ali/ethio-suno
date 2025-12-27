'use client';
import { useState, useRef } from 'react';
import { Music, Disc, Zap, Loader2, Play, Pause, Volume2 } from 'lucide-react';
import { STYLE_FUSIONS, buildEthiopianPrompt, QuickPrompts } from '@/lib/prompt-builder';

interface GeneratedAudio {
  content: string;
  mimeType: string;
  durationMs: number;
}

export default function Home() {
  const [selectedFusion, setSelectedFusion] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedAudio, setGeneratedAudio] = useState<GeneratedAudio | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleSelectFusion = (fusionId: string) => {
    setSelectedFusion(fusionId);
    const prompt = buildEthiopianPrompt({ styleFusion: fusionId });
    setGeneratedPrompt(prompt.prompt);
    setError(null);
    setGeneratedAudio(null);
  };

  const handleGenerate = async () => {
    if (!selectedFusion) return;
    
    setIsGenerating(true);
    setError(null);
    setGeneratedAudio(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          config: {},
          styleFusionId: selectedFusion,
          durationSeconds: 15,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Generation failed');
      }

      setGeneratedAudio(data.audio);
      
      // Auto-play the generated audio
      if (data.audio) {
        const audioUrl = `data:${data.audio.mimeType};base64,${data.audio.content}`;
        if (audioRef.current) {
          audioRef.current.src = audioUrl;
          audioRef.current.play();
          setIsPlaying(true);
        }
      }
    } catch (err) {
      console.error('Generation error:', err);
      setError(err instanceof Error ? err.message : 'Failed to generate music');
    } finally {
      setIsGenerating(false);
    }
  };

  const togglePlayback = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-ethiopian-green">🇪🇹</span> Ethio-Suno
          </h1>
          <p className="text-gray-400 text-xl">Ethiopian AI Music Generator</p>
          <p className="text-sm text-gray-500 mt-2">Powered by Google Lyria RealTime</p>
        </header>

        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Zap className="text-ethiopian-yellow" /> Quick Styles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STYLE_FUSIONS.map(fusion => (
              <button
                key={fusion.id}
                onClick={() => handleSelectFusion(fusion.id)}
                disabled={isGenerating}
                className={`p-6 rounded-xl text-left transition-all border-2 ${
                  selectedFusion === fusion.id
                    ? 'border-ethiopian-green bg-ethiopian-green/10 ethiopian-glow'
                    : 'border-dark-600 bg-dark-800 hover:border-dark-500'
                } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{fusion.name}</h3>
                  <span className="text-xs px-2 py-1 bg-dark-700 rounded">{fusion.bpm} BPM</span>
                </div>
                {fusion.nameAmharic && (
                  <p className="text-ethiopian-yellow text-sm mb-2">{fusion.nameAmharic}</p>
                )}
                <p className="text-gray-400 text-sm mb-3">{fusion.description}</p>
                <div className="flex flex-wrap gap-1">
                  {fusion.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 bg-dark-700 rounded-full text-gray-500">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  Mood: <span className="text-ethiopian-yellow">{fusion.mood}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {generatedPrompt && (
          <section className="mb-12 p-6 bg-dark-800 rounded-xl border border-dark-600">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Music className="text-ethiopian-green" /> Generated Prompt
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">{generatedPrompt}</p>
            
            {error && (
              <div className="mb-4 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
                <strong>Error:</strong> {error}
              </div>
            )}

            {generatedAudio && (
              <div className="mb-4 p-4 bg-dark-700 rounded-lg">
                <div className="flex items-center gap-4">
                  <button
                    onClick={togglePlayback}
                    className="w-12 h-12 flex items-center justify-center bg-ethiopian-green rounded-full hover:bg-ethiopian-green/80 transition"
                  >
                    {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
                  </button>
                  <div className="flex-1">
                    <p className="text-sm text-gray-300 mb-1">Generated Ethiopian Music</p>
                    <p className="text-xs text-gray-500">
                      Duration: {Math.round(generatedAudio.durationMs / 1000)}s • {generatedAudio.mimeType}
                    </p>
                  </div>
                  <Volume2 className="text-gray-500" size={20} />
                </div>
              </div>
            )}

            <audio ref={audioRef} onEnded={handleAudioEnded} className="hidden" />

            <div className="flex gap-2">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className={`px-6 py-3 bg-ethiopian-green text-white rounded-lg transition flex items-center gap-2 ${
                  isGenerating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-ethiopian-green/80'
                }`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    Generating (~15s)...
                  </>
                ) : (
                  <>
                    <Disc size={18} />
                    Generate Music ($0.06)
                  </>
                )}
              </button>
              <button 
                onClick={() => navigator.clipboard.writeText(generatedPrompt)}
                className="px-4 py-2 bg-dark-700 text-gray-300 rounded-lg hover:bg-dark-600 transition"
              >
                Copy Prompt
              </button>
            </div>
          </section>
        )}

        <footer className="text-center text-gray-500 text-sm">
          <p>🇪🇹 ኢትዮጵያ ለዘላለም ትኑር!</p>
          <p className="mt-2">Built with ❤️ for Ethiopian music and culture</p>
        </footer>
      </div>
    </main>
  );
}
