// Simplified Prompt Builder for MusicGen
// MusicGen understands generic music terms, not specific Ethiopian terminology

export interface SimplePromptConfig {
  style: 'melancholic' | 'upbeat' | 'spiritual' | 'funky' | 'jazz';
  tempo: 'slow' | 'medium' | 'fast';
  instruments?: string[];
  mood?: string;
}

// MusicGen-friendly prompts that capture Ethiopian music essence using generic terms
export function buildMusicGenPrompt(config: SimplePromptConfig): string {
  const prompts: Record<string, string> = {
    // Tizita-style = melancholic pentatonic
    melancholic: `Melancholic African folk music, pentatonic scale, gentle hand drums, 
      plucked string instrument similar to lyre, nostalgic and emotional, 
      soulful instrumental, ${config.tempo} tempo, ambient reverb`,

    // Ethio-Jazz/Funk style
    funky: `African jazz funk instrumental, groovy bass line, organ and keyboard, 
      African hand drums, 1970s soul influence, ${config.tempo} tempo, 
      warm vintage analog sound, funky rhythm section`,

    // Spiritual/Begena style  
    spiritual: `Meditative African harp music, deep resonant strings, 
      peaceful contemplative, spiritual and sacred, very slow tempo, 
      minimal arrangement, ambient drone, ancient sound`,

    // Upbeat dance style
    upbeat: `Energetic African dance music, celebratory rhythm, 
      fast hand drums and percussion, joyful and festive, 
      ${config.tempo} tempo, call and response pattern`,

    // Jazz fusion style
    jazz: `African jazz fusion instrumental, vibraphone lead melody, 
      Latin jazz influence, pentatonic improvisation, sophisticated arrangement,
      ${config.tempo} tempo, cool jazz feel, 1970s vintage sound`
  };

  let prompt = prompts[config.style] || prompts.melancholic;

  if (config.mood) {
    prompt += `, ${config.mood}`;
  }

  return prompt;
}

// Map our detailed styles to simplified MusicGen-friendly styles
export function mapToMusicGenStyle(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();

  // Check for key terms and map to simplified prompts
  if (lowerPrompt.includes('tizita') || lowerPrompt.includes('melanchol') || lowerPrompt.includes('nostalgic')) {
    return buildMusicGenPrompt({ style: 'melancholic', tempo: 'slow' });
  }

  if (lowerPrompt.includes('funk') || lowerPrompt.includes('walias') || lowerPrompt.includes('groove')) {
    return buildMusicGenPrompt({ style: 'funky', tempo: 'medium' });
  }

  if (lowerPrompt.includes('spiritual') || lowerPrompt.includes('begena') || lowerPrompt.includes('meditat')) {
    return buildMusicGenPrompt({ style: 'spiritual', tempo: 'slow' });
  }

  if (lowerPrompt.includes('dance') || lowerPrompt.includes('eskista') || lowerPrompt.includes('celebrat')) {
    return buildMusicGenPrompt({ style: 'upbeat', tempo: 'fast' });
  }

  if (lowerPrompt.includes('jazz') || lowerPrompt.includes('mulatu') || lowerPrompt.includes('vibraphone')) {
    return buildMusicGenPrompt({ style: 'jazz', tempo: 'medium' });
  }

  // Default to melancholic Ethiopian style
  return buildMusicGenPrompt({ style: 'melancholic', tempo: 'medium' });
}
