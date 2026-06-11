export const BRAND = {
  name: 'Photoholic Films',
  tagline: 'Crafting timeless wedding stories',
  subtitle: 'Cinematic Wedding Films & Photography',
  email: 'contact@photoholicfilms.com',
  phone: '+91 81025 58240',
  instagram: '@photoholic_films',
  instagramLink: 'https://www.instagram.com/photoholic_films?igsh=MTh3eXJyZmd0bDJrdA==',
  whatsapp: '918102558240',
  website: 'www.photoholicfilms.com',
}

// Verified Unsplash photo IDs for high-quality wedding imagery
const UNSPLASH = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

export const NAV = [
  { label: 'Home', href: '/' },
  {
    label: 'Films',
    href: '/films',
    dropdown: [
      { label: 'All Films', href: '/films' },
      { label: 'Cinematography', href: '/cinematography' },
      { label: 'Videography', href: '/videography' },
      { label: 'Photography', href: '/photography' },
    ],
  },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const FEATURED_FILMS = [
  {
    id: 'arjun-priya',
    title: 'Arjun & Priya',
    location: 'Udaipur, Rajasthan',
    duration: '4:32',
    year: '2024',
    description: 'A regal celebration set against the lakes of Udaipur. We followed Arjun and Priya from their first chai at sunrise to fireworks at midnight — every glance, every laugh, every quiet moment.',
    thumbnail: UNSPLASH('1519741497674-611481863552'),
    video: '/videos/film-1.mp4',
    preview: '/videos/preview-1.mp4',
    color: 'from-amber-900 to-rose-950',
  },
  {
    id: 'rohan-kavya',
    title: 'Rohan & Kavya',
    location: 'Goa, India',
    duration: '5:18',
    year: '2024',
    description: 'A beach destination wedding where the Arabian Sea was both the witness and the soundtrack. Sun, sand, and a love story written in cinema.',
    thumbnail: UNSPLASH('1511795409834-ef04bbd61622'),
    video: '/videos/film-2.mp4',
    preview: '/videos/preview-1.mp4',
    color: 'from-blue-900 to-indigo-950',
  },
  {
    id: 'vikram-ananya',
    title: 'Vikram & Ananya',
    location: 'Mumbai',
    duration: '6:04',
    year: '2023',
    description: 'A Bollywood-inspired wedding film with all the drama, color, and dance the city is famous for. Three days of magic in three minutes of cinema.',
    thumbnail: UNSPLASH('1606216794074-735e91aa2c92'),
    video: '/videos/film-3.mp4',
    preview: '/videos/preview-1.mp4',
    color: 'from-purple-900 to-pink-950',
  },
  {
    id: 'dev-meera',
    title: 'Dev & Meera',
    location: 'Jaipur, Rajasthan',
    duration: '3:47',
    year: '2023',
    description: 'A pink city palace wedding. Heritage, tradition, and a love that needed no translation — only the right lens.',
    thumbnail: UNSPLASH('1532712938310-34cb3982ef74'),
    video: '/videos/film-4.mp4',
    preview: '/videos/preview-1.mp4',
    color: 'from-rose-900 to-fuchsia-950',
  },
]

export const PORTFOLIO_IMAGES = [
  { id: 1, category: 'Weddings', label: 'Sacred Vows', location: 'Udaipur', src: UNSPLASH('1519741497674-611481863552') },
  { id: 2, category: 'Pre-Wedding', label: 'Golden Hour', location: 'Goa', src: UNSPLASH('1511795409834-ef04bbd61622') },
  { id: 3, category: 'Highlights', label: 'First Dance', location: 'Mumbai', src: UNSPLASH('1606216794074-735e91aa2c92') },
  { id: 4, category: 'Weddings', label: 'The Ceremony', location: 'Jaipur', src: UNSPLASH('1532712938310-34cb3982ef74') },
  { id: 5, category: 'Pre-Wedding', label: 'Quiet Moments', location: 'Delhi', src: UNSPLASH('1494774157365-9e04c6720e47') },
  { id: 6, category: 'Highlights', label: 'Mehendi Magic', location: 'Punjab', src: UNSPLASH('1583939003579-730e3918a45a') },
  { id: 7, category: 'Weddings', label: 'The Embrace', location: 'Kerala', src: UNSPLASH('1469371670807-013ccf25f16a') },
  { id: 8, category: 'Pre-Wedding', label: 'Wanderers', location: 'Himachal', src: UNSPLASH('1519225421980-715cb0215aed') },
  { id: 9, category: 'Highlights', label: 'Reception Lights', location: 'Bangalore', src: UNSPLASH('1511285560929-80b456fea0bc') },
  { id: 10, category: 'Weddings', label: 'Bridal Portrait', location: 'Hyderabad', src: UNSPLASH('1591604466107-ec97de577aff') },
  { id: 11, category: 'Pre-Wedding', label: 'Soft Light', location: 'Pondicherry', src: UNSPLASH('1519671482749-fd09be7ccebf') },
  { id: 12, category: 'Highlights', label: 'Sangeet Night', location: 'Chandigarh', src: UNSPLASH('1525258946800-98cfd641d0de') },
]

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya & Arjun',
    quote: "They didn't just shoot our wedding — they told our story. Every frame felt like poetry. We cry every time we watch our film.",
    location: 'Udaipur',
    rating: 5,
    image: UNSPLASH('1519741497674-611481863552', 600),
  },
  {
    id: 2,
    name: 'Kavya & Rohan',
    quote: "The most cinematic wedding film we've ever seen. Our family watches it every anniversary. Worth every rupee.",
    location: 'Goa',
    rating: 5,
    image: UNSPLASH('1511795409834-ef04bbd61622', 600),
  },
  {
    id: 3,
    name: 'Ananya & Vikram',
    quote: "Professional, creative, and emotionally intelligent. They captured moments we didn't even know were happening.",
    location: 'Mumbai',
    rating: 5,
    image: UNSPLASH('1606216794074-735e91aa2c92', 600),
  },
  {
    id: 4,
    name: 'Meera & Dev',
    quote: "We hired Photoholic for our heritage wedding and they elevated every tradition into art. Truly unforgettable.",
    location: 'Jaipur',
    rating: 5,
    image: UNSPLASH('1532712938310-34cb3982ef74', 600),
  },
]

export const PROCESS_STEPS = [
  { number: '01', title: 'Enquiry', description: 'Share your vision, dates, and dreams. We listen first.' },
  { number: '02', title: 'Planning', description: 'A custom shot list, mood board, and timeline tailored to you.' },
  { number: '03', title: 'Shooting', description: 'Cinematic storytelling on your most important day.' },
  { number: '04', title: 'Delivery', description: 'A premium 4K film and gallery delivered in 4–6 weeks.' },
]

export const WHY_US = [
  { title: 'Cinematic Storytelling', description: 'We craft emotional narratives, not just videos.' },
  { title: 'High-End Editing', description: 'Hollywood-grade color grading and sound design.' },
  { title: 'Emotional Narratives', description: 'We capture the feelings, not just the moments.' },
  { title: 'Premium Delivery', description: '4K films delivered in archival quality.' },
]

export const SERVICES = [
  {
    title: 'Wedding Films',
    duration: '2 days · 4–6 min film',
    items: ['Highlight Film', 'Full Ceremony', 'Drone Coverage', 'Live Streaming'],
    starting: '₹1,50,000',
  },
  {
    title: 'Pre-Wedding',
    duration: '1 day · 90 sec film',
    items: ['Concept Shoot', 'Multi-location', 'Wardrobe Direction', 'Same-day Edit'],
    starting: '₹75,000',
  },
  {
    title: 'Photography',
    duration: 'Per day · 300+ images',
    items: ['Editorial Album', 'High-res Gallery', 'Studio Portraits', 'Print Service'],
    starting: '₹1,00,000',
  },
]

export const STATS = [
  { number: '200+', label: 'Weddings shot' },
  { number: '12', label: 'Countries' },
  { number: '5★', label: 'Average rating' },
  { number: '8 yrs', label: 'In business' },
]
