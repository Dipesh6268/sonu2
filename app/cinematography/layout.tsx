import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cinematography — Award-Winning Wedding Films',
  description:
    "Cinema-grade wedding films crafted with award-winning storytelling, color science, and emotional depth. View our best cinematography work.",
  keywords: ['wedding cinematography', 'cinematic wedding films', 'award-winning wedding videography', 'Photoholic Studio cinematography'],
  alternates: { canonical: 'https://photoholicstudio.com/cinematography' },
  openGraph: {
    title: 'Cinematography — Photoholic Studio',
    description: 'Award-winning cinematic wedding films.',
    url: 'https://photoholicstudio.com/cinematography',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
