// Brand Colors
export const COLORS = {
  primary: '#000000',
  accent: '#FF1E1E',
  text: '#FFFFFF',
  graySoft: '#A0A0A0',
  grayDark: '#111111',
} as const

// Typography
export const FONTS = {
  heading: 'Poppins, Montserrat, sans-serif',
  body: 'Inter, Open Sans, sans-serif',
} as const

// Spacing
export const SPACING = {
  section: '4rem',
  sectionSm: '2rem',
} as const

// Animation Durations
export const ANIMATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 1,
} as const

// Portfolio Items (Placeholder)
export const PORTFOLIO_ITEMS = [
  {
    id: 1,
    title: 'Wedding Film - The Johnsons',
    type: 'video',
    src: '/videos/portfolio-1.mp4',
    thumbnail: '/images/portfolio-1.svg',
  },
  {
    id: 2,
    title: 'Pre-Wedding Shoot',
    type: 'image',
    src: '/images/portfolio-2.jpg',
    thumbnail: '/images/portfolio-2.jpg',
  },
  {
    id: 3,
    title: 'Cinematic Highlights Reel',
    type: 'video',
    src: '/videos/portfolio-3.mp4',
    thumbnail: '/images/portfolio-3.jpg',
  },
  {
    id: 4,
    title: 'Wedding Ceremony',
    type: 'image',
    src: '/images/portfolio-4.jpg',
    thumbnail: '/images/portfolio-4.jpg',
  },
  {
    id: 5,
    title: 'Reception Highlights',
    type: 'video',
    src: '/videos/portfolio-5.mp4',
    thumbnail: '/images/portfolio-5.jpg',
  },
  {
    id: 6,
    title: 'Couple Portrait Session',
    type: 'image',
    src: '/images/portfolio-6.jpg',
    thumbnail: '/images/portfolio-6.jpg',
  },
] as const
