// Audio Processing Utilities
// For stitching multiple 30s clips into full songs

/**
 * Decode base64 WAV to AudioBuffer
 */
export async function decodeBase64Audio(
  base64Data: string,
  audioContext: AudioContext
): Promise<AudioBuffer> {
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return await audioContext.decodeAudioData(bytes.buffer);
}

/**
 * Concatenate multiple AudioBuffers with crossfade
 */
export function concatenateAudioBuffers(
  buffers: AudioBuffer[],
  crossfadeDuration: number = 0.5 // seconds
): AudioBuffer {
  if (buffers.length === 0) throw new Error('No buffers to concatenate');
  if (buffers.length === 1) return buffers[0];

  const sampleRate = buffers[0].sampleRate;
  const numChannels = buffers[0].numberOfChannels;
  const crossfadeSamples = Math.floor(crossfadeDuration * sampleRate);

  // Calculate total length with overlapping crossfades
  let totalLength = 0;
  buffers.forEach((buffer, i) => {
    totalLength += buffer.length;
    if (i > 0) totalLength -= crossfadeSamples; // Overlap
  });

  // Create offline context for processing
  const offlineContext = new OfflineAudioContext(
    numChannels,
    totalLength,
    sampleRate
  );

  const outputBuffer = offlineContext.createBuffer(
    numChannels,
    totalLength,
    sampleRate
  );

  let writePosition = 0;

  buffers.forEach((buffer, bufferIndex) => {
    for (let channel = 0; channel < numChannels; channel++) {
      const inputData = buffer.getChannelData(channel);
      const outputData = outputBuffer.getChannelData(channel);

      for (let i = 0; i < buffer.length; i++) {
        const outputIndex = writePosition + i;
        if (outputIndex >= totalLength) break;

        let sample = inputData[i];

        // Crossfade out at end of buffer (except last)
        if (bufferIndex < buffers.length - 1) {
          const fadeOutStart = buffer.length - crossfadeSamples;
          if (i >= fadeOutStart) {
            const fadeProgress = (i - fadeOutStart) / crossfadeSamples;
            sample *= 1 - fadeProgress;
          }
        }

        // Crossfade in at start of buffer (except first)
        if (bufferIndex > 0 && i < crossfadeSamples) {
          const fadeProgress = i / crossfadeSamples;
          sample *= fadeProgress;
        }

        // Mix with existing (for crossfade overlap)
        outputData[outputIndex] += sample;
      }
    }

    writePosition += buffer.length - (bufferIndex < buffers.length - 1 ? crossfadeSamples : 0);
  });

  return outputBuffer;
}

/**
 * Convert AudioBuffer to WAV blob
 */
export function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;

  const bytesPerSample = bitDepth / 8;
  const blockAlign = numChannels * bytesPerSample;

  const dataLength = buffer.length * numChannels * bytesPerSample;
  const wavBuffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(wavBuffer);

  // WAV header
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataLength, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataLength, true);

  // Write interleaved samples
  const offset = 44;
  const channels: Float32Array[] = [];
  for (let i = 0; i < numChannels; i++) {
    channels.push(buffer.getChannelData(i));
  }

  let index = 0;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
      view.setInt16(offset + index, int16, true);
      index += 2;
    }
  }

  return new Blob([wavBuffer], { type: 'audio/wav' });
}

function writeString(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

/**
 * Create download link for audio blob
 */
export function downloadAudio(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Convert blob to base64
 */
export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(',')[1]); // Remove data URL prefix
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Calculate audio duration from base64 WAV
 */
export function getWavDuration(base64Data: string): number {
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  const view = new DataView(bytes.buffer);
  const sampleRate = view.getUint32(24, true);
  const dataSize = view.getUint32(40, true);
  const bytesPerSample = view.getUint16(34, true) / 8;
  const numChannels = view.getUint16(22, true);
  
  return dataSize / (sampleRate * bytesPerSample * numChannels);
}
