'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'

const CATEGORIES = ['All', 'Highlight Reels', 'Ceremonies', 'Pre-Wedding', 'Behind the Scenes']

const VIDEOS = [
  { id: 'v1', title: 'Arjun & Priya Highlight', location: 'Udaipur', duration: '4:32', year: '2024', category: 'Highlight Reels', thumb: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80&auto=format&fit=crop', src: '/videos/film-1.mp4', featured: true },
  { id: 'v2', title: 'Rohan & Kavya Beach Reel', location: 'Goa', duration: '5:18', year: '2024', category: 'Pre-Wedding', thumb: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80&auto=format&fit=crop', src: '/videos/film-2.mp4', featured: false },
  { id: 'v3', title: 'Vikram & Ananya Reception', location: 'Mumbai', duration: '6:04', year: '2023', category: 'Ceremonies', thumb: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80&auto=format&fit=crop', src: '/videos/film-3.mp4', featured: false },
  { id: 'v4', title: 'Dev & Meera Heritage Film', location: 'Jaipur', duration: '3:47', year: '2023', category: 'Highlight Reels', thumb: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=800&q=80&auto=format&fit=crop', src: '/videos/film-4.mp4', featured: false },
  { id: 'v5', title: 'Mehendi Ceremony Reel', location: 'Punjab', duration: '2:30', year: '2024', category: 'Ceremonies', thumb: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80&auto=format&fit=crop', src: '/videos/preview-1.mp4', featured: false },
  { id: 'v6', title: 'Couple Pre-Wedding Session', location: 'Himachal', duration: '3:15', year: '2023', category: 'Pre-Wedding', thumb: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80&auto=format&fit=crop', src: '/videos/preview-1.mp4', featured: false },
  { id: 'v7', title: 'Sangeet Night Recap', location: 'Chandigarh', duration: '4:02', year: '2024', category: 'Behind the Scenes', thumb: 'https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=800&q=80&auto=format&fit=crop', src: '/videos/preview-1.mp4', featured: false },
  { id: 'v8', title: 'Kerala Backwater Wedding', location: 'Kerala', duration: '5:45', year: '2023', category: 'Highlight Reels', thumb: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80&auto=format&fit=crop', src: '/videos/preview-1.mp4', featured: false },
  { id: 'v9', title: 'Reception Highlights', location: 'Bangalore', duration: '3:22', year: '2024', category: 'Ceremonies', thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80&auto=format&fit=crop', src: '/videos/preview-1.mp4', featured: false },
]

const stagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const card: Variants = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } } }

export default function VideographyPage() {
  const [active, setActive] = useState('All')
  const [playing, setPlaying] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  const filtered = active === 'All' ? VIDEOS : VIDEOS.filter(v => v.category === active)

  const handleEnter = (id: string) => {
    setHovered(id)
    videoRefs.current[id]?.play().catch(() => {})
  }
  const handleLeave = (id: string) => {
    setHovered(null)
    const v = videoRefs.current[id]
    if (v) { v.pause(); v.currentTime = 0 }
  }

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Hero */}
      <section className="relative pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1920&q=40&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="flex items-center gap-3 mb-6 sm:mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.4em] uppercase">Videography · All Stories</span>
          </motion.div>

          <RevealText text="Wedding" className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black text-white leading-[0.85] tracking-tight" as="h1" delay={0.7} />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black leading-[1.25] tracking-tight italic"
              style={{ fontFamily: 'Playfair Display, serif', background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Videography
            </motion.div>
          </div>
          <motion.p className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }}>
            From intimate ceremonies to grand celebrations — every video tells a different love story. Hover to preview, click to watch in full.
          </motion.p>
        </div>
      </section>

      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Highlight Reels · Ceremonies · Pre-Wedding · Behind the Scenes" speed={40} />
      </div>

      {/* Filter + Grid */}
      <section className="py-10 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Filter */}
          <motion.div className="flex flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-14 items-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className="relative px-4 sm:px-5 py-2 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 touch-manipulation">
                {active === cat && <motion.div layoutId="video-tab" className="absolute inset-0 bg-red-500" transition={{ duration: 0.35 }} />}
                <span className={`relative z-10 ${active === cat ? 'text-white' : 'text-gray-400 hover:text-white'}`}>{cat}</span>
                {active !== cat && <span className="absolute inset-0 border border-white/10 hover:border-white/30 transition-colors duration-300" />}
              </button>
            ))}
            <span className="ml-auto text-gray-600 text-xs tracking-widest uppercase hidden sm:block">{filtered.length} videos</span>
          </motion.div>

          {/* Video Grid */}
          <AnimatePresence mode="wait">
            <motion.div key={active}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
              variants={stagger} initial="hidden" animate="visible" exit={{ opacity: 0 }}>
              {filtered.map((vid) => (
                <motion.div key={vid.id} variants={card}
                  className="relative group cursor-pointer overflow-hidden bg-zinc-900"
                  onMouseEnter={() => handleEnter(vid.id)}
                  onMouseLeave={() => handleLeave(vid.id)}
                  onClick={() => setPlaying(vid.id)}
                >
                  <div className="relative aspect-video overflow-hidden">
                    {/* Thumbnail */}
                    <img src={vid.thumb} alt={vid.title} loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />

                    {/* Hover video preview */}
                    <video ref={el => { videoRefs.current[vid.id] = el }} src={vid.src} muted loop playsInline preload="none"
                      controlsList="nodownload" disablePictureInPicture onContextMenu={(e) => e.preventDefault()}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Play button */}
                    <motion.div className="absolute inset-0 flex items-center justify-center"
                      animate={hovered === vid.id ? { opacity: 1 } : { opacity: 0.7 }}>
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border-2 border-white/70"
                        style={{ background: 'rgba(255,30,30,0.25)', backdropFilter: 'blur(6px)' }}>
                        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8 5v10l7-5-7-5z" />
                        </svg>
                      </div>
                    </motion.div>

                    {/* Duration badge */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur px-2.5 py-1 text-[10px] font-mono text-white tracking-widest">
                      {vid.duration}
                    </div>

                    {/* Red border on hover */}
                    <div className="absolute inset-0 border border-transparent group-hover:border-red-500/40 transition-colors duration-500 pointer-events-none" />
                  </div>

                  {/* Info */}
                  <div className="p-4 sm:p-5">
                    <p className="text-gray-500 text-[10px] tracking-[0.3em] uppercase mb-1">{vid.location} · {vid.year}</p>
                    <h3 className="text-white font-bold text-sm sm:text-base group-hover:text-red-400 transition-colors duration-300" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      {vid.title}
                    </h3>
                    <span className="inline-block mt-2 text-[10px] text-gray-600 tracking-widest uppercase border border-white/5 px-2 py-0.5">{vid.category}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {playing && (
          <motion.div className="fixed inset-0 z-[10000] bg-black/96 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setPlaying(null)}>
            <motion.div className="relative w-full max-w-5xl"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}>
              <button className="absolute -top-10 right-0 text-gray-400 hover:text-white text-xs tracking-[0.3em] uppercase flex items-center gap-2" onClick={() => setPlaying(null)}>
                Close <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="aspect-video bg-zinc-900 overflow-hidden">
                <video src={VIDEOS.find(v => v.id === playing)?.src} controls autoPlay controlsList="nodownload noplaybackrate" disablePictureInPicture onContextMenu={(e) => e.preventDefault()} className="w-full h-full" />
              </div>
              <div className="mt-4">
                <h3 className="text-white text-lg sm:text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                  {VIDEOS.find(v => v.id === playing)?.title}
                </h3>
                <p className="text-gray-400 text-sm mt-1">{VIDEOS.find(v => v.id === playing)?.location} · {VIDEOS.find(v => v.id === playing)?.year}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
