export async function decodeBase64ToAudioBuffer(base64Data: string, audioContext: AudioContext): Promise<AudioBuffer> {
  const binaryString = atob(base64Data);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return await audioContext.decodeAudioData(bytes.buffer.slice(0));
}

export interface StitchOptions { crossfadeDuration: number; normalizeVolume?: boolean; }

export function stitchAudioBuffers(buffers: AudioBuffer[], options: StitchOptions = { crossfadeDuration: 0.5 }): AudioBuffer {
  if (buffers.length === 0) throw new Error('No buffers to stitch');
  if (buffers.length === 1) return buffers[0];

  const sampleRate = buffers[0].sampleRate, numChannels = buffers[0].numberOfChannels;
  const crossfadeSamples = Math.floor(options.crossfadeDuration * sampleRate);

  let totalLength = 0;
  buffers.forEach((buffer, i) => { totalLength += buffer.length; if (i > 0) totalLength -= crossfadeSamples; });

  const offlineContext = new OfflineAudioContext(numChannels, totalLength, sampleRate);
  const outputBuffer = offlineContext.createBuffer(numChannels, totalLength, sampleRate);
  let writePosition = 0;

  buffers.forEach((buffer, bufferIndex) => {
    for (let channel = 0; channel < numChannels; channel++) {
      const inputData = buffer.getChannelData(channel), outputData = outputBuffer.getChannelData(channel);
      for (let i = 0; i < buffer.length; i++) {
        const outputIndex = writePosition + i;
        if (outputIndex >= totalLength) break;
        let sample = inputData[i];
        if (bufferIndex < buffers.length - 1) { const fadeOutStart = buffer.length - crossfadeSamples; if (i >= fadeOutStart) { const fadeProgress = (i - fadeOutStart) / crossfadeSamples; sample *= Math.cos(fadeProgress * Math.PI / 2); } }
        if (bufferIndex > 0 && i < crossfadeSamples) { const fadeProgress = i / crossfadeSamples; sample *= Math.sin(fadeProgress * Math.PI / 2); }
        outputData[outputIndex] = (outputData[outputIndex] || 0) + sample;
      }
    }
    const overlap = bufferIndex < buffers.length - 1 ? crossfadeSamples : 0;
    writePosition += buffer.length - overlap;
  });

  if (options.normalizeVolume) {
    let maxPeak = 0;
    for (let ch = 0; ch < outputBuffer.numberOfChannels; ch++) { const data = outputBuffer.getChannelData(ch); for (let i = 0; i < data.length; i++) { const abs = Math.abs(data[i]); if (abs > maxPeak) maxPeak = abs; } }
    if (maxPeak > 0 && maxPeak !== 0.95) { const gain = 0.95 / maxPeak; for (let ch = 0; ch < outputBuffer.numberOfChannels; ch++) { const data = outputBuffer.getChannelData(ch); for (let i = 0; i < data.length; i++) data[i] *= gain; } }
  }
  return outputBuffer;
}

export function applyFadeIn(buffer: AudioBuffer, duration: number): AudioBuffer {
  const fadeSamples = Math.floor(duration * buffer.sampleRate);
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) { const data = buffer.getChannelData(channel); for (let i = 0; i < fadeSamples && i < data.length; i++) data[i] *= Math.sin((i / fadeSamples) * Math.PI / 2); }
  return buffer;
}

export function applyFadeOut(buffer: AudioBuffer, duration: number): AudioBuffer {
  const fadeSamples = Math.floor(duration * buffer.sampleRate), startSample = buffer.length - fadeSamples;
  for (let channel = 0; channel < buffer.numberOfChannels; channel++) { const data = buffer.getChannelData(channel); for (let i = startSample; i < buffer.length; i++) data[i] *= Math.cos(((i - startSample) / fadeSamples) * Math.PI / 2); }
  return buffer;
}

export function audioBufferToWav(buffer: AudioBuffer, bitDepth: 16 | 24 = 16): Blob {
  const numChannels = buffer.numberOfChannels, sampleRate = buffer.sampleRate;
  const bytesPerSample = bitDepth / 8, blockAlign = numChannels * bytesPerSample;
  const dataLength = buffer.length * numChannels * bytesPerSample;
  const wavBuffer = new ArrayBuffer(44 + dataLength), view = new DataView(wavBuffer);

  const writeString = (offset: number, str: string) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); };
  writeString(0, 'RIFF'); view.setUint32(4, 36 + dataLength, true); writeString(8, 'WAVE');
  writeString(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true); view.setUint16(32, blockAlign, true); view.setUint16(34, bitDepth, true);
  writeString(36, 'data'); view.setUint32(40, dataLength, true);

  const channels: Float32Array[] = [];
  for (let i = 0; i < numChannels; i++) channels.push(buffer.getChannelData(i));

  let offset = 44;
  for (let i = 0; i < buffer.length; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
      view.setInt16(offset, int16, true); offset += 2;
    }
  }
  return new Blob([wavBuffer], { type: 'audio/wav' });
}

export function downloadAudio(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
}

export interface SongSection { id: string; type: string; audioBuffer?: AudioBuffer; base64Audio?: string; duration: number; intensity: number; }

export async function assembleSong(sections: SongSection[], audioContext: AudioContext, options = { crossfadeDuration: 0.5, masterFadeIn: 1, masterFadeOut: 2, normalizeOutput: true }): Promise<Blob> {
  const buffers: AudioBuffer[] = [];
  for (const section of sections) {
    if (section.audioBuffer) buffers.push(section.audioBuffer);
    else if (section.base64Audio) buffers.push(await decodeBase64ToAudioBuffer(section.base64Audio, audioContext));
  }
  let fullSong = stitchAudioBuffers(buffers, { crossfadeDuration: options.crossfadeDuration, normalizeVolume: options.normalizeOutput });
  if (options.masterFadeIn > 0) applyFadeIn(fullSong, options.masterFadeIn);
  if (options.masterFadeOut > 0) applyFadeOut(fullSong, options.masterFadeOut);
  return audioBufferToWav(fullSong);
}
