'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Download, RotateCcw } from 'lucide-react';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

interface AudioPlayerProps {
  clip: {
    id: string;
    audioContent: string;
    mimeType: string;
    prompt: string;
    seed?: number;
  };
}

export function AudioPlayer({ clip }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const { currentPlayingClipId, setPlayingClip } = useEthioSunoStore();

  // Create audio URL from base64
  const audioUrl = `data:${clip.mimeType};base64,${clip.audioContent}`;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setPlayingClip(null);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [setPlayingClip]);

  // Pause if another clip starts playing
  useEffect(() => {
    if (currentPlayingClipId !== clip.id && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    }
  }, [currentPlayingClipId, clip.id, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      setPlayingClip(null);
    } else {
      audio.play();
      setIsPlaying(true);
      setPlayingClip(clip.id);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = audioUrl;
    link.download = `ethio-suno-${clip.id}.wav`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="card">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />
      
      <div className="flex items-center gap-4">
        {/* Play/Pause Button */}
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

        {/* Progress & Info */}
        <div className="flex-1">
          {/* Progress Bar */}
          <div className="h-2 bg-dark-600 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-ethiopian-green to-ethiopian-yellow transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Time & Prompt */}
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">
              {formatTime((progress / 100) * duration)} / {formatTime(duration)}
            </span>
            {clip.seed && (
              <span className="text-gray-500">Seed: {clip.seed}</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleDownload}
            className="p-2 rounded-lg bg-dark-600 hover:bg-dark-500 transition-all"
            title="Download WAV"
          >
            <Download size={18} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Prompt Preview */}
      <div className="mt-3 pt-3 border-t border-dark-600">
        <p className="text-xs text-gray-500 line-clamp-2">
          {clip.prompt}
        </p>
      </div>
    </div>
  );
}
