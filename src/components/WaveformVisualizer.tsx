'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Download, RotateCcw, Volume2, VolumeX, Scissors, Layers } from 'lucide-react';
import { getAudioEngine } from '@/lib/audio-engine';

interface WaveformVisualizerProps {
  audioBuffer: AudioBuffer | null;
  onTimeUpdate?: (time: number) => void;
  onSelectionChange?: (start: number, end: number) => void;
  showControls?: boolean;
  height?: number;
}

export function WaveformVisualizer({
  audioBuffer,
  onTimeUpdate,
  onSelectionChange,
  showControls = true,
  height = 120,
}: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const animationRef = useRef<number>(0);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [selection, setSelection] = useState<{ start: number; end: number } | null>(null);
  const [waveformData, setWaveformData] = useState<Float32Array | null>(null);

  const audioEngine = typeof window !== 'undefined' ? getAudioEngine() : null;

  // Generate waveform data when buffer changes
  useEffect(() => {
    if (!audioBuffer || !audioEngine) return;
    
    setDuration(audioBuffer.duration);
    const data = audioEngine.getWaveformData(audioBuffer, 400);
    setWaveformData(data);
  }, [audioBuffer, audioEngine]);

  // Draw waveform
  useEffect(() => {
    if (!canvasRef.current || !waveformData) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const centerY = rect.height / 2;
    const barWidth = width / waveformData.length;
    const maxHeight = rect.height * 0.8;

    // Clear
    ctx.fillStyle = '#1a1a24';
    ctx.fillRect(0, 0, width, rect.height);

    // Draw selection
    if (selection) {
      const startX = (selection.start / duration) * width;
      const endX = (selection.end / duration) * width;
      ctx.fillStyle = 'rgba(7, 137, 48, 0.2)';
      ctx.fillRect(startX, 0, endX - startX, rect.height);
    }

    // Draw waveform
    const playedSamples = Math.floor((currentTime / duration) * waveformData.length);

    for (let i = 0; i < waveformData.length; i++) {
      const x = i * barWidth;
      const barHeight = waveformData[i] * maxHeight;

      // Color based on played/unplayed
      if (i < playedSamples) {
        ctx.fillStyle = '#078930'; // Ethiopian green
      } else {
        ctx.fillStyle = '#4a4a5a';
      }

      // Draw bar (centered)
      ctx.fillRect(x, centerY - barHeight / 2, barWidth - 1, barHeight);
    }

    // Draw playhead
    const playheadX = (currentTime / duration) * width;
    ctx.strokeStyle = '#FCDD09'; // Ethiopian yellow
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(playheadX, 0);
    ctx.lineTo(playheadX, rect.height);
    ctx.stroke();

  }, [waveformData, currentTime, duration, selection]);


  // Handle canvas click for seeking
  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || !duration) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const clickTime = (x / rect.width) * duration;
    
    setCurrentTime(clickTime);
    onTimeUpdate?.(clickTime);

    // If playing, restart from new position
    if (isPlaying && audioBuffer && audioEngine) {
      sourceRef.current?.stop();
      sourceRef.current = audioEngine.play(audioBuffer, clickTime);
    }
  }, [duration, isPlaying, audioBuffer, audioEngine, onTimeUpdate]);

  // Play/Pause
  const togglePlay = useCallback(async () => {
    if (!audioBuffer || !audioEngine) return;

    await audioEngine.resume();

    if (isPlaying) {
      sourceRef.current?.stop();
      setIsPlaying(false);
      cancelAnimationFrame(animationRef.current);
    } else {
      const startTime = currentTime >= duration ? 0 : currentTime;
      sourceRef.current = audioEngine.play(audioBuffer, startTime);
      setIsPlaying(true);

      const startTimeStamp = performance.now();
      const animate = () => {
        const elapsed = (performance.now() - startTimeStamp) / 1000;
        const newTime = startTime + elapsed;
        
        if (newTime >= duration) {
          setCurrentTime(duration);
          setIsPlaying(false);
          return;
        }

        setCurrentTime(newTime);
        onTimeUpdate?.(newTime);
        animationRef.current = requestAnimationFrame(animate);
      };

      animationRef.current = requestAnimationFrame(animate);
    }
  }, [audioBuffer, audioEngine, isPlaying, currentTime, duration, onTimeUpdate]);

  // Stop
  const stop = useCallback(() => {
    sourceRef.current?.stop();
    setIsPlaying(false);
    setCurrentTime(0);
    cancelAnimationFrame(animationRef.current);
  }, []);

  // Volume control
  const handleVolumeChange = useCallback((value: number) => {
    setVolume(value);
    setIsMuted(value === 0);
    audioEngine?.setVolume(value);
  }, [audioEngine]);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (isMuted) {
      audioEngine?.setVolume(volume);
      setIsMuted(false);
    } else {
      audioEngine?.setVolume(0);
      setIsMuted(true);
    }
  }, [isMuted, volume, audioEngine]);

  // Download
  const handleDownload = useCallback(() => {
    if (!audioBuffer || !audioEngine) return;
    audioEngine.download(audioBuffer, `ethio-suno-${Date.now()}`);
  }, [audioBuffer, audioEngine]);

  // Format time
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // Cleanup
  useEffect(() => {
    return () => {
      sourceRef.current?.stop();
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  if (!audioBuffer) {
    return (
      <div 
        className="bg-dark-700 rounded-lg flex items-center justify-center text-gray-500"
        style={{ height }}
      >
        No audio loaded
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-3">
      {/* Waveform Canvas */}
      <div className="relative rounded-lg overflow-hidden" style={{ height }}>
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-pointer"
          onClick={handleCanvasClick}
        />
      </div>

      {showControls && (
        <>
          {/* Time Display */}
          <div className="flex justify-between text-sm font-mono text-gray-400">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-ethiopian-green flex items-center justify-center hover:bg-opacity-80 transition-all"
            >
              {isPlaying ? (
                <Pause size={20} className="text-white" />
              ) : (
                <Play size={20} className="text-white ml-1" />
              )}
            </button>

            {/* Stop/Reset */}
            <button
              onClick={stop}
              className="p-2 rounded-lg bg-dark-600 hover:bg-dark-500 transition-all"
            >
              <RotateCcw size={18} className="text-gray-400" />
            </button>

            {/* Volume */}
            <div className="flex items-center gap-2 flex-1">
              <button onClick={toggleMute} className="p-1">
                {isMuted ? (
                  <VolumeX size={18} className="text-gray-500" />
                ) : (
                  <Volume2 size={18} className="text-gray-400" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-24"
              />
            </div>

            {/* Download */}
            <button
              onClick={handleDownload}
              className="p-2 rounded-lg bg-dark-600 hover:bg-dark-500 transition-all"
              title="Download WAV"
            >
              <Download size={18} className="text-gray-400" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
