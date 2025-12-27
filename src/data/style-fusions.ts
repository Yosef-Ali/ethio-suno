import { getArtistById, getBandById } from './artists-complete';

export interface StyleFusion {
  id: string; name: string; nameAmharic?: string; description: string;
  artists: string[]; bands?: string[]; scales: string[]; instruments: string[];
  bpm: number; intensity: number; prompt: string; negativePrompt: string;
  mood: string; tags: string[];
}

export const STYLE_FUSIONS: StyleFusion[] = [
  { id: 'tizita-mahmoud-classic', name: 'Tizita with Mahmoud Ahmed Style', nameAmharic: 'ትዝታ በማህሙድ', description: 'Deep soulful Tizita - Ere Mela Mela era', artists: ['mahmoud-ahmed'], bands: ['ibex-band'], scales: ['tizita-minor', 'tizita-major'], instruments: ['krar', 'masenqo', 'kebero'], bpm: 85, intensity: 0.6, prompt: 'Mahmoud Ahmed Tizita style, deep Ethiopian soul, emotional melancholy, Ere Mela Mela era, 1970s golden age Addis Ababa, funk bass', negativePrompt: 'fast tempo, electronic, Arabic, Egyptian', mood: 'Melancholic Nostalgic', tags: ['tizita', 'soul', 'golden-era'] },
  { id: 'ethio-jazz-mulatu', name: 'Classic Mulatu Ethio-Jazz', nameAmharic: 'ኢትዮ-ጃዝ ሙላቱ', description: 'Vibraphone-led Ethio-Jazz from the Godfather', artists: ['mulatu-astatke'], bands: ['walias-band'], scales: ['bati-major', 'tizita-major'], instruments: ['vibraphone', 'krar-electric'], bpm: 105, intensity: 0.7, prompt: 'Mulatu Astatke Ethio-Jazz, vibraphone lead melody, 1970s Addis Ababa, Latin jazz fusion, Ethiopiques sound', negativePrompt: 'vocals, singing, modern electronic', mood: 'Cool Sophisticated', tags: ['ethio-jazz', 'instrumental', 'vibraphone'] },
  { id: 'walias-funk', name: 'Walias Band Funk Groove', nameAmharic: 'ዋሊያስ ፈንክ', description: 'Keyboard-driven funk from the Hilton era', artists: ['hailu-mergia'], bands: ['walias-band'], scales: ['bati-major', 'anchihoye'], instruments: ['organ', 'keyboard', 'kebero'], bpm: 120, intensity: 0.8, prompt: 'Hailu Mergia Walias Band style, organ keyboard funk, Addis Hilton 1970s, polyrhythmic groove, Tche Belew era', negativePrompt: 'slow, ballad, Arabic', mood: 'Funky Energetic', tags: ['ethio-funk', 'keyboard', 'dance'] },
  { id: 'roha-soul-session', name: 'Roha Band Soul Session', nameAmharic: 'ሮሃ ሶውል', description: 'Soulful nightclub grooves', artists: ['mahmoud-ahmed'], bands: ['roha-band'], scales: ['tizita-major', 'bati-major'], instruments: ['krar', 'masenqo', 'kebero'], bpm: 95, intensity: 0.65, prompt: 'Roha Band Ethiopian soul style, nightclub Addis Ababa, soulful grooves, backing band excellence', negativePrompt: 'electronic, modern', mood: 'Soulful Smooth', tags: ['soul', 'nightclub'] },
  { id: 'ethio-stars-party', name: 'Ethio Stars Dance Party', nameAmharic: 'ኢትዮ ስታርስ ፓርቲ', description: 'High-energy dance floor grooves', artists: ['alemayehu-eshete'], bands: ['ethio-stars'], scales: ['anchihoye', 'bati-major'], instruments: ['krar-electric', 'kebero', 'atamo'], bpm: 130, intensity: 0.9, prompt: 'Ethio Stars dance party style, 1980s Ethiopian nightclub, high energy, Eskista rhythm, celebratory', negativePrompt: 'slow, sad, melancholic', mood: 'Celebratory Energetic', tags: ['dance', 'party', 'eskista'] },
  { id: 'spiritual-begena', name: 'Spiritual Begena Meditation', nameAmharic: 'መንፈሳዊ በገና', description: 'Sacred contemplative music with King David harp', artists: ['emahoy-tsegue-maryam'], scales: ['ambassel', 'tizita-minor'], instruments: ['begena', 'washint'], bpm: 55, intensity: 0.25, prompt: 'Ethiopian Begena spiritual meditation, King David harp, Ambassel scale, sacred contemplative, Orthodox church influence', negativePrompt: 'drums, fast, dance, electronic', mood: 'Spiritual Meditative', tags: ['spiritual', 'meditation', 'begena'] },
  { id: 'azmari-traditional', name: 'Azmari Bet Traditional', nameAmharic: 'አዝማሪ ቤት', description: 'Traditional minstrel house intimate performance', artists: ['asnaketch-worku'], scales: ['tizita-minor', 'ambassel'], instruments: ['masenqo', 'krar'], bpm: 80, intensity: 0.4, prompt: 'Ethiopian Azmari bet traditional style, minstrel house music, Masenqo fiddle lead, improvised storytelling', negativePrompt: 'electronic, modern, Western instruments', mood: 'Traditional Intimate', tags: ['azmari', 'traditional', 'masenqo'] },
  { id: 'teddy-afro-anthem', name: 'Teddy Afro Patriotic Anthem', nameAmharic: 'ቴዲ አፍሮ አንቴም', description: 'Modern anthemic Ethiopian pop with reggae', artists: ['teddy-afro'], scales: ['tizita-major', 'bati-major'], instruments: ['krar-electric', 'kebero', 'guitar'], bpm: 110, intensity: 0.85, prompt: 'Teddy Afro anthemic style, Ethiopian reggae fusion, patriotic unity themes, stadium rock energy, modern production', negativePrompt: 'sad, slow, traditional only', mood: 'Anthemic Uplifting', tags: ['modern', 'reggae', 'patriotic'] },
  { id: 'oromo-resistance', name: 'Oromo Resistance - Hachalu Style', nameAmharic: 'ኦሮሞ ተቃውሞ', description: 'Revolutionary Oromo protest music', artists: ['hachalu-hundessa', 'ali-birra'], scales: ['bati-major', 'anchihoye'], instruments: ['krar', 'kebero'], bpm: 100, intensity: 0.8, prompt: 'Hachalu Hundessa Oromo resistance style, revolutionary protest music, Geerarsa heroic poetry, Oromiffa pride, freedom anthem', negativePrompt: 'happy dance, soft gentle, Arabic', mood: 'Revolutionary Powerful', tags: ['oromo', 'protest', 'revolutionary'] },
  { id: 'shellela-power', name: 'Shellela War Chant - Getatchew Mekurya', nameAmharic: 'ሸለላ', description: 'Explosive saxophone war chant energy', artists: ['getatchew-mekurya'], scales: ['bati-major', 'anchihoye'], instruments: ['saxophone', 'kebero', 'atamo'], bpm: 140, intensity: 1.0, prompt: 'Getatchew Mekurya Shellela style, Ethiopian war chant saxophone, explosive avant-garde, raw powerful brass, warrior energy', negativePrompt: 'soft, gentle, smooth jazz, slow', mood: 'Explosive Warrior', tags: ['shellela', 'saxophone', 'explosive'] }
];

export const getStyleFusionById = (id: string) => STYLE_FUSIONS.find(s => s.id === id);
export const searchStyleFusions = (q: string) => STYLE_FUSIONS.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.tags.some(t => t.includes(q.toLowerCase())));

export interface MixConfig {
  primaryArtist?: string; secondaryArtists?: string[]; band?: string;
  scales: string[]; instruments: string[]; bpm: number; intensity: number;
  mood?: string; customPrompt?: string;
}

export function mixStyles(config: MixConfig) {
  const promptParts: string[] = ['Ethiopian Habesha music, East African authentic sound'];
  const negativeParts: string[] = ['Arabic music', 'Egyptian music', 'Middle Eastern', 'Indian music', 'vocals', 'singing'];
  const artistNames: string[] = [];
  let dominantMood = config.mood || 'Ethiopian Authentic';

  if (config.primaryArtist) {
    const artist = getArtistById(config.primaryArtist);
    if (artist) { promptParts.push(artist.prompt); artistNames.push(artist.name); dominantMood = artist.mood; if (artist.negativePrompt) negativeParts.push(artist.negativePrompt); }
  }
  if (config.secondaryArtists) config.secondaryArtists.forEach(id => { const artist = getArtistById(id); if (artist) { promptParts.push(`${artist.name} influence, ${artist.signature}`); artistNames.push(artist.name); } });
  if (config.band) { const band = getBandById(config.band); if (band) promptParts.push(band.prompt); }
  promptParts.push(`${config.bpm} BPM tempo`);
  if (config.customPrompt) promptParts.push(config.customPrompt);
  promptParts.push('Professional studio recording, high fidelity');

  return { prompt: promptParts.join('. '), negativePrompt: Array.from(new Set(negativeParts)).join(', '), metadata: { artists: artistNames, band: config.band, scales: config.scales, bpm: config.bpm, intensity: config.intensity, mood: dominantMood } };
}

export const QUICK_STYLES = {
  melancholic: () => mixStyles({ primaryArtist: 'mahmoud-ahmed', scales: ['tizita-minor'], instruments: ['krar', 'masenqo'], bpm: 80, intensity: 0.5 }),
  celebratory: () => mixStyles({ primaryArtist: 'alemayehu-eshete', scales: ['anchihoye'], instruments: ['kebero', 'krar-electric'], bpm: 130, intensity: 0.9 }),
  spiritual: () => mixStyles({ primaryArtist: 'emahoy-tsegue-maryam', scales: ['ambassel'], instruments: ['begena'], bpm: 55, intensity: 0.2 }),
  funky: () => mixStyles({ primaryArtist: 'hailu-mergia', band: 'walias-band', scales: ['bati-major'], instruments: ['organ', 'kebero'], bpm: 120, intensity: 0.8 })
};
