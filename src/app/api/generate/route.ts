// API Route: Generate Ethiopian Music with MusicGen via Replicate
import { NextRequest, NextResponse } from 'next/server';
import { createLyriaClient, LyriaGenerateResponse } from '@/lib/lyria-client';
import { buildEthiopianPrompt, PromptConfig } from '@/lib/prompt-builder';
import { mapToMusicGenStyle } from '@/lib/musicgen-prompts';

export interface GenerateRequest {
  config: PromptConfig;
  styleFusionId?: string;
  durationSeconds?: number;
}

export interface GenerateResponse {
  success: boolean;
  audio?: {
    content: string;
    mimeType: string;
    durationMs: number;
  };
  prompt: string;
  negativePrompt: string;
  error?: string;
}

export async function POST(request: NextRequest): Promise<NextResponse<GenerateResponse>> {
  try {
    const body: GenerateRequest = await request.json();
    const { config, styleFusionId, durationSeconds = 15 } = body;

    // Build prompts using the Ethiopian prompt builder
    const configToUse = styleFusionId ? { ...config, styleFusion: styleFusionId } : config;
    const generated = buildEthiopianPrompt(configToUse);

    // Convert complex Ethiopian prompt to MusicGen-friendly simple prompt
    const musicGenPrompt = mapToMusicGenStyle(generated.prompt);

    console.log('[Generate API] Original prompt:', generated.prompt.substring(0, 100) + '...');
    console.log('[Generate API] MusicGen prompt:', musicGenPrompt);
    console.log('[Generate API] Duration:', durationSeconds, 'seconds');

    // Initialize Lyria client (using MusicGen via Replicate)
    const lyria = createLyriaClient();

    // Generate audio with simplified prompt
    const response: LyriaGenerateResponse = await lyria.generateWithRetry({
      prompt: musicGenPrompt, // Use simplified prompt
      durationSeconds,
    });

    return NextResponse.json({
      success: true,
      audio: {
        content: response.audioContent,
        mimeType: response.mimeType,
        durationMs: response.durationMs,
      },
      prompt: musicGenPrompt, // Return the actual prompt used
      negativePrompt: generated.negativePrompt,
    });

  } catch (error) {
    console.error('[Generate API] Error:', error);

    const errorMessage = error instanceof Error ? error.message : 'Generation failed';

    return NextResponse.json({
      success: false,
      prompt: '',
      negativePrompt: '',
      error: errorMessage,
    }, { status: 500 });
  }
}
