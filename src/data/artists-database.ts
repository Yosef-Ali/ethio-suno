// Comprehensive Ethiopian Artist Database
// Golden Era Legends, Modern Stars, and Bands

export interface EthiopianArtistProfile {
  id: string;
  name: string;
  amharicName: string;
  nickname?: string;
  era: string;
  birthYear?: number;
  deathYear?: number;
  region?: string;
  type: 'vocalist' | 'instrumentalist' | 'composer' | 'multi';
  instruments?: string[];
  signature: string; // Key musical characteristic
  prompt: string;
  negativePrompt?: string;
  associatedScales: string[];
  bpmRange: [number, number];
  genres: string[];
  influences?: string[];
  collaborators?: string[];
}

export interface EthiopianBand {
  id: string;
  name: string;
  amharicName?: string;
  era: string;
  active: [number, number]; // Start and end years
  venue?: string;
  prompt: string;
  signature: string;
  keyMembers: string[];
  genres: string[];
  bpmRange: [number, number];
}

// ═══════════════════════════════════════════════════════════════
// GOLDEN ERA LEGENDS (1960s-1980s)
// ═══════════════════════════════════════════════════════════════

export const GOLDEN_ERA_ARTISTS: EthiopianArtistProfile[] = [
  // THE BIG FIVE
  {
    id: 'mulatu-astatke',
    name: 'Mulatu Astatke',
    amharicName: 'ሙላቱ አስታጥቄ',
    nickname: 'Godfather of Ethio-Jazz',
    era: 'Golden Era',
    birthYear: 1943,
    region: 'Jimma',
    type: 'multi',
    instruments: ['vibraphone', 'piano', 'organ', 'percussion'],
    signature: 'Vibraphone-led jazz fusion with Ethiopian pentatonic scales',
    prompt: 'Mulatu Astatke Ethio-Jazz style, vibraphone lead, 1970s Addis Ababa golden era, Latin jazz fusion, sophisticated arrangements, modal jazz, pentatonic improvisation',
    negativePrompt: 'vocals, singing, lyrics',
    associatedScales: ['tizita-major', 'bati-major', 'anchihoye'],
    bpmRange: [85, 130],
    genres: ['Ethio-Jazz', 'Latin Jazz', 'Afro-Funk', 'Modal Jazz'],
    influences: ['Duke Ellington', 'Tito Puente', 'Ethiopian folk'],
    collaborators: ['Walias Band', 'Either/Orchestra']
  },
  {
    id: 'mahmoud-ahmed',
    name: 'Mahmoud Ahmed',
    amharicName: 'ማሕሙድ አሕመድ',
    nickname: 'The Voice of Ethiopia',
    era: 'Golden Era',
    birthYear: 1941,
    region: 'Addis Ababa (Gurage heritage)',
    type: 'vocalist',
    signature: 'Deep soulful vocals with funk groove, emotional Tezeta',
    prompt: 'Mahmoud Ahmed Ethiopian soul style, deep powerful vocals, funk groove, emotional Tezeta ballad, 1970s Addis Ababa, Ere Mela Mela era, soulful melancholy',
    associatedScales: ['tizita-minor', 'tizita-major', 'ambassel'],
    bpmRange: [75, 115],
    genres: ['Ethio-Soul', 'Ethio-Funk', 'Tezeta', 'Ethiopian Ballad'],
    influences: ['James Brown', 'Otis Redding', 'Ethiopian folk'],
    collaborators: ['Ibex Band', 'Walias Band', 'Roha Band']
  },
  {
    id: 'tilahun-gessesse',
    name: 'Tilahun Gessesse',
    amharicName: 'ጥላሁን ገሠሠ',
    nickname: 'The Voice / King of Ethiopian Music',
    era: 'Golden Era',
    birthYear: 1940,
    deathYear: 2009,
    region: 'Wolliso, Oromia',
    type: 'vocalist',
    signature: 'Angelic powerful voice, emotional delivery, patriotic anthems',
    prompt: 'Tilahun Gessesse vocal style, angelic powerful Ethiopian voice, emotional ballad, patriotic anthem, classic 1960s Addis Ababa, orchestral arrangement',
    associatedScales: ['tizita-major', 'tizita-minor', 'ambassel', 'bati-major'],
    bpmRange: [65, 110],
    genres: ['Ethiopian Pop', 'Ballad', 'Patriotic', 'Traditional'],
    influences: ['Ethiopian Orthodox church music', 'Italian opera'],
    collaborators: ['Walias Band', 'Police Orchestra']
  },

  {
    id: 'alemayehu-eshete',
    name: 'Alemayehu Eshete',
    amharicName: 'ዓለማየሁ እሸቴ',
    nickname: 'Ethiopian Elvis',
    era: 'Golden Era',
    birthYear: 1941,
    region: 'Addis Ababa',
    type: 'vocalist',
    signature: 'Rock and soul fusion, energetic performance, funky grooves',
    prompt: 'Alemayehu Eshete Ethiopian Elvis style, rock soul fusion, energetic funky, Swinging Addis 1970s, raw powerful vocals, groove-heavy',
    associatedScales: ['bati-major', 'anchihoye', 'tizita-major'],
    bpmRange: [95, 140],
    genres: ['Ethio-Soul', 'Ethio-Rock', 'Funk', 'R&B'],
    influences: ['Elvis Presley', 'James Brown', 'Little Richard'],
    collaborators: ['Walias Band', 'Police Orchestra']
  },
  {
    id: 'getatchew-mekurya',
    name: 'Getatchew Mekurya',
    amharicName: 'ጌታቸው መኩሪያ',
    nickname: 'The Negus of Ethiopian Sax / Lion of Ethiopian Sax',
    era: 'Golden Era',
    birthYear: 1935,
    deathYear: 2016,
    type: 'instrumentalist',
    instruments: ['saxophone'],
    signature: 'Explosive saxophone rooted in Ethiopian war chants (Shellela)',
    prompt: 'Getatchew Mekurya saxophone style, explosive Ethiopian sax, Shellela war chant influence, avant-garde jazz, raw powerful brass, pentatonic sax improvisation',
    negativePrompt: 'smooth jazz, soft, gentle',
    associatedScales: ['bati-major', 'anchihoye', 'tizita-major'],
    bpmRange: [100, 150],
    genres: ['Ethio-Jazz', 'Avant-Garde', 'Ethiopian Traditional'],
    influences: ['Ethiopian war music', 'Free jazz'],
    collaborators: ['Either/Orchestra', 'The Ex']
  },

  // MORE GOLDEN ERA LEGENDS
  {
    id: 'hailu-mergia',
    name: 'Hailu Mergia',
    amharicName: 'ኃይሉ መርጊያ',
    era: 'Golden Era',
    birthYear: 1946,
    region: 'Shewa Province',
    type: 'multi',
    instruments: ['accordion', 'keyboard', 'organ', 'synthesizer'],
    signature: 'Accordion and keyboard fusion, funk polyrhythms, modal jazz',
    prompt: 'Hailu Mergia keyboard style, accordion Ethiopian fusion, funky polyrhythms, Walias Band sound, organ grooves, synthesizer textures, 1970s Addis Hilton',
    negativePrompt: 'vocals',
    associatedScales: ['tizita-major', 'tizita-minor', 'bati-minor'],
    bpmRange: [90, 130],
    genres: ['Ethio-Jazz', 'Ethio-Funk', 'Soul Jazz'],
    influences: ['King Curtis', 'Junior Walker', 'Maceo Parker'],
    collaborators: ['Walias Band', 'Dahlak Band']
  },
  {
    id: 'girma-beyene',
    name: 'Girma Beyene',
    amharicName: 'ግርማ በየነ',
    era: 'Golden Era',
    birthYear: 1948,
    type: 'multi',
    instruments: ['piano', 'keyboards'],
    signature: 'Abstract piano arrangements, sophisticated compositions',
    prompt: 'Girma Beyene piano style, abstract Ethiopian jazz, sophisticated arrangements, experimental compositions, Akale Wube collaboration',
    associatedScales: ['ambassel', 'tizita-minor', 'bati-minor'],
    bpmRange: [70, 120],
    genres: ['Ethio-Jazz', 'Experimental', 'Art Music'],
    influences: ['Thelonious Monk', 'Ethiopian church music'],
    collaborators: ['Walias Band', 'Akale Wube']
  },
  {
    id: 'asnaketch-worku',
    name: 'Asnaketch Worku',
    amharicName: 'አስናቀች ወርቁ',
    nickname: 'Lady with the Krar',
    era: 'Golden Era',
    birthYear: 1935,
    deathYear: 2006,
    type: 'multi',
    instruments: ['krar', 'voice'],
    signature: 'Masterful krar playing with soul-stirring vocals',
    prompt: 'Asnaketch Worku krar style, traditional lyre mastery, soulful female Ethiopian vocals, emotional depth, love and longing themes',
    associatedScales: ['tizita-minor', 'ambassel', 'tizita-major'],
    bpmRange: [60, 95],
    genres: ['Traditional', 'Azmari', 'Ethiopian Ballad'],
    influences: ['Ethiopian folk tradition', 'Azmari music']
  },

  {
    id: 'bizunesh-bekele',
    name: 'Bizunesh Bekele',
    amharicName: 'ብዙነሽ በቀለ',
    nickname: 'First Lady of Addis / Ethiopian Aretha Franklin',
    era: 'Golden Era',
    birthYear: 1936,
    type: 'vocalist',
    signature: 'Soulful powerful vocals in multiple Ethiopian languages',
    prompt: 'Bizunesh Bekele vocal style, soulful Ethiopian female voice, powerful emotional delivery, 1960s 1970s golden age, multilingual Amharic Oromigna',
    associatedScales: ['tizita-major', 'tizita-minor', 'bati-major'],
    bpmRange: [70, 110],
    genres: ['Ethiopian Soul', 'Traditional', 'Ballad'],
    influences: ['Aretha Franklin', 'Ethiopian folk'],
    collaborators: ['Imperial Body Guard Band', 'Dahlak Band']
  },
  {
    id: 'hirut-bekele',
    name: 'Hirut Bekele',
    amharicName: 'ህሩት በቀለ',
    era: 'Golden Era',
    type: 'vocalist',
    signature: 'Captivating voice spanning traditional, modern, and religious genres',
    prompt: 'Hirut Bekele Ethiopian vocal style, captivating emotional voice, diverse repertoire, traditional modern religious',
    associatedScales: ['tizita-major', 'ambassel', 'bati-minor'],
    bpmRange: [65, 105],
    genres: ['Traditional', 'Religious', 'Modern Ethiopian']
  },
  {
    id: 'ali-birra',
    name: 'Ali Birra',
    amharicName: 'ዓሊ ቢራ',
    nickname: 'Father of Oromo Music',
    era: 'Golden Era',
    birthYear: 1947,
    region: 'Dire Dawa (Oromo)',
    type: 'vocalist',
    signature: 'Oromo music pioneer, lyrical depth, social justice themes',
    prompt: 'Ali Birra Oromo music style, Ethiopian Oromo vocals, lyrical depth, social justice, cultural pride, Oromiffa language, pastoral celebration',
    associatedScales: ['bati-major', 'anchihoye'],
    bpmRange: [85, 120],
    genres: ['Oromo Traditional', 'Ethiopian Pop', 'Social Music'],
    influences: ['Oromo folk tradition']
  },
  {
    id: 'emahoy-tsegue-maryam',
    name: 'Emahoy Tsegué-Maryam Guèbrou',
    amharicName: 'እማሆይ ጽጌ ማርያም ገብሩ',
    era: 'Golden Era',
    birthYear: 1923,
    deathYear: 2023,
    type: 'instrumentalist',
    instruments: ['piano'],
    signature: 'Classical piano with Ethiopian modal essence, meditative spiritual',
    prompt: 'Emahoy Tsegue-Maryam piano style, Ethiopian classical piano, meditative spiritual, Western classical Ethiopian fusion, contemplative serene, monastic devotion',
    negativePrompt: 'drums, percussion, loud, fast',
    associatedScales: ['ambassel', 'tizita-minor'],
    bpmRange: [40, 80],
    genres: ['Ethiopian Classical', 'Spiritual', 'Contemplative'],
    influences: ['Western classical', 'Ethiopian Orthodox music']
  },
  {
    id: 'neway-debebe',
    name: 'Neway Debebe',
    amharicName: 'ነዋይ ደበበ',
    era: 'Golden Era/Derg Era',
    type: 'vocalist',
    signature: 'Wax and Gold double-meaning lyrics, political subtlety',
    prompt: 'Neway Debebe Ethiopian style, Wax and Gold lyrical tradition, political subtlety, 1980s Ethiopian pop, double meaning poetry',
    associatedScales: ['tizita-major', 'bati-major'],
    bpmRange: [90, 120],
    genres: ['Ethiopian Pop', 'Political', 'Traditional Fusion']
  },
  {
    id: 'getachew-kassa',
    name: 'Getachew Kassa',
    amharicName: 'ጌታቸው ካሣ',
    era: 'Golden Era',
    type: 'vocalist',
    signature: 'Unique groovy style, rhythmic hand and feet movements',
    prompt: 'Getachew Kassa Ethiopian groove style, rhythmic funky, 1970s Addis Ababa, unique vocal delivery, dance-oriented',
    associatedScales: ['bati-major', 'anchihoye', 'tizita-major'],
    bpmRange: [100, 135],
    genres: ['Ethio-Funk', 'Ethio-Soul', 'Dance']
  }
];


// ═══════════════════════════════════════════════════════════════
// MODERN ERA ARTISTS (1990s-Present)
// ═══════════════════════════════════════════════════════════════

export const MODERN_ERA_ARTISTS: EthiopianArtistProfile[] = [
  {
    id: 'aster-aweke',
    name: 'Aster Aweke',
    amharicName: 'አስቴር አወቀ',
    era: 'Modern',
    birthYear: 1959,
    region: 'Gondar',
    type: 'vocalist',
    signature: 'Powerful emotive voice, traditional-global fusion',
    prompt: 'Aster Aweke Ethiopian pop style, powerful emotive female vocals, traditional Ethiopian global pop fusion, international world music, dynamic stage presence',
    associatedScales: ['tizita-major', 'tizita-minor', 'bati-major'],
    bpmRange: [85, 130],
    genres: ['Ethiopian Pop', 'World Music', 'Traditional Fusion'],
    influences: ['Ethiopian folk', 'Global pop', 'R&B']
  },
  {
    id: 'gigi',
    name: 'Gigi (Ejigayehu Shibabaw)',
    amharicName: 'እጅጋየሁ ሽባባው',
    era: 'Modern',
    birthYear: 1974,
    region: 'Chagni',
    type: 'vocalist',
    signature: 'Experimental world music, contemporary Habesha fusion',
    prompt: 'Gigi Ethiopian world music style, experimental contemporary Habesha, global fusion, avant-garde Ethiopian, jazz collaboration, international production',
    associatedScales: ['ambassel', 'tizita-minor', 'bati-minor'],
    bpmRange: [80, 125],
    genres: ['World Music', 'Experimental', 'Jazz Fusion', 'Contemporary'],
    influences: ['Ethiopian Orthodox music', 'Jazz', 'Electronic'],
    collaborators: ['Herbie Hancock', 'Bill Laswell']
  },
  {
    id: 'teddy-afro',
    name: 'Teddy Afro (Tewodros Kassahun)',
    amharicName: 'ቴዲ አፍሮ',
    era: 'Modern',
    birthYear: 1976,
    region: 'Addis Ababa',
    type: 'vocalist',
    signature: 'Anthemic patriotic songs, reggae-Ethiopian fusion, unity themes',
    prompt: 'Teddy Afro Ethiopian pop rock style, anthemic patriotic, reggae Ethiopian fusion, modern Habesha, unity pan-African themes, stadium rock energy',
    associatedScales: ['tizita-major', 'bati-major', 'anchihoye'],
    bpmRange: [90, 130],
    genres: ['Ethiopian Pop', 'Reggae Fusion', 'Rock', 'Patriotic'],
    influences: ['Bob Marley', 'Ethiopian tradition', 'Rock']
  },
  {
    id: 'gossaye-tesfaye',
    name: 'Gossaye Tesfaye',
    amharicName: 'ጎሳዬ ተስፋዬ',
    era: 'Modern',
    type: 'vocalist',
    signature: 'Traditional-modern bridge, authentic Ethiopian pop',
    prompt: 'Gossaye Tesfaye Ethiopian pop style, traditional modern bridge, authentic Habesha sound, romantic ballads',
    associatedScales: ['tizita-major', 'tizita-minor'],
    bpmRange: [80, 115],
    genres: ['Ethiopian Pop', 'Traditional Fusion', 'Ballad']
  },
  {
    id: 'abush-zeleke',
    name: 'Abush Zeleke',
    amharicName: 'አቡሽ ዘለቀ',
    era: 'Modern',
    type: 'vocalist',
    signature: 'Fresh modern Ethiopian sound, youth appeal',
    prompt: 'Abush Zeleke modern Ethiopian style, fresh contemporary Habesha, youth-oriented, modern production, traditional essence',
    associatedScales: ['tizita-major', 'bati-major', 'anchihoye'],
    bpmRange: [95, 130],
    genres: ['Modern Ethiopian Pop', 'Contemporary', 'Dance']
  },
  {
    id: 'michael-belayneh',
    name: 'Michael Belayneh',
    amharicName: 'ሚካኤል በላይነህ',
    era: 'Modern',
    type: 'vocalist',
    signature: 'Smooth romantic vocals, contemporary Ethiopian ballad',
    prompt: 'Michael Belayneh Ethiopian romantic style, smooth contemporary vocals, modern Ethiopian ballad, love songs',
    associatedScales: ['tizita-major', 'tizita-minor'],
    bpmRange: [70, 105],
    genres: ['Ethiopian Pop', 'Ballad', 'Romantic']
  },
  {
    id: 'muluken-melesse',
    name: 'Muluken Melesse',
    amharicName: 'ሙሉቀን መለሰ',
    era: 'Modern',
    type: 'vocalist',
    signature: 'Modern Ethiopian pop, touring artist',
    prompt: 'Muluken Melesse Ethiopian pop style, modern Habesha sound, contemporary arrangements, touring artist energy',
    associatedScales: ['tizita-major', 'bati-major'],
    bpmRange: [85, 120],
    genres: ['Ethiopian Pop', 'Contemporary']
  }
];


// ═══════════════════════════════════════════════════════════════
// LEGENDARY ETHIOPIAN BANDS
// ═══════════════════════════════════════════════════════════════

export const ETHIOPIAN_BANDS: EthiopianBand[] = [
  {
    id: 'walias-band',
    name: 'Walias Band',
    amharicName: 'ዋሊያስ ባንድ',
    era: 'Golden Era',
    active: [1972, 1990],
    venue: 'Addis Ababa Hilton Hotel',
    prompt: 'Walias Band Ethiopian funk style, 1970s Addis Hilton residency, polyrhythmic funk groove, hard-hitting brass, Hailu Mergia organ, sophisticated jazz arrangements',
    signature: 'Polyrhythmic funk with hard brass and organ-led arrangements',
    keyMembers: ['Hailu Mergia', 'Girma Beyene', 'Moges Habte', 'Melake Gebre'],
    genres: ['Ethio-Jazz', 'Ethio-Funk', 'Soul Jazz'],
    bpmRange: [95, 135]
  },
  {
    id: 'roha-band',
    name: 'Roha Band',
    amharicName: 'ሮሃ ባንድ',
    era: 'Golden Era',
    active: [1970, 1985],
    prompt: 'Roha Band Ethiopian style, classic Addis Ababa nightclub sound, traditional modern fusion, backing band excellence, versatile arrangements',
    signature: 'Versatile backing band for top vocalists, club-ready grooves',
    keyMembers: [],
    genres: ['Ethio-Jazz', 'Ethiopian Pop', 'Soul'],
    bpmRange: [85, 125]
  },
  {
    id: 'dahlak-band',
    name: 'Dahlak Band',
    amharicName: 'ዳህላክ ባንድ',
    era: 'Golden Era',
    active: [1973, 1985],
    venue: 'Ghion Hotel',
    prompt: 'Dahlak Band Ethiopian jazz style, Ghion Hotel residency, improvisation-heavy, jazz-infused arrangements, Wede Harer Guzo sound',
    signature: 'Jazz-infused with heavy improvisation',
    keyMembers: ['Hailu Mergia'],
    genres: ['Ethio-Jazz', 'Improvisation', 'Fusion'],
    bpmRange: [80, 120]
  },
  {
    id: 'ibex-band',
    name: 'Ibex Band',
    amharicName: 'አይቤክስ ባንድ',
    era: 'Golden Era',
    active: [1970, 1982],
    prompt: 'Ibex Band Ethiopian funk soul style, Mahmoud Ahmed backing band, tight rhythm section, soulful grooves',
    signature: 'Tight rhythm section backing Mahmoud Ahmed',
    keyMembers: [],
    genres: ['Ethio-Soul', 'Ethio-Funk'],
    bpmRange: [80, 120]
  },
  {
    id: 'ethio-stars',
    name: 'Ethio Stars',
    amharicName: 'ኢትዮ ስታርስ',
    era: 'Golden Era',
    active: [1975, 1985],
    prompt: 'Ethio Stars band style, 1970s 1980s Ethiopian pop, nightclub energy, versatile repertoire, dance-oriented',
    signature: 'Nightclub-ready pop and dance music',
    keyMembers: ['Abegasu Shiota'],
    genres: ['Ethiopian Pop', 'Dance', 'Ethio-Funk'],
    bpmRange: [100, 140]
  },
  {
    id: 'police-orchestra',
    name: 'Imperial Body Guard Band / Police Orchestra',
    amharicName: 'የንጉሠ ነገሥት ዘበኛ ሙዚቃ',
    era: 'Golden Era',
    active: [1950, 1975],
    prompt: 'Ethiopian Police Orchestra style, Imperial era brass band, formal arrangements, orchestral Ethiopian, military precision',
    signature: 'Formal brass arrangements with Ethiopian melodies',
    keyMembers: ['Alemayehu Eshete'],
    genres: ['Orchestral', 'Brass Band', 'Ethiopian Pop'],
    bpmRange: [70, 110]
  },
  {
    id: 'venus-band',
    name: 'Venus Band',
    era: 'Golden Era',
    active: [1968, 1972],
    venue: 'Venus Club',
    prompt: 'Venus Band Ethiopian style, early Addis Ababa nightclub scene, pre-Walias funk jazz, foundational sound',
    signature: 'Foundational nightclub sound that evolved into Walias',
    keyMembers: ['Hailu Mergia'],
    genres: ['Ethio-Jazz', 'Nightclub'],
    bpmRange: [90, 125]
  },
  {
    id: 'admas',
    name: 'Admas',
    amharicName: 'አድማስ',
    era: 'Diaspora',
    active: [1981, 1990],
    venue: 'Washington D.C.',
    prompt: 'Admas band Ethiopian diaspora style, 1980s synthesizer drum machine, Sons of Ethiopia album, Ethiopian American fusion, nostalgic homesickness music',
    signature: 'Synthesizer and drum machine with golden era rearrangements',
    keyMembers: ['Tewodros Aklilu', 'Abegasu Shiota', 'Henock Temesgen'],
    genres: ['Ethiopian Pop', 'Synth-Fusion', 'Diaspora'],
    bpmRange: [95, 125]
  },
  {
    id: 'either-orchestra',
    name: 'Either/Orchestra',
    era: 'Revival',
    active: [1985, 2020],
    prompt: 'Either Orchestra Ethiopian jazz collaboration, American big band meets Ethio-jazz, Mulatu Astatke collaboration, revival sound',
    signature: 'American big band interpreting Ethio-jazz classics',
    keyMembers: ['Russ Gershon'],
    genres: ['Ethio-Jazz', 'Big Band', 'Jazz'],
    bpmRange: [85, 130]
  },
  {
    id: 'akale-wube',
    name: 'Akalé Wubé',
    era: 'Revival',
    active: [2003, 2025],
    prompt: 'Akale Wube French Ethiopian revival, European Ethio-jazz interpretation, Girma Beyene collaboration, modern production golden era sound',
    signature: 'European band reviving golden era sound',
    keyMembers: [],
    genres: ['Ethio-Jazz Revival', 'World Music'],
    bpmRange: [85, 120]
  }
];


// ═══════════════════════════════════════════════════════════════
// STYLE FUSION PRESETS - Combine Artists + Scales + Bands
// ═══════════════════════════════════════════════════════════════

export interface StyleFusion {
  id: string;
  name: string;
  description: string;
  artists: string[];
  bands?: string[];
  scales: string[];
  instruments: string[];
  bpm: number;
  prompt: string;
  negativePrompt: string;
  mood: string;
}

export const STYLE_FUSIONS: StyleFusion[] = [
  {
    id: 'classic-tizita-mahmoud',
    name: 'Tizita with Mahmoud Ahmed Style',
    description: 'Deep soulful Tizita in the style of the master',
    artists: ['mahmoud-ahmed'],
    bands: ['ibex-band', 'roha-band'],
    scales: ['tizita-minor', 'tizita-major'],
    instruments: ['krar', 'masenqo', 'kebero'],
    bpm: 85,
    prompt: 'Mahmoud Ahmed Tizita style, deep Ethiopian soul, emotional melancholy, Ere Mela Mela era, soulful groove, nostalgic longing, 1970s golden age Addis Ababa',
    negativePrompt: 'fast tempo, electronic, modern pop, Arabic, Egyptian',
    mood: 'Melancholic Nostalgic'
  },
  {
    id: 'mulatu-vibes',
    name: 'Mulatu Astatke Ethio-Jazz',
    description: 'Classic Ethio-Jazz with vibraphone lead',
    artists: ['mulatu-astatke'],
    bands: ['walias-band'],
    scales: ['bati-major', 'tizita-major', 'anchihoye'],
    instruments: ['krar-electric', 'kebero', 'washint'],
    bpm: 105,
    prompt: 'Mulatu Astatke Ethio-Jazz, vibraphone lead melody, 1970s Addis Ababa golden era, Latin jazz fusion, sophisticated modal jazz, pentatonic improvisation, cool jazz feel',
    negativePrompt: 'vocals, singing, modern pop, electronic beats',
    mood: 'Cool Sophisticated'
  },
  {
    id: 'walias-funk',
    name: 'Walias Band Funk Groove',
    description: 'Hard-hitting polyrhythmic funk from the Hilton',
    artists: ['hailu-mergia', 'girma-beyene'],
    bands: ['walias-band'],
    scales: ['bati-major', 'anchihoye'],
    instruments: ['krar-electric', 'kebero', 'atamo'],
    bpm: 120,
    prompt: 'Walias Band funk style, Addis Hilton 1970s, polyrhythmic groove, Hailu Mergia organ, hard-hitting brass, funky bass lines, dance floor energy',
    negativePrompt: 'slow, ballad, acoustic only, Arabic',
    mood: 'Funky Energetic'
  },
  {
    id: 'roha-soul',
    name: 'Roha Band Soul Session',
    description: 'Soulful nightclub sound from Roha Band era',
    artists: ['mahmoud-ahmed', 'alemayehu-eshete'],
    bands: ['roha-band'],
    scales: ['tizita-major', 'bati-major'],
    instruments: ['krar', 'masenqo', 'kebero'],
    bpm: 95,
    prompt: 'Roha Band Ethiopian soul style, nightclub Addis Ababa, soulful grooves, backing band excellence, classic Ethiopian pop arrangements',
    negativePrompt: 'electronic, modern, fast tempo',
    mood: 'Soulful Smooth'
  },
  {
    id: 'ethio-stars-dance',
    name: 'Ethio Stars Dance Party',
    description: 'High-energy dance music from Ethio Stars era',
    artists: ['alemayehu-eshete', 'getachew-kassa'],
    bands: ['ethio-stars'],
    scales: ['anchihoye', 'bati-major'],
    instruments: ['krar-electric', 'kebero', 'atamo'],
    bpm: 130,
    prompt: 'Ethio Stars dance party style, 1980s Ethiopian nightclub, high energy dance floor, Eskista rhythm, celebratory festive, funky grooves',
    negativePrompt: 'slow, sad, melancholic, ballad',
    mood: 'Celebratory Dance'
  },
  {
    id: 'spiritual-begena',
    name: 'Spiritual Begena Meditation',
    description: 'Sacred contemplative music with Begena harp',
    artists: ['emahoy-tsegue-maryam'],
    scales: ['ambassel', 'tizita-minor'],
    instruments: ['begena', 'washint'],
    bpm: 55,
    prompt: 'Ethiopian Begena spiritual meditation, King David harp, Ambassel scale, sacred contemplative, Orthodox church influence, deep buzzing drone, peaceful serene',
    negativePrompt: 'drums, fast, dance, electronic, loud',
    mood: 'Spiritual Meditative'
  },
  {
    id: 'azmari-traditional',
    name: 'Azmari Bet Traditional',
    description: 'Traditional Azmari minstrel house music',
    artists: ['asnaketch-worku'],
    scales: ['tizita-minor', 'ambassel'],
    instruments: ['masenqo', 'krar', 'washint'],
    bpm: 80,
    prompt: 'Ethiopian Azmari bet traditional style, minstrel house music, Masenqo fiddle lead, improvised storytelling, Amhara tradition, call and response',
    negativePrompt: 'electronic, modern, Western instruments, fast dance',
    mood: 'Traditional Intimate'
  },
  {
    id: 'teddy-afro-anthem',
    name: 'Teddy Afro Patriotic Anthem',
    description: 'Modern anthemic Ethiopian pop with reggae influence',
    artists: ['teddy-afro'],
    scales: ['tizita-major', 'bati-major'],
    instruments: ['krar-electric', 'kebero'],
    bpm: 110,
    prompt: 'Teddy Afro anthemic style, Ethiopian reggae fusion, patriotic unity themes, stadium rock energy, modern production, pan-African message',
    negativePrompt: 'sad, melancholic, slow, traditional only',
    mood: 'Anthemic Uplifting'
  },
  {
    id: 'gigi-experimental',
    name: 'Gigi World Fusion',
    description: 'Experimental contemporary Ethiopian world music',
    artists: ['gigi'],
    scales: ['ambassel', 'bati-minor'],
    instruments: ['krar', 'begena', 'washint'],
    bpm: 95,
    prompt: 'Gigi Ethiopian experimental world music, contemporary Habesha avant-garde, jazz collaboration, international production, spiritual modern fusion',
    negativePrompt: 'traditional only, simple, predictable',
    mood: 'Experimental Contemporary'
  },
  {
    id: 'shellela-power',
    name: 'Shellela War Chant Power',
    description: 'Explosive saxophone in the style of Getatchew Mekurya',
    artists: ['getatchew-mekurya'],
    scales: ['bati-major', 'anchihoye'],
    instruments: ['kebero', 'atamo'],
    bpm: 140,
    prompt: 'Getatchew Mekurya Shellela style, Ethiopian war chant saxophone, explosive avant-garde, raw powerful brass, pentatonic sax improvisation, warrior energy',
    negativePrompt: 'soft, gentle, smooth jazz, quiet',
    mood: 'Powerful Raw'
  }
];

// ═══════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ═══════════════════════════════════════════════════════════════

export const ALL_ARTISTS = [...GOLDEN_ERA_ARTISTS, ...MODERN_ERA_ARTISTS];

export function getArtistById(id: string): EthiopianArtistProfile | undefined {
  return ALL_ARTISTS.find(a => a.id === id);
}

export function getBandById(id: string): EthiopianBand | undefined {
  return ETHIOPIAN_BANDS.find(b => b.id === id);
}

export function getStyleFusionById(id: string): StyleFusion | undefined {
  return STYLE_FUSIONS.find(s => s.id === id);
}

export function getArtistsByEra(era: 'Golden Era' | 'Modern'): EthiopianArtistProfile[] {
  return ALL_ARTISTS.filter(a => a.era === era || a.era.includes(era));
}

export function getArtistsByGenre(genre: string): EthiopianArtistProfile[] {
  return ALL_ARTISTS.filter(a => a.genres.some(g => g.toLowerCase().includes(genre.toLowerCase())));
}

export function searchArtists(query: string): EthiopianArtistProfile[] {
  const q = query.toLowerCase();
  return ALL_ARTISTS.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.amharicName?.includes(query) ||
    a.nickname?.toLowerCase().includes(q) ||
    a.genres.some(g => g.toLowerCase().includes(q))
  );
}
