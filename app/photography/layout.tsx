import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Photography — Wedding & Portrait Photography',
  description:
    'Editorial wedding photography across India. Browse our best images — sacred ceremonies, candid portraits, pre-wedding moments, and reception highlights.',
  keywords: ['wedding photography', 'Indian wedding photographer', 'pre-wedding shoot', 'wedding portraits', 'Photoholic Studio photography'],
  alternates: { canonical: 'https://photoholicstudio.com/photography' },
  openGraph: {
    title: 'Photography — Photoholic Studio',
    description: 'Editorial wedding photography across India.',
    url: 'https://photoholicstudio.com/photography',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
