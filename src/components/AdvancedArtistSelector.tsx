'use client';

import { useState, useMemo } from 'react';
import { Search, Star, Music, Users, Mic2, Guitar, Crown, Sparkles } from 'lucide-react';
import { 
  GOLDEN_ERA_ARTISTS, 
  MODERN_ERA_ARTISTS, 
  ETHIOPIAN_BANDS,
  STYLE_FUSIONS,
  ALL_ARTISTS,
  EthiopianArtistProfile,
  EthiopianBand,
  StyleFusion
} from '@/data/artists-database';
import { useEthioSunoStore } from '@/store/ethio-suno-store';

type TabType = 'legends' | 'modern' | 'bands' | 'fusions';

const ERA_ICONS = {
  legends: Crown,
  modern: Sparkles,
  bands: Users,
  fusions: Music,
};

export function AdvancedArtistSelector() {
  const [activeTab, setActiveTab] = useState<TabType>('legends');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtists, setSelectedArtists] = useState<string[]>([]);
  const [selectedBand, setSelectedBand] = useState<string | null>(null);
  const [selectedFusion, setSelectedFusion] = useState<string | null>(null);
  const { config, setConfig } = useEthioSunoStore();

  // Filter based on search
  const filteredLegends = useMemo(() => {
    if (!searchQuery) return GOLDEN_ERA_ARTISTS;
    const q = searchQuery.toLowerCase();
    return GOLDEN_ERA_ARTISTS.filter(a => 
      a.name.toLowerCase().includes(q) ||
      a.nickname?.toLowerCase().includes(q) ||
      a.genres.some(g => g.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredModern = useMemo(() => {
    if (!searchQuery) return MODERN_ERA_ARTISTS;
    const q = searchQuery.toLowerCase();
    return MODERN_ERA_ARTISTS.filter(a => 
      a.name.toLowerCase().includes(q) ||
      a.genres.some(g => g.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const filteredBands = useMemo(() => {
    if (!searchQuery) return ETHIOPIAN_BANDS;
    const q = searchQuery.toLowerCase();
    return ETHIOPIAN_BANDS.filter(b => 
      b.name.toLowerCase().includes(q) ||
      b.genres.some(g => g.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Apply artist style to config
  const applyArtistStyle = (artist: EthiopianArtistProfile) => {
    const isSelected = selectedArtists.includes(artist.id);
    
    if (isSelected) {
      setSelectedArtists(prev => prev.filter(id => id !== artist.id));
    } else {
      setSelectedArtists(prev => [...prev, artist.id]);
      
      // Update config with artist's style
      setConfig({
        primaryArtist: artist.id,
        scale: artist.associatedScales[0],
        bpm: Math.floor((artist.bpmRange[0] + artist.bpmRange[1]) / 2),
        customPrompt: artist.prompt,
      });
    }
  };

  // Apply band style
  const applyBandStyle = (band: EthiopianBand) => {
    setSelectedBand(band.id);
    setConfig({
      band: band.id,
      bpm: Math.floor((band.bpmRange[0] + band.bpmRange[1]) / 2),
      customPrompt: band.prompt,
    });
  };

  // Apply fusion preset
  const applyFusion = (fusion: StyleFusion) => {
    setSelectedFusion(fusion.id);
    setConfig({
      scale: fusion.scales[0],
      instruments: fusion.instruments,
      bpm: fusion.bpm,
      customPrompt: fusion.prompt,
    });
  };

  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: 'legends', label: 'Golden Era Legends', count: GOLDEN_ERA_ARTISTS.length },
    { id: 'modern', label: 'Modern Stars', count: MODERN_ERA_ARTISTS.length },
    { id: 'bands', label: 'Legendary Bands', count: ETHIOPIAN_BANDS.length },
    { id: 'fusions', label: 'Style Fusions', count: STYLE_FUSIONS.length },
  ];

  return (
    <div className="card">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Crown className="text-ethiopian-yellow" />
        Artist Style Control
      </h3>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search artists, bands, genres..."
          className="w-full pl-10 pr-4 py-2 bg-dark-700 rounded-lg border border-dark-600 focus:border-ethiopian-yellow focus:outline-none"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {tabs.map((tab) => {
          const Icon = ERA_ICONS[tab.id];
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-ethiopian-green text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {tab.label}
              <span className="text-xs opacity-60">({tab.count})</span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="max-h-96 overflow-y-auto space-y-2">
        {/* Golden Era Legends */}
        {activeTab === 'legends' && filteredLegends.map((artist) => (
          <ArtistCard 
            key={artist.id} 
            artist={artist} 
            isSelected={selectedArtists.includes(artist.id)}
            onClick={() => applyArtistStyle(artist)}
          />
        ))}

        {/* Modern Stars */}
        {activeTab === 'modern' && filteredModern.map((artist) => (
          <ArtistCard 
            key={artist.id} 
            artist={artist} 
            isSelected={selectedArtists.includes(artist.id)}
            onClick={() => applyArtistStyle(artist)}
          />
        ))}

        {/* Bands */}
        {activeTab === 'bands' && filteredBands.map((band) => (
          <BandCard 
            key={band.id} 
            band={band} 
            isSelected={selectedBand === band.id}
            onClick={() => applyBandStyle(band)}
          />
        ))}

        {/* Style Fusions */}
        {activeTab === 'fusions' && STYLE_FUSIONS.map((fusion) => (
          <FusionCard 
            key={fusion.id} 
            fusion={fusion} 
            isSelected={selectedFusion === fusion.id}
            onClick={() => applyFusion(fusion)}
          />
        ))}
      </div>

      {/* Selected Summary */}
      {selectedArtists.length > 0 && (
        <div className="mt-4 pt-4 border-t border-dark-600">
          <p className="text-sm text-gray-400 mb-2">Selected Influences:</p>
          <div className="flex flex-wrap gap-2">
            {selectedArtists.map(id => {
              const artist = ALL_ARTISTS.find(a => a.id === id);
              return artist ? (
                <span key={id} className="px-3 py-1 bg-ethiopian-green/20 text-ethiopian-green rounded-full text-sm">
                  {artist.name}
                </span>
              ) : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Artist Card Component
function ArtistCard({ 
  artist, 
  isSelected, 
  onClick 
}: { 
  artist: EthiopianArtistProfile; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-lg text-left transition-all ${
        isSelected 
          ? 'bg-ethiopian-green/20 border-2 border-ethiopian-green' 
          : 'bg-dark-700 border-2 border-transparent hover:border-dark-500'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-semibold">{artist.name}</h4>
            {artist.nickname && (
              <span className="text-xs text-ethiopian-yellow">"{artist.nickname}"</span>
            )}
          </div>
          <p className="text-sm text-gray-400">{artist.amharicName}</p>
          <p className="text-xs text-gray-500 mt-1">{artist.signature}</p>
          
          {/* Genres */}
          <div className="flex flex-wrap gap-1 mt-2">
            {artist.genres.slice(0, 3).map((genre) => (
              <span key={genre} className="px-2 py-0.5 bg-dark-600 rounded text-xs text-gray-400">
                {genre}
              </span>
            ))}
          </div>
        </div>
        
        {/* Era Badge */}
        <div className="text-right">
          <span className="text-xs text-gray-500">{artist.era}</span>
          {artist.birthYear && (
            <p className="text-xs text-gray-600">
              {artist.birthYear}{artist.deathYear ? `-${artist.deathYear}` : ''}
            </p>
          )}
        </div>
      </div>
      
      {/* BPM Range */}
      <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
        <span>BPM: {artist.bpmRange[0]}-{artist.bpmRange[1]}</span>
        <span>Scales: {artist.associatedScales.join(', ')}</span>
      </div>
    </button>
  );
}


// Band Card Component
function BandCard({ 
  band, 
  isSelected, 
  onClick 
}: { 
  band: EthiopianBand; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-lg text-left transition-all ${
        isSelected 
          ? 'bg-ethiopian-yellow/20 border-2 border-ethiopian-yellow' 
          : 'bg-dark-700 border-2 border-transparent hover:border-dark-500'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Users size={16} className="text-ethiopian-yellow" />
            <h4 className="font-semibold">{band.name}</h4>
          </div>
          {band.amharicName && (
            <p className="text-sm text-gray-400">{band.amharicName}</p>
          )}
          <p className="text-xs text-gray-500 mt-1">{band.signature}</p>
          
          {/* Venue */}
          {band.venue && (
            <p className="text-xs text-ethiopian-green mt-1">📍 {band.venue}</p>
          )}
          
          {/* Genres */}
          <div className="flex flex-wrap gap-1 mt-2">
            {band.genres.map((genre) => (
              <span key={genre} className="px-2 py-0.5 bg-dark-600 rounded text-xs text-gray-400">
                {genre}
              </span>
            ))}
          </div>
        </div>
        
        {/* Era & Years */}
        <div className="text-right">
          <span className="text-xs text-gray-500">{band.era}</span>
          <p className="text-xs text-gray-600">
            {band.active[0]}-{band.active[1]}
          </p>
        </div>
      </div>
      
      {/* Key Members */}
      {band.keyMembers.length > 0 && (
        <div className="mt-2 text-xs text-gray-500">
          <span className="text-gray-600">Key Members:</span> {band.keyMembers.join(', ')}
        </div>
      )}
    </button>
  );
}

// Fusion Preset Card Component
function FusionCard({ 
  fusion, 
  isSelected, 
  onClick 
}: { 
  fusion: StyleFusion; 
  isSelected: boolean; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-lg text-left transition-all ${
        isSelected 
          ? 'bg-ethiopian-red/20 border-2 border-ethiopian-red' 
          : 'bg-dark-700 border-2 border-transparent hover:border-dark-500'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={16} className="text-ethiopian-red" />
            <h4 className="font-semibold">{fusion.name}</h4>
          </div>
          <p className="text-sm text-gray-400">{fusion.description}</p>
          
          {/* Mood */}
          <span className="inline-block mt-2 px-2 py-0.5 bg-ethiopian-red/20 text-ethiopian-red rounded text-xs">
            {fusion.mood}
          </span>
        </div>
        
        <div className="text-right">
          <span className="text-sm font-mono text-ethiopian-yellow">{fusion.bpm} BPM</span>
        </div>
      </div>
      
      {/* Details */}
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-500">
        <div>
          <span className="text-gray-600">Artists:</span>
          <p>{fusion.artists.map(id => ALL_ARTISTS.find(a => a.id === id)?.name).filter(Boolean).join(', ')}</p>
        </div>
        <div>
          <span className="text-gray-600">Scales:</span>
          <p>{fusion.scales.join(', ')}</p>
        </div>
        <div>
          <span className="text-gray-600">Instruments:</span>
          <p>{fusion.instruments.join(', ')}</p>
        </div>
        {fusion.bands && (
          <div>
            <span className="text-gray-600">Bands:</span>
            <p>{fusion.bands.map(id => ETHIOPIAN_BANDS.find(b => b.id === id)?.name).filter(Boolean).join(', ')}</p>
          </div>
        )}
      </div>
    </button>
  );
}
