'use client';

import { useState, useCallback } from 'react';
import { Plus, Trash2, Play, Download, Layers, Wand2, RefreshCw, ChevronUp, ChevronDown } from 'lucide-react';
import { useEthioSunoStore } from '@/store/ethio-suno-store';
import { getAudioEngine, StitchOptions } from '@/lib/audio-engine';
import { WaveformVisualizer } from './WaveformVisualizer';

interface TrackClip {
  id: string;
  name: string;
  audioBuffer: AudioBuffer | null;
  base64?: string;
  duration: number;
  status: 'pending' | 'generating' | 'ready' | 'error';
  prompt?: string;
}

export function MultiTrackBuilder() {
  const [tracks, setTracks] = useState<TrackClip[]>([]);
  const [masterBuffer, setMasterBuffer] = useState<AudioBuffer | null>(null);
  const [isStitching, setIsStitching] = useState(false);
  const [stitchOptions, setStitchOptions] = useState<StitchOptions>({
    crossfadeDuration: 0.5,
    normalizeVolume: true,
    targetLUFS: -14,
    fadeInDuration: 0.1,
    fadeOutDuration: 0.5,
    gapDuration: 0,
  });
  
  const { clips } = useEthioSunoStore();
  const audioEngine = typeof window !== 'undefined' ? getAudioEngine() : null;

  // Add clip from store to tracks
  const addClipFromStore = useCallback(async (clipId: string) => {
    const clip = clips.find(c => c.id === clipId);
    if (!clip || !audioEngine) return;

    try {
      const audioBuffer = await audioEngine.decodeBase64(clip.audioContent);
      
      const newTrack: TrackClip = {
        id: `track-${Date.now()}`,
        name: `Clip ${tracks.length + 1}`,
        audioBuffer,
        base64: clip.audioContent,
        duration: audioBuffer.duration,
        status: 'ready',
        prompt: clip.prompt,
      };

      setTracks(prev => [...prev, newTrack]);
    } catch (error) {
      console.error('Failed to add clip:', error);
    }
  }, [clips, audioEngine, tracks.length]);

  // Remove track
  const removeTrack = useCallback((trackId: string) => {
    setTracks(prev => prev.filter(t => t.id !== trackId));
  }, []);

  // Reorder tracks
  const moveTrack = useCallback((trackId: string, direction: 'up' | 'down') => {
    setTracks(prev => {
      const index = prev.findIndex(t => t.id === trackId);
      if (index === -1) return prev;
      
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= prev.length) return prev;

      const newTracks = [...prev];
      [newTracks[index], newTracks[newIndex]] = [newTracks[newIndex], newTracks[index]];
      return newTracks;
    });
  }, []);

  // Stitch all tracks
  const stitchTracks = useCallback(async () => {
    if (!audioEngine || tracks.length === 0) return;

    setIsStitching(true);
    try {
      const buffers = tracks
        .filter(t => t.audioBuffer)
        .map(t => t.audioBuffer!);

      if (buffers.length === 0) {
        throw new Error('No audio buffers to stitch');
      }

      // Stitch clips
      let stitched = audioEngine.stitchClips(buffers, stitchOptions);
      
      // Apply mastering
      stitched = audioEngine.master(stitched, {
        normalize: stitchOptions.normalizeVolume,
        limiter: true,
      });

      setMasterBuffer(stitched);
    } catch (error) {
      console.error('Stitching failed:', error);
    } finally {
      setIsStitching(false);
    }
  }, [audioEngine, tracks, stitchOptions]);

  // Download master
  const downloadMaster = useCallback(() => {
    if (!masterBuffer || !audioEngine) return;
    audioEngine.download(masterBuffer, `ethio-suno-master-${Date.now()}`);
  }, [masterBuffer, audioEngine]);

  // Calculate total duration
  const totalDuration = tracks.reduce((sum, t) => sum + t.duration, 0);
  const overlapTime = Math.max(0, (tracks.length - 1) * stitchOptions.crossfadeDuration);
  const finalDuration = totalDuration - overlapTime + (tracks.length - 1) * stitchOptions.gapDuration;


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Layers className="text-ethiopian-yellow" />
          Multi-Track Song Builder
        </h3>
        <div className="text-sm text-gray-400">
          {tracks.length} clips • {Math.floor(finalDuration / 60)}:{Math.floor(finalDuration % 60).toString().padStart(2, '0')}
        </div>
      </div>

      {/* Available Clips from Store */}
      {clips.length > 0 && (
        <div className="card">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Add Generated Clips</h4>
          <div className="flex flex-wrap gap-2">
            {clips.map((clip) => (
              <button
                key={clip.id}
                onClick={() => addClipFromStore(clip.id)}
                className="px-3 py-2 bg-dark-600 hover:bg-dark-500 rounded-lg text-sm flex items-center gap-2 transition-all"
              >
                <Plus size={14} />
                Add Clip
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Track List */}
      <div className="space-y-3">
        {tracks.map((track, index) => (
          <div key={track.id} className="card flex items-center gap-4">
            {/* Track Number */}
            <div className="w-8 h-8 rounded-full bg-ethiopian-green/20 flex items-center justify-center text-ethiopian-green font-bold">
              {index + 1}
            </div>

            {/* Track Info */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <input
                  type="text"
                  value={track.name}
                  onChange={(e) => setTracks(prev => prev.map(t => 
                    t.id === track.id ? { ...t, name: e.target.value } : t
                  ))}
                  className="bg-transparent font-medium focus:outline-none focus:border-b border-ethiopian-yellow"
                />
                <span className="text-xs text-gray-500">
                  {track.duration.toFixed(1)}s
                </span>
              </div>
              {track.prompt && (
                <p className="text-xs text-gray-500 truncate max-w-md">
                  {track.prompt.substring(0, 80)}...
                </p>
              )}
            </div>

            {/* Reorder Buttons */}
            <div className="flex flex-col gap-1">
              <button
                onClick={() => moveTrack(track.id, 'up')}
                disabled={index === 0}
                className="p-1 hover:bg-dark-600 rounded disabled:opacity-30"
              >
                <ChevronUp size={14} />
              </button>
              <button
                onClick={() => moveTrack(track.id, 'down')}
                disabled={index === tracks.length - 1}
                className="p-1 hover:bg-dark-600 rounded disabled:opacity-30"
              >
                <ChevronDown size={14} />
              </button>
            </div>

            {/* Remove Button */}
            <button
              onClick={() => removeTrack(track.id)}
              className="p-2 hover:bg-red-500/20 rounded-lg transition-all"
            >
              <Trash2 size={16} className="text-red-400" />
            </button>
          </div>
        ))}

        {tracks.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No tracks added. Generate clips and add them here to build your song.
          </div>
        )}
      </div>

      {/* Stitch Options */}
      {tracks.length > 1 && (
        <div className="card">
          <h4 className="text-sm font-semibold text-gray-400 mb-4">Stitch Settings</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Crossfade: {stitchOptions.crossfadeDuration}s
              </label>
              <input
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={stitchOptions.crossfadeDuration}
                onChange={(e) => setStitchOptions(prev => ({ 
                  ...prev, 
                  crossfadeDuration: parseFloat(e.target.value) 
                }))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Gap: {stitchOptions.gapDuration}s
              </label>
              <input
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={stitchOptions.gapDuration}
                onChange={(e) => setStitchOptions(prev => ({ 
                  ...prev, 
                  gapDuration: parseFloat(e.target.value) 
                }))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Fade In: {stitchOptions.fadeInDuration}s
              </label>
              <input
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={stitchOptions.fadeInDuration}
                onChange={(e) => setStitchOptions(prev => ({ 
                  ...prev, 
                  fadeInDuration: parseFloat(e.target.value) 
                }))}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">
                Fade Out: {stitchOptions.fadeOutDuration}s
              </label>
              <input
                type="range"
                min={0}
                max={2}
                step={0.1}
                value={stitchOptions.fadeOutDuration}
                onChange={(e) => setStitchOptions(prev => ({ 
                  ...prev, 
                  fadeOutDuration: parseFloat(e.target.value) 
                }))}
                className="w-full"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 mt-4">
            <label className="flex items-center gap-2 text-sm text-gray-400">
              <input
                type="checkbox"
                checked={stitchOptions.normalizeVolume}
                onChange={(e) => setStitchOptions(prev => ({ 
                  ...prev, 
                  normalizeVolume: e.target.checked 
                }))}
                className="rounded"
              />
              Normalize Volume
            </label>
          </div>
        </div>
      )}


      {/* Stitch Button */}
      {tracks.length >= 1 && (
        <button
          onClick={stitchTracks}
          disabled={isStitching}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
            isStitching
              ? 'bg-dark-600 cursor-not-allowed'
              : 'bg-gradient-to-r from-ethiopian-green via-ethiopian-yellow to-ethiopian-red hover:opacity-90'
          }`}
        >
          {isStitching ? (
            <>
              <RefreshCw className="animate-spin" size={24} />
              <span>Stitching Audio...</span>
            </>
          ) : (
            <>
              <Wand2 size={24} />
              <span>Stitch & Master ({tracks.length} clips)</span>
            </>
          )}
        </button>
      )}

      {/* Master Output */}
      {masterBuffer && (
        <div className="card border-2 border-ethiopian-green">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-bold flex items-center gap-2">
              <span className="text-ethiopian-green">✓</span>
              Master Output
            </h4>
            <button
              onClick={downloadMaster}
              className="px-4 py-2 bg-ethiopian-green hover:bg-opacity-80 rounded-lg flex items-center gap-2 transition-all"
            >
              <Download size={18} />
              Download WAV
            </button>
          </div>
          
          <WaveformVisualizer audioBuffer={masterBuffer} height={150} />
          
          <div className="mt-3 grid grid-cols-3 gap-4 text-sm text-gray-400">
            <div>
              <span className="text-gray-500">Duration:</span>{' '}
              {Math.floor(masterBuffer.duration / 60)}:{Math.floor(masterBuffer.duration % 60).toString().padStart(2, '0')}
            </div>
            <div>
              <span className="text-gray-500">Sample Rate:</span>{' '}
              {masterBuffer.sampleRate} Hz
            </div>
            <div>
              <span className="text-gray-500">Channels:</span>{' '}
              {masterBuffer.numberOfChannels}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
