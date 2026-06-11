import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact — Let\'s Create Your Wedding Story',
  description:
    'Ready to have your love story told? Get in touch with Photoholic Studio for cinematic wedding films and photography. We respond within 24 hours.',
  keywords: ['contact wedding videographer', 'book wedding cinematographer', 'wedding film enquiry'],
  alternates: { canonical: 'https://photoholicstudio.com/contact' },
  openGraph: {
    title: 'Contact — Photoholic Studio',
    description: "Let's create your wedding story.",
    url: 'https://photoholicstudio.com/contact',
    type: 'website',
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
