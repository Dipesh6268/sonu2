import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Portfolio — Wedding Moments Across India',
  description:
    'A curated collection of love stories captured across India — weddings, pre-wedding sessions, and intimate ceremonies.',
  keywords: ['wedding portfolio', 'wedding moments', 'India wedding photographer portfolio'],
  alternates: { canonical: 'https://photoholicstudio.com/portfolio' },
  openGraph: {
    title: 'Portfolio — Photoholic Studio',
    description: 'Curated love stories captured across India.',
    url: 'https://photoholicstudio.com/portfolio',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
