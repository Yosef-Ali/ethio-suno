import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ethiopian: { green: '#078930', yellow: '#FCDD09', red: '#DA121A' },
        dark: { 900: '#0a0a0f', 800: '#12121a', 700: '#1a1a24', 600: '#24242f' }
      }
    }
  },
  plugins: []
}
export default config
