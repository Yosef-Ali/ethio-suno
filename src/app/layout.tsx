import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ethio-Suno | Ethiopian AI Music Generator',
  description: 'Generate authentic Ethiopian music with AI - Featuring Mulatu, Mahmoud Ahmed, Tilahun and more',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="text-white">{children}</body>
    </html>
  )
}
