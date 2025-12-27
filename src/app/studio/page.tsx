'use client';

import { useState } from 'react';
import { 
  Music, 
  Sparkles, 
  Wand2, 
  Download, 
  Loader2,
  ChevronRight,
  Users,
  Building,
  Sliders,
  Play,
  Eye
} from 'lucide-react';
import { AdvancedArtistSelector } from '@/components/AdvancedArtistSelector';
import { BandSelector } from '@/components/BandSelector';
import { QuickStylePresets } from '@/components/QuickStylePresets';
import { AudioControls } from '@/components/AudioControls';
import { ScaleSelector } from '@/components/ScaleSelector';
import { InstrumentSelector } from '@/components/InstrumentSelector';
import { AudioPlayer } from '@/components/AudioPlayer';
import { 
  AdvancedAudioConfig, 
  buildAdvancedPrompt,
} from '@/lib/advanced-prompt-builder';
import { ALL_ARTISTS, ETHIOPIAN_BANDS } from '@/data/artists-database';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

interface GeneratedClip {
  id: string;
  audioContent: string;
  mimeType: string;
  prompt: string;
  seed?: number;
}

export default function AdvancedStudioPage() {
  // Artist selection state
  const [primaryArtist, setPrimaryArtist] = useState<string | null>('mahmoud-ahmed');
  const [secondaryArtists, setSecondaryArtists] = useState<string[]>([]);
  const [artistWeights, setArtistWeights] = useState<Record<string, number>>({});
  const [selectedBand, setSelectedBand] = useState<string | null>('roha-band');
  
  // Musical parameters from store
  const { config, setConfig } = useEthioSunoStore();
  const [bpm, setBpm] = useState(85);
  const [intensity, setIntensity] = useState(0.65);
  const [energy, setEnergy] = useState<'calm' | 'moderate' | 'energetic' | 'explosive'>('moderate');
  const [production, setProduction] = useState<'vintage-analog' | 'clean-studio' | 'live-club' | 'modern-polished'>('vintage-analog');
  const [era, setEra] = useState<'golden-era' | 'modern' | 'fusion'>('golden-era');
  const [customPrompt, setCustomPrompt] = useState('');
  
  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedClips, setGeneratedClips] = useState<GeneratedClip[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentPrompt, setCurrentPrompt] = useState<string>('');
  
  // Active tab
  const [activeSection, setActiveSection] = useState<'presets' | 'artists' | 'bands' | 'controls'>('presets');

  // Apply quick preset
  const applyPreset = (preset: AdvancedAudioConfig) => {
    if (preset.primaryArtist) setPrimaryArtist(preset.primaryArtist);
    if (preset.secondaryArtists) setSecondaryArtists(preset.secondaryArtists);
    if (preset.artistBlendWeights) setArtistWeights(preset.artistBlendWeights);
    if (preset.band) setSelectedBand(preset.band);
    if (preset.scale) setConfig({ scale: preset.scale });
    if (preset.instruments) setConfig({ instruments: preset.instruments });
    if (preset.bpm) setBpm(preset.bpm);
    if (preset.intensity !== undefined) setIntensity(preset.intensity);
    if (preset.energy) setEnergy(preset.energy);
    if (preset.production) setProduction(preset.production);
    if (preset.era) setEra(preset.era);
    if (preset.customPrompt) setCustomPrompt(preset.customPrompt);
  };

  // Build current config
  const buildConfig = (): AdvancedAudioConfig => ({
    primaryArtist: primaryArtist || undefined,
    secondaryArtists: secondaryArtists.length > 0 ? secondaryArtists : undefined,
    artistBlendWeights: Object.keys(artistWeights).length > 0 ? artistWeights : undefined,
    band: selectedBand || undefined,
    scale: config.scale || 'tizita-minor',
    instruments: config.instruments || ['krar', 'kebero'],
    bpm,
    intensity,
    energy,
    production,
    era,
    customPrompt: customPrompt || undefined,
  });

  // Preview prompt
  const previewPrompt = () => {
    const cfg = buildConfig();
    const result = buildAdvancedPrompt(cfg);
    setCurrentPrompt(result.prompt);
  };


  // Generate music
  const handleGenerate = async () => {
    setError(null);
    setIsGenerating(true);
    
    try {
      const cfg = buildConfig();
      const { prompt, negativePrompt, metadata } = buildAdvancedPrompt(cfg);
      setCurrentPrompt(prompt);
      
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          config: {
            ...config,
            customPrompt: prompt,
          },
          durationSeconds: 15,
        }),
      });
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'Generation failed');
      }
      
      // Handle new single-audio response format
      if (data.audio) {
        const clip: GeneratedClip = {
          id: `clip-${Date.now()}`,
          audioContent: data.audio.content,
          mimeType: data.audio.mimeType,
          prompt,
        };
        setGeneratedClips(prev => [clip, ...prev]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setIsGenerating(false);
    }
  };

  // Get current selection summary
  const getSelectionSummary = () => {
    const parts: string[] = [];
    
    if (primaryArtist) {
      const artist = ALL_ARTISTS.find(a => a.id === primaryArtist);
      if (artist) parts.push(artist.name);
    }
    
    if (selectedBand) {
      const band = ETHIOPIAN_BANDS.find(b => b.id === selectedBand);
      if (band) parts.push(band.name);
    }
    
    if (config.scale) {
      parts.push(config.scale.replace(/-/g, ' '));
    }
    
    return parts.join(' × ') || 'No selection';
  };

  return (
    <main className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">
          <span className="ethiopian-gradient">🎛️ Advanced Studio</span>
        </h1>
        <p className="text-gray-400">
          Full control over Ethiopian artist styles, bands, and audio parameters
        </p>
      </header>

      {/* Current Selection Summary */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="bg-dark-800 rounded-xl p-4 border border-dark-600">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-gray-400">Current Style:</span>
              <p className="text-lg font-semibold text-ethiopian-yellow">
                {getSelectionSummary()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">{bpm} BPM</span>
              <span className="text-gray-600">•</span>
              <span className="text-sm text-gray-400 capitalize">{energy}</span>
              <span className="text-gray-600">•</span>
              <span className="text-sm text-gray-400 capitalize">{era.replace('-', ' ')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'presets', label: 'Quick Presets', icon: Sparkles },
            { id: 'artists', label: 'Artists', icon: Users },
            { id: 'bands', label: 'Bands', icon: Building },
            { id: 'controls', label: 'Audio Controls', icon: Sliders },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                activeSection === id
                  ? 'bg-ethiopian-green text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {label}
            </button>
          ))}
        </div>


        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Presets */}
            {activeSection === 'presets' && (
              <QuickStylePresets onSelect={applyPreset} />
            )}

            {/* Artist Selection */}
            {activeSection === 'artists' && (
              <AdvancedArtistSelector />
            )}

            {/* Band Selection */}
            {activeSection === 'bands' && (
              <div className="card">
                <BandSelector
                  selected={selectedBand}
                  onChange={setSelectedBand}
                />
              </div>
            )}

            {/* Audio Controls */}
            {activeSection === 'controls' && (
              <AudioControls
                bpm={bpm}
                intensity={intensity}
                energy={energy}
                production={production}
                era={era}
                onBpmChange={setBpm}
                onIntensityChange={setIntensity}
                onEnergyChange={setEnergy}
                onProductionChange={setProduction}
                onEraChange={setEra}
              />
            )}

            {/* Scale & Instruments (Always visible) */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Scale (Qenet)</h3>
                <ScaleSelector />
              </div>
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Instruments</h3>
                <InstrumentSelector />
              </div>
            </div>

            {/* Custom Prompt */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Custom Additions</h3>
              <textarea
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder="Add custom details... (e.g., 'melancholic sunset vibe, modal interchange')"
                className="w-full h-24 bg-dark-700 rounded-lg p-4 text-white placeholder-gray-500 resize-none border border-dark-600 focus:border-ethiopian-yellow focus:outline-none"
              />
            </div>
          </div>

          {/* Right Sidebar - Generate & Results */}
          <div className="space-y-6">
            {/* Generate Button */}
            <div className="card">
              <button
                onClick={previewPrompt}
                className="w-full mb-4 py-2 px-4 bg-dark-600 hover:bg-dark-500 rounded-lg flex items-center justify-center gap-2 text-sm"
              >
                <Eye size={16} />
                Preview Prompt
              </button>
              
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
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Play size={24} />
                    <span>Generate Music</span>
                  </>
                )}
              </button>
              
              {error && (
                <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}
              
              <p className="text-center text-xs text-gray-500 mt-3">
                30-second clip • $0.06
              </p>
            </div>


            {/* Prompt Preview */}
            {currentPrompt && (
              <div className="card">
                <h4 className="text-sm font-semibold text-gray-400 mb-2">Generated Prompt:</h4>
                <p className="text-xs text-gray-300 leading-relaxed max-h-48 overflow-y-auto">
                  {currentPrompt}
                </p>
              </div>
            )}

            {/* Generated Clips */}
            {generatedClips.length > 0 && (
              <div className="card">
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Music className="text-ethiopian-yellow" size={20} />
                  Generated ({generatedClips.length})
                </h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generatedClips.map((clip) => (
                    <AudioPlayer key={clip.id} clip={clip} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-dark-700">
        <div className="flex justify-between items-center">
          <a 
            href="/" 
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
          >
            ← Back to Simple Mode
          </a>
          <div className="text-sm text-gray-500">
            Powered by Google Lyria 2 • Ethiopian Music AI
          </div>
        </div>
      </div>
    </main>
  );
}
