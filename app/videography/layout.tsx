import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Videography — Wedding Films, Highlight Reels & Pre-Wedding Videos',
  description:
    'Wedding videography across India. Highlight reels, ceremony coverage, pre-wedding films, and behind-the-scenes — every video tells a different love story.',
  keywords: ['wedding videography', 'highlight reels', 'wedding video', 'pre-wedding film', 'sangeet video', 'reception video'],
  alternates: { canonical: 'https://photoholicstudio.com/videography' },
  openGraph: {
    title: 'Videography — Photoholic Studio',
    description: 'Wedding videos, highlight reels, and pre-wedding films.',
    url: 'https://photoholicstudio.com/videography',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
