// Ethiopian Styles, Artists, Rhythms & Song Structures

import { EthiopianStyle, EthiopianArtist } from './ethiopian-music';

// Regional & Genre Styles
export const ETHIOPIAN_STYLES: EthiopianStyle[] = [
  {
    id: 'azmari',
    name: 'Azmari',
    region: 'Amhara',
    prompt: 'Ethiopian Azmari minstrel style, traditional Amhara storytelling, Masenqo and voice, improvisational',
    bpmRange: [80, 110]
  },
  {
    id: 'ethio-jazz',
    name: 'Ethio-Jazz',
    region: 'Addis Ababa',
    prompt: 'Ethio-Jazz 1970s Addis Ababa golden era, Mulatu Astatke style, jazz funk soul fusion, NOT Arabic NOT Egyptian',
    bpmRange: [90, 130]
  },
  {
    id: 'ethio-soul',
    name: 'Ethio-Soul',
    region: 'Addis Ababa',
    prompt: 'Ethiopian soul music, Mahmoud Ahmed style, deep groove tezeta, funk bass',
    bpmRange: [85, 115]
  },
  {
    id: 'eskista',
    name: 'Eskista Dance',
    region: 'Amhara',
    prompt: 'Ethiopian Eskista shoulder dance music, Amhara celebration, fast rhythmic, energetic',
    bpmRange: [120, 150]
  },
  {
    id: 'tigrigna',
    name: 'Tigrigna',
    region: 'Tigray',
    prompt: 'Tigrigna music northern Ethiopia highland, Habesha traditional, distinct melodic patterns',
    bpmRange: [90, 120]
  },
  {
    id: 'oromo',
    name: 'Oromo',
    region: 'Oromia',
    prompt: 'Oromo Ethiopian music, East African NOT Arabic, pastoral celebration, distinct rhythms',
    bpmRange: [95, 125]
  },
  {
    id: 'gurage',
    name: 'Gurage',
    region: 'Gurage Zone',
    prompt: 'Gurage Ethiopian music, central highlands traditional, celebratory dance',
    bpmRange: [110, 140]
  },
  {
    id: 'wollo',
    name: 'Wollo',
    region: 'Wollo',
    prompt: 'Wollo region Ethiopian music, Ambassel spiritual style, meditative beauty',
    bpmRange: [70, 100]
  },
  {
    id: 'church',
    name: 'Orthodox Church',
    prompt: 'Ethiopian Orthodox Tewahedo church music, Kebero drums, chanting, sacred ceremonial',
    bpmRange: [50, 80]
  },
  {
    id: 'modern-ethiopian',
    name: 'Modern Ethiopian Pop',
    prompt: 'Modern Ethiopian pop music, contemporary Habesha sound, traditional fusion electronic',
    bpmRange: [100, 130]
  }
];

// Legendary Artists Reference
export const ETHIOPIAN_ARTISTS: EthiopianArtist[] = [
  {
    id: 'mulatu',
    name: 'Mulatu Astatke',
    era: '1960s-present',
    prompt: 'Mulatu Astatke Ethio-Jazz style, 1970s Addis Ababa golden era, vibraphone latin jazz fusion',
    genres: ['Ethio-Jazz', 'Latin Jazz', 'Afro-Funk']
  },
  {
    id: 'tilahun',
    name: 'Tilahun Gessesse',
    era: '1960s-2009',
    prompt: 'Tilahun Gessesse vocal style, classic Ethiopian ballad, powerful emotional voice',
    genres: ['Ethiopian Pop', 'Ballad', 'Traditional']
  },
  {
    id: 'mahmoud',
    name: 'Mahmoud Ahmed',
    era: '1970s-present',
    prompt: 'Mahmoud Ahmed groove, Ethiopian soul funk Tezeta, deep emotional power',
    genres: ['Ethio-Soul', 'Ethio-Funk', 'Traditional']
  },
  {
    id: 'aster',
    name: 'Aster Aweke',
    era: '1980s-present',
    prompt: 'Aster Aweke style, modern Ethiopian pop traditional fusion, powerful female vocal',
    genres: ['Ethiopian Pop', 'World Music', 'Traditional Fusion']
  },
  {
    id: 'alemayehu',
    name: 'Alemayehu Eshete',
    era: '1960s-present',
    prompt: 'Alemayehu Eshete Ethiopian rock soul, Swinging Addis, energetic soulful',
    genres: ['Ethio-Soul', 'Ethio-Rock', 'Funk']
  },
  {
    id: 'gigi',
    name: 'Gigi (Ejigayehu Shibabaw)',
    era: '1990s-present',
    prompt: 'Gigi Ethiopian world music, contemporary Habesha experimental, global fusion',
    genres: ['World Music', 'Experimental', 'Jazz Fusion']
  },
  {
    id: 'teddy-afro',
    name: 'Teddy Afro',
    era: '2000s-present',
    prompt: 'Teddy Afro style, modern Ethiopian pop rock, anthemic patriotic, reggae influence',
    genres: ['Ethiopian Pop', 'Reggae Fusion', 'Rock']
  }
];
