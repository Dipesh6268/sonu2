import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Header from './components/Header'
import CustomCursor from './components/CustomCursor'
import SmoothScroll from './components/SmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import WhatsAppButton from './components/WhatsAppButton'
import StructuredData from './components/StructuredData'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://photoholicstudio.com'),
  title: {
    default: 'Photoholic Studio — Cinematic Wedding Films & Photography',
    template: '%s · Photoholic Studio',
  },
  description:
    'Award-winning cinematic wedding videography and photography. We craft timeless love stories through the language of cinema. Based in India, shooting worldwide.',
  keywords: [
    'wedding videography',
    'wedding photography',
    'cinematic wedding films',
    'Photoholic Studio',
    'destination wedding',
    'Indian wedding photographer',
    'wedding cinematographer',
    'pre-wedding shoots',
  ],
  authors: [{ name: 'Photoholic Studio' }],
  creator: 'Photoholic Studio',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: 'Photoholic Studio — Cinematic Wedding Films',
    description: 'We craft timeless wedding stories. Award-winning cinematic films & photography.',
    url: 'https://photoholicstudio.com',
    siteName: 'Photoholic Studio',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/images/logo.png', width: 1200, height: 630, alt: 'Photoholic Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Photoholic Studio — Cinematic Wedding Films',
    description: 'We craft timeless wedding stories.',
    images: ['/images/logo.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
  alternates: {
    canonical: 'https://photoholicstudio.com',
  },
}

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body className="bg-black text-white overflow-x-hidden">
        {/* Skip to content for accessibility */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-red-500 focus:text-black focus:font-bold"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <div id="main">{children}</div>
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  )
}
