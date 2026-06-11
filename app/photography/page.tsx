'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'

const CATEGORIES = ['All', 'Weddings', 'Portraits', 'Ceremonies', 'Pre-Wedding']

const PHOTOS = [
  { id: 1, category: 'Weddings',     label: 'Sacred Vows',          location: 'Udaipur',    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=85&auto=format&fit=crop', aspect: '3/4' },
  { id: 2, category: 'Portraits',    label: 'Bridal Glow',           location: 'Jaipur',     src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900&q=85&auto=format&fit=crop', aspect: '4/5' },
  { id: 3, category: 'Ceremonies',   label: 'First Dance',           location: 'Mumbai',     src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=900&q=85&auto=format&fit=crop', aspect: '4/3' },
  { id: 4, category: 'Pre-Wedding',  label: 'Quiet Moments',         location: 'Delhi',      src: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=900&q=85&auto=format&fit=crop', aspect: '3/4' },
  { id: 5, category: 'Weddings',     label: 'The Ceremony',          location: 'Jaipur',     src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900&q=85&auto=format&fit=crop', aspect: '4/5' },
  { id: 6, category: 'Ceremonies',   label: 'Mehendi Magic',         location: 'Punjab',     src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=900&q=85&auto=format&fit=crop', aspect: '1/1' },
  { id: 7, category: 'Weddings',     label: 'The Embrace',           location: 'Kerala',     src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=900&q=85&auto=format&fit=crop', aspect: '4/3' },
  { id: 8, category: 'Pre-Wedding',  label: 'Wanderers',             location: 'Himachal',   src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&q=85&auto=format&fit=crop', aspect: '4/5' },
  { id: 9, category: 'Portraits',    label: 'Reception Lights',      location: 'Bangalore',  src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900&q=85&auto=format&fit=crop', aspect: '3/4' },
  { id: 10, category: 'Portraits',   label: 'Bridal Portrait',       location: 'Hyderabad',  src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900&q=85&auto=format&fit=crop', aspect: '4/5' },
  { id: 11, category: 'Pre-Wedding', label: 'Soft Light',            location: 'Pondicherry',src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=900&q=85&auto=format&fit=crop', aspect: '1/1' },
  { id: 12, category: 'Ceremonies',  label: 'Sangeet Night',         location: 'Chandigarh', src: 'https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=900&q=85&auto=format&fit=crop', aspect: '3/4' },
  { id: 13, category: 'Weddings',    label: 'Golden Vows',           location: 'Goa',        src: 'https://images.unsplash.com/photo-1583939411023-14783179e581?w=900&q=85&auto=format&fit=crop', aspect: '4/3' },
  { id: 14, category: 'Portraits',   label: 'Timeless Love',         location: 'Mysore',     src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=900&q=85&auto=format&fit=crop', aspect: '4/5' },
  { id: 15, category: 'Pre-Wedding', label: 'Among the Palms',       location: 'Kerala',     src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=900&q=85&auto=format&fit=crop', aspect: '3/4' },
]

export default function PhotographyPage() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState<typeof PHOTOS[0] | null>(null)
  const filtered = active === 'All' ? PHOTOS : PHOTOS.filter(p => p.category === active)

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
        {/* BG photo hint */}
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=40&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="flex items-center gap-3 mb-6 sm:mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.4em] uppercase">Photography · 2017–2024</span>
          </motion.div>

          <RevealText text="Wedding" className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black text-white leading-[0.85] tracking-tight" as="h1" delay={0.7} />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black leading-[1.25] tracking-tight italic"
              style={{ fontFamily: 'Playfair Display, serif', background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Photography
            </motion.div>
          </div>

          <motion.p className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }}>
            Every frame is a whisper from the heart. Our best images — each one a moment that will be treasured for a lifetime.
          </motion.p>
        </div>
      </section>

      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Photography · Portraits · Ceremonies · Pre-Wedding" speed={40} />
      </div>

      {/* Filter + Grid */}
      <section className="py-10 sm:py-14 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filter */}
          <motion.div className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-14 items-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)}
                className="relative px-4 sm:px-6 py-2 text-xs tracking-[0.25em] sm:tracking-[0.3em] uppercase font-medium transition-all duration-300 touch-manipulation">
                {active === cat && <motion.div layoutId="photo-tab-bg" className="absolute inset-0 bg-red-500" transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} />}
                <span className={`relative z-10 transition-colors duration-300 ${active === cat ? 'text-white' : 'text-gray-400 hover:text-white'}`}>{cat}</span>
                {active !== cat && <span className="absolute inset-0 border border-white/10 hover:border-white/30 transition-colors duration-300" />}
              </button>
            ))}
            <span className="ml-auto text-gray-600 text-xs tracking-widest uppercase hidden sm:block">{filtered.length} photos</span>
          </motion.div>

          {/* Masonry */}
          <AnimatePresence mode="wait">
            <motion.div key={active} className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              {filtered.map((photo, i) => (
                <motion.div key={photo.id}
                  className="relative overflow-hidden group cursor-pointer break-inside-avoid"
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                  onClick={() => setLightbox(photo)}
                >
                  <div className="relative overflow-hidden" style={{ aspectRatio: photo.aspect }}>
                    <img src={photo.src} alt={photo.label} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 border border-transparent group-hover:border-red-500/30 transition-colors duration-500 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
                      <p className="text-gray-300 text-[10px] tracking-[0.3em] uppercase mb-1">{photo.location}</p>
                      <h3 className="text-white text-base sm:text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>{photo.label}</h3>
                    </div>
                    <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div className="fixed inset-0 z-[10000] bg-black/98 flex items-center justify-center p-4 md:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}>
            <motion.div className="relative w-full max-w-4xl"
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }} transition={{ duration: 0.35 }}
              onClick={e => e.stopPropagation()}>
              <button className="absolute -top-10 right-0 text-gray-400 hover:text-white text-xs tracking-[0.3em] uppercase flex items-center gap-2"
                onClick={() => setLightbox(null)}>
                Close <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <img src={lightbox.src.replace('w=900', 'w=1600')} alt={lightbox.label} className="w-full max-h-[75vh] object-contain" />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="text-white text-lg sm:text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>{lightbox.label}</h3>
                  <p className="text-gray-400 text-sm mt-0.5">{lightbox.location} · {lightbox.category}</p>
                </div>
                <div className="text-red-400 text-[10px] tracking-[0.3em] uppercase hidden sm:block">Photoholic Studio</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
