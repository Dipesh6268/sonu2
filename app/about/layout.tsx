import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us — The Story Behind Photoholic Studio',
  description:
    'Founded in 2017 by film-obsessed storytellers. Meet the team behind 200+ weddings shot across 12 countries — our journey, our values, our craft.',
  keywords: ['about Photoholic Studio', 'wedding videographer team', 'wedding film studio India'],
  alternates: { canonical: 'https://photoholicstudio.com/about' },
  openGraph: {
    title: 'About Photoholic Studio',
    description: 'The story, team, and craft behind our cinematic wedding films.',
    url: 'https://photoholicstudio.com/about',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
