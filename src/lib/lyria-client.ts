// Music Generation Client using Replicate
// Uses Meta MusicGen - free tier friendly!

import Replicate from 'replicate';

export interface LyriaGenerateRequest {
  prompt: string;
  negativePrompt?: string;
  bpm?: number;
  durationSeconds?: number;
}

export interface LyriaGenerateResponse {
  audioContent: string; // base64 audio
  mimeType: string;
  durationMs: number;
}

export class LyriaClient {
  private replicate: Replicate;

  constructor(apiToken: string) {
    this.replicate = new Replicate({
      auth: apiToken,
    });
  }

  async generate(request: LyriaGenerateRequest): Promise<LyriaGenerateResponse> {
    console.log('[MusicGen] Generating with prompt:', request.prompt.substring(0, 100) + '...');

    const duration = Math.min(request.durationSeconds || 15, 30); // MusicGen max 30s

    try {
      // Use Meta's MusicGen model - free tier friendly!
      const output = await this.replicate.run(
        "meta/musicgen:671ac645ce5e552cc63a54a2bbff63fcf798043055d2dac5fc9e36a837eedcfb",
        {
          input: {
            prompt: request.prompt,
            duration: duration,
            model_version: "stereo-melody-large",
            output_format: "wav",
            normalization_strategy: "peak"
          }
        }
      );

      console.log('[MusicGen] Raw output type:', typeof output);
      console.log('[MusicGen] Raw output constructor:', output?.constructor?.name);

      // Handle various output formats from Replicate
      let audioUrl: string | null = null;

      // The output might be a FileOutput object with a url() method
      if (output && typeof output === 'object') {
        const obj = output as any;

        // Check if it's a FileOutput with url() method
        if (typeof obj.url === 'function') {
          const urlResult = obj.url();
          audioUrl = urlResult?.href || urlResult?.toString() || String(urlResult);
          console.log('[MusicGen] Got URL from url() method:', audioUrl);
        }
        // Check for href property (URL object)
        else if (obj.href) {
          audioUrl = obj.href;
        }
        // Check for toString that gives URL
        else if (obj.toString && obj.toString() !== '[object Object]') {
          audioUrl = obj.toString();
        }
      } else if (typeof output === 'string') {
        audioUrl = output;
      } else if (Array.isArray(output) && output.length > 0) {
        const first = output[0];
        if (typeof first === 'string') {
          audioUrl = first;
        } else if (first && typeof first.url === 'function') {
          const urlResult = first.url();
          audioUrl = urlResult?.href || urlResult?.toString() || String(urlResult);
        } else if (first?.href) {
          audioUrl = first.href;
        }
      }

      // Validate that we have a proper URL
      if (!audioUrl || !audioUrl.startsWith('http')) {
        console.error('[MusicGen] Invalid audio URL:', audioUrl);
        console.error('[MusicGen] Full output:', JSON.stringify(output, (key, value) =>
          typeof value === 'function' ? `[Function: ${key}]` : value, 2));
        throw new Error(`Invalid audio URL received: ${audioUrl}`);
      }

      // Fetch the audio file and convert to base64
      console.log('[MusicGen] Fetching audio from:', audioUrl);
      const audioResponse = await fetch(audioUrl);

      if (!audioResponse.ok) {
        throw new Error(`Failed to fetch audio: ${audioResponse.status}`);
      }

      const audioBuffer = await audioResponse.arrayBuffer();
      const base64Audio = Buffer.from(audioBuffer).toString('base64');

      console.log('[MusicGen] Generated audio size:', audioBuffer.byteLength, 'bytes');

      return {
        audioContent: base64Audio,
        mimeType: 'audio/wav',
        durationMs: duration * 1000,
      };
    } catch (error: any) {
      console.error('[MusicGen] Error:', error);

      // Provide helpful error messages
      if (error.message?.includes('402') || error.message?.includes('Payment')) {
        throw new Error('Replicate account needs credits. Add billing at replicate.com/account/billing');
      }
      if (error.message?.includes('401') || error.message?.includes('Unauthorized')) {
        throw new Error('Invalid Replicate API token. Check your REPLICATE_API_TOKEN.');
      }

      throw new Error(`Music generation failed: ${error.message || error}`);
    }
  }

  // Generate with retry logic
  async generateWithRetry(
    request: LyriaGenerateRequest,
    maxRetries: number = 2
  ): Promise<LyriaGenerateResponse> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await this.generate(request);
      } catch (error) {
        lastError = error as Error;
        console.warn(`[MusicGen] Attempt ${attempt} failed:`, lastError.message);

        if (attempt < maxRetries) {
          const delay = Math.pow(2, attempt) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }

    throw lastError;
  }
}

// Factory function
export function createLyriaClient(): LyriaClient {
  const replicateToken = process.env.REPLICATE_API_TOKEN;

  if (!replicateToken) {
    throw new Error('REPLICATE_API_TOKEN environment variable is required. Add it to your .env.local file.');
  }

  console.log('[MusicGen] Using Meta MusicGen via Replicate');
  return new LyriaClient(replicateToken);
}
