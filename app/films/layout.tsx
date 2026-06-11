import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Films — Cinematic Wedding Films & Stories',
  description:
    "Every film is a unique love story told through light, motion, and emotion. Explore Photoholic Studio's selected wedding films from 2017 to 2024.",
  keywords: ['wedding films', 'cinematic wedding videos', 'destination wedding films', 'best wedding videographers India'],
  alternates: { canonical: 'https://photoholicstudio.com/films' },
  openGraph: {
    title: 'Films & Stories — Photoholic Studio',
    description: 'Cinematic wedding films from across India and beyond.',
    url: 'https://photoholicstudio.com/films',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
