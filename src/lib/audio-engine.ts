// Advanced Audio Processing Engine
// Full control over audio generation, stitching, and effects

export interface AudioClip {
  id: string;
  audioData: ArrayBuffer;
  duration: number;
  sampleRate: number;
  channels: number;
  metadata: {
    prompt: string;
    seed?: number;
    artist?: string;
    scale?: string;
    section?: string;
  };
}

export interface StitchOptions {
  crossfadeDuration: number; // seconds
  normalizeVolume: boolean;
  targetLUFS: number; // loudness target
  fadeInDuration: number;
  fadeOutDuration: number;
  gapDuration: number; // silence between clips
}

export interface MasteringOptions {
  normalize: boolean;
  targetPeak: number; // -1 to 0 dB
  compression: boolean;
  compressorThreshold: number;
  compressorRatio: number;
  limiter: boolean;
  limiterCeiling: number;
}

const DEFAULT_STITCH_OPTIONS: StitchOptions = {
  crossfadeDuration: 0.5,
  normalizeVolume: true,
  targetLUFS: -14,
  fadeInDuration: 0.1,
  fadeOutDuration: 0.5,
  gapDuration: 0,
};

const DEFAULT_MASTERING: MasteringOptions = {
  normalize: true,
  targetPeak: -0.3,
  compression: false,
  compressorThreshold: -20,
  compressorRatio: 4,
  limiter: true,
  limiterCeiling: -0.1,
};

export class AudioEngine {
  private audioContext: AudioContext;
  private masterGain: GainNode;
  private analyser: AnalyserNode;

  constructor() {
    this.audioContext = new AudioContext({ sampleRate: 48000 });
    this.masterGain = this.audioContext.createGain();
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 2048;
    
    this.masterGain.connect(this.analyser);
    this.analyser.connect(this.audioContext.destination);
  }

  get context(): AudioContext {
    return this.audioContext;
  }

  get sampleRate(): number {
    return this.audioContext.sampleRate;
  }

  // Decode base64 WAV to AudioBuffer
  async decodeBase64(base64Data: string): Promise<AudioBuffer> {
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return await this.audioContext.decodeAudioData(bytes.buffer.slice(0));
  }

  // Get waveform data for visualization
  getWaveformData(buffer: AudioBuffer, samples: number = 200): Float32Array {
    const channelData = buffer.getChannelData(0);
    const blockSize = Math.floor(channelData.length / samples);
    const waveform = new Float32Array(samples);

    for (let i = 0; i < samples; i++) {
      const start = i * blockSize;
      let sum = 0;
      for (let j = 0; j < blockSize; j++) {
        sum += Math.abs(channelData[start + j]);
      }
      waveform[i] = sum / blockSize;
    }

    return waveform;
  }

  // Get frequency spectrum for visualization
  getFrequencyData(): Uint8Array {
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    return data;
  }


  // Apply fade in/out to buffer
  applyFades(
    buffer: AudioBuffer,
    fadeIn: number = 0.1,
    fadeOut: number = 0.5
  ): AudioBuffer {
    const output = this.audioContext.createBuffer(
      buffer.numberOfChannels,
      buffer.length,
      buffer.sampleRate
    );

    const fadeInSamples = Math.floor(fadeIn * buffer.sampleRate);
    const fadeOutSamples = Math.floor(fadeOut * buffer.sampleRate);
    const fadeOutStart = buffer.length - fadeOutSamples;

    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const inputData = buffer.getChannelData(ch);
      const outputData = output.getChannelData(ch);

      for (let i = 0; i < buffer.length; i++) {
        let sample = inputData[i];

        // Fade in
        if (i < fadeInSamples) {
          sample *= i / fadeInSamples;
        }

        // Fade out
        if (i >= fadeOutStart) {
          sample *= (buffer.length - i) / fadeOutSamples;
        }

        outputData[i] = sample;
      }
    }

    return output;
  }

  // Normalize audio to target peak
  normalize(buffer: AudioBuffer, targetPeak: number = -0.3): AudioBuffer {
    const output = this.audioContext.createBuffer(
      buffer.numberOfChannels,
      buffer.length,
      buffer.sampleRate
    );

    // Find current peak
    let maxPeak = 0;
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < data.length; i++) {
        maxPeak = Math.max(maxPeak, Math.abs(data[i]));
      }
    }

    // Calculate gain
    const targetLinear = Math.pow(10, targetPeak / 20);
    const gain = maxPeak > 0 ? targetLinear / maxPeak : 1;

    // Apply gain
    for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
      const inputData = buffer.getChannelData(ch);
      const outputData = output.getChannelData(ch);
      for (let i = 0; i < buffer.length; i++) {
        outputData[i] = inputData[i] * gain;
      }
    }

    return output;
  }

  // Stitch multiple clips with crossfade
  stitchClips(
    buffers: AudioBuffer[],
    options: Partial<StitchOptions> = {}
  ): AudioBuffer {
    const opts = { ...DEFAULT_STITCH_OPTIONS, ...options };
    
    if (buffers.length === 0) throw new Error('No buffers to stitch');
    if (buffers.length === 1) return this.applyFades(buffers[0], opts.fadeInDuration, opts.fadeOutDuration);

    const sampleRate = buffers[0].sampleRate;
    const numChannels = buffers[0].numberOfChannels;
    const crossfadeSamples = Math.floor(opts.crossfadeDuration * sampleRate);
    const gapSamples = Math.floor(opts.gapDuration * sampleRate);

    // Calculate total length
    let totalLength = 0;
    buffers.forEach((buffer, i) => {
      totalLength += buffer.length;
      if (i > 0) {
        totalLength -= crossfadeSamples; // Overlap for crossfade
        totalLength += gapSamples; // Add gap
      }
    });

    const output = this.audioContext.createBuffer(numChannels, totalLength, sampleRate);
    let writePosition = 0;

    buffers.forEach((buffer, bufferIndex) => {
      for (let ch = 0; ch < numChannels; ch++) {
        const inputData = buffer.getChannelData(ch);
        const outputData = output.getChannelData(ch);

        for (let i = 0; i < buffer.length; i++) {
          const outputIndex = writePosition + i;
          if (outputIndex >= totalLength) break;

          let sample = inputData[i];

          // Crossfade out at end (except last buffer)
          if (bufferIndex < buffers.length - 1) {
            const fadeOutStart = buffer.length - crossfadeSamples;
            if (i >= fadeOutStart) {
              const progress = (i - fadeOutStart) / crossfadeSamples;
              sample *= Math.cos(progress * Math.PI / 2); // Equal power fade
            }
          }

          // Crossfade in at start (except first buffer)
          if (bufferIndex > 0 && i < crossfadeSamples) {
            const progress = i / crossfadeSamples;
            sample *= Math.sin(progress * Math.PI / 2); // Equal power fade
          }

          // Mix with existing
          outputData[outputIndex] += sample;
        }
      }

      // Move write position
      writePosition += buffer.length;
      if (bufferIndex < buffers.length - 1) {
        writePosition -= crossfadeSamples;
        writePosition += gapSamples;
      }
    });

    // Apply final fades
    return this.applyFades(output, opts.fadeInDuration, opts.fadeOutDuration);
  }


  // Apply mastering chain
  master(buffer: AudioBuffer, options: Partial<MasteringOptions> = {}): AudioBuffer {
    const opts = { ...DEFAULT_MASTERING, ...options };
    let processed = buffer;

    // Normalize
    if (opts.normalize) {
      processed = this.normalize(processed, opts.targetPeak);
    }

    // Simple limiter (brick wall)
    if (opts.limiter) {
      const ceiling = Math.pow(10, opts.limiterCeiling / 20);
      const output = this.audioContext.createBuffer(
        processed.numberOfChannels,
        processed.length,
        processed.sampleRate
      );

      for (let ch = 0; ch < processed.numberOfChannels; ch++) {
        const inputData = processed.getChannelData(ch);
        const outputData = output.getChannelData(ch);
        for (let i = 0; i < processed.length; i++) {
          outputData[i] = Math.max(-ceiling, Math.min(ceiling, inputData[i]));
        }
      }
      processed = output;
    }

    return processed;
  }

  // Convert AudioBuffer to WAV Blob
  bufferToWav(buffer: AudioBuffer): Blob {
    const numChannels = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const bitDepth = 16;
    const bytesPerSample = bitDepth / 8;
    const blockAlign = numChannels * bytesPerSample;
    const dataLength = buffer.length * numChannels * bytesPerSample;

    const wavBuffer = new ArrayBuffer(44 + dataLength);
    const view = new DataView(wavBuffer);

    // RIFF header
    this.writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + dataLength, true);
    this.writeString(view, 8, 'WAVE');

    // fmt chunk
    this.writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitDepth, true);

    // data chunk
    this.writeString(view, 36, 'data');
    view.setUint32(40, dataLength, true);

    // Interleaved samples
    const channels: Float32Array[] = [];
    for (let ch = 0; ch < numChannels; ch++) {
      channels.push(buffer.getChannelData(ch));
    }

    let offset = 44;
    for (let i = 0; i < buffer.length; i++) {
      for (let ch = 0; ch < numChannels; ch++) {
        const sample = Math.max(-1, Math.min(1, channels[ch][i]));
        const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
        view.setInt16(offset, int16, true);
        offset += 2;
      }
    }

    return new Blob([wavBuffer], { type: 'audio/wav' });
  }

  private writeString(view: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  }

  // Play audio buffer
  play(buffer: AudioBuffer, startTime: number = 0): AudioBufferSourceNode {
    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(this.masterGain);
    source.start(0, startTime);
    return source;
  }

  // Download audio as WAV file
  download(buffer: AudioBuffer, filename: string): void {
    const blob = this.bufferToWav(buffer);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.endsWith('.wav') ? filename : `${filename}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // Set master volume
  setVolume(value: number): void {
    this.masterGain.gain.setValueAtTime(value, this.audioContext.currentTime);
  }

  // Resume audio context (required after user interaction)
  async resume(): Promise<void> {
    if (this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
  }

  // Clean up
  dispose(): void {
    this.audioContext.close();
  }
}

// Singleton instance
let audioEngineInstance: AudioEngine | null = null;

export function getAudioEngine(): AudioEngine {
  if (!audioEngineInstance) {
    audioEngineInstance = new AudioEngine();
  }
  return audioEngineInstance;
}
