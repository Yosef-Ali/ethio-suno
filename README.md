# Ethio-Suno — Ethiopian AI Music Generator

> **Status:** Concept prototype — full implementation requires hosted inference infrastructure.

![Ethio-Suno Screenshot](screenshot.png)

> AI-powered music generation for Ethiopian scales, legendary artist styles, and Golden Era band sounds.

**Tech Stack:** Next.js 14 · React · TypeScript · Tailwind CSS · Zustand · Replicate API (MusicGen) · Gemini AI

## 🎵 Features

### Ethiopian Music Styles
- **Quick Styles**: Pre-built presets for popular Ethiopian music styles
  - Tizita with Mahmoud Ahmed Style
  - Classic Mulatu Ethio-Jazz
  - Walias Band Funk Groove
  - Spiritual Begena Meditation
  - And more...

### Advanced Studio
- **Artist Selection**: Choose from Golden Era legends (Mulatu Astatke, Mahmoud Ahmed, Tilahun Gessesse) and modern stars (Teddy Afro, Gigi)
- **Band Styles**: Walias Band, Roha Band, Dahlak Band, Ethio Stars
- **Ethiopian Scales (Qenet)**: Tizita Major/Minor, Bati Major/Minor, Ambassel, Anchihoye
- **Traditional Instruments**: Krar, Masenqo, Kebero, Washint, Begena

### Comprehensive Artist Database
- 15+ Golden Era artists with detailed profiles
- 10+ Legendary Ethiopian bands
- Style fusion presets

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS with Ethiopian-themed colors
- **State Management**: Zustand
- **AI Music Generation**: Replicate API (Meta's MusicGen)

## 📝 Current Status

> **⚠️ Work in Progress**: Current AI music models (MusicGen, Lyria 2) lack training data for Ethiopian music's unique pentatonic scales and traditional instruments. The generated music doesn't accurately capture the authentic Ethiopian sound.

### Future Plans
- [ ] Wait for AI models with better Ethiopian/African music training
- [ ] Explore fine-tuning options for MusicGen
- [ ] Consider partnering with Ethiopian music labels for training data
- [ ] Add lyrics generation with Amharic support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ethio-suno.git
cd ethio-suno

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your REPLICATE_API_TOKEN to .env.local

# Run development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 🎨 Ethiopian Music Theory Reference

### The Five Qenet (Scales)
| Qenet | Amharic | Mood |
|-------|---------|------|
| Tizita Major | ትዝታ | Nostalgic, Warm |
| Tizita Minor | ትዝታ | Melancholic, Longing |
| Bati Major | ባቲ | Joyful, Celebratory |
| Bati Minor | ባቲ | Thoughtful, Reflective |
| Ambassel | አምባሰል | Spiritual, Contemplative |
| Anchihoye | አንጭ ሆዬ | Energetic, War-like |

### Traditional Instruments
- **Krar (ክራር)**: 5-6 string bowl lyre
- **Masenqo (ማሲንቆ)**: Single-string bowed fiddle
- **Kebero (ከበሮ)**: Double-headed drum
- **Washint (ዋሽንት)**: End-blown bamboo flute
- **Begena (በገና)**: 10-string bass lyre (King David's Harp)

## 📸 Screenshots

| Quick Styles | Advanced Studio |
|--------------|-----------------|
| ![Quick Styles](screenshot.png) | Coming soon |

## 🙏 Acknowledgments

- Ethiopian music legends who created the Golden Era sound
- [Éthiopiques](https://www.budamusique.com/) for preserving Ethiopian music history
- The Ethiopian diaspora music community

## 📄 License

MIT License - Feel free to use and modify for your projects.

---

**ኢትዮጵያ ሀገሬ** 🇪🇹

*Made with ❤️ for Ethiopian music lovers*
