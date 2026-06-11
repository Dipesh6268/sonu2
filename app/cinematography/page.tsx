'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'

const FILMS = [
  {
    id: 'arjun-priya',
    title: 'Arjun & Priya',
    location: 'Udaipur, Rajasthan',
    duration: '4:32',
    year: '2024',
    category: 'Destination Wedding',
    description: 'A regal celebration set against the lakes of Udaipur. Every glance, every laugh, every quiet moment captured in cinematic gold.',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=85&auto=format&fit=crop',
    video: '/videos/film-1.mp4',
    awards: ['Best Wedding Film 2024', 'IWPA Gold'],
  },
  {
    id: 'rohan-kavya',
    title: 'Rohan & Kavya',
    location: 'Goa, India',
    duration: '5:18',
    year: '2024',
    category: 'Beach Wedding',
    description: 'A beach destination wedding where the Arabian Sea was both witness and soundtrack. Sun, sand, and a love story written in cinema.',
    thumbnail: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&q=85&auto=format&fit=crop',
    video: '/videos/film-2.mp4',
    awards: ['Best Cinematography 2024'],
  },
  {
    id: 'vikram-ananya',
    title: 'Vikram & Ananya',
    location: 'Mumbai',
    duration: '6:04',
    year: '2023',
    category: 'City Wedding',
    description: 'A Bollywood-inspired wedding film with all the drama, color, and dance the city is famous for. Three days of magic in six minutes of cinema.',
    thumbnail: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=85&auto=format&fit=crop',
    video: '/videos/film-3.mp4',
    awards: ['Top 10 Wedding Films India 2023'],
  },
  {
    id: 'dev-meera',
    title: 'Dev & Meera',
    location: 'Jaipur, Rajasthan',
    duration: '3:47',
    year: '2023',
    category: 'Heritage Wedding',
    description: 'A pink city palace wedding. Heritage, tradition, and a love that needed no translation — only the right lens.',
    thumbnail: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1200&q=85&auto=format&fit=crop',
    video: '/videos/film-4.mp4',
    awards: ['Best Heritage Film 2023', 'IWPA Silver'],
  },
]

export default function CinematographyPage() {
  const [active, setActive] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})
  const headerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: headerRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [0.15, 0.05])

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
      <section ref={headerRef} className="relative pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: bgY, opacity: bgOpacity }}>
          <img src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=40&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/60 to-black" />
        </motion.div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="flex items-center gap-3 mb-6 sm:mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.4em] uppercase">Cinematography · Award-Winning Films</span>
          </motion.div>

          <RevealText text="Cinematic" className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black text-white leading-[0.85] tracking-tight" as="h1" delay={0.7} />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black leading-[1.25] tracking-tight italic"
              style={{ fontFamily: 'Playfair Display, serif', background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Masterpieces
            </motion.div>
          </div>
          <motion.p className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }}>
            Award-winning films crafted with cinema-grade equipment, color science, and emotional storytelling. Each film is a world unto itself.
          </motion.p>
        </div>
      </section>

      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Cinematic Films · Award Winning · Emotional Storytelling" speed={45} />
      </div>

      {/* Films — full-width cinematic cards */}
      <section className="py-10 sm:py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
          {FILMS.map((film, i) => (
            <motion.div
              key={film.id}
              className="relative overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleEnter(film.id)}
              onMouseLeave={() => handleLeave(film.id)}
              onClick={() => setActive(film.id)}
              data-cursor="hover"
            >
              {/* Aspect ratio container */}
              <div className="relative aspect-video sm:aspect-[21/9] overflow-hidden">
                {/* Thumbnail */}
                <img src={film.thumbnail} alt={film.title} loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />

                {/* Hover video */}
                <video ref={el => { videoRefs.current[film.id] = el }} src={film.video} muted loop playsInline preload="none"
                  controlsList="nodownload" disablePictureInPicture onContextMenu={(e) => e.preventDefault()}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center p-6 sm:p-10 md:p-16">
                  <div className="flex-1">
                    {/* Number */}
                    <div className="text-white/10 font-black text-5xl sm:text-7xl md:text-9xl leading-none mb-2 select-none" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      0{i + 1}
                    </div>
                    <p className="text-red-400 text-[10px] sm:text-xs tracking-[0.4em] uppercase mb-2">{film.category} · {film.location}</p>
                    <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                      {film.title}
                    </h2>
                    <p className="text-gray-300 text-sm leading-relaxed max-w-md mb-4 hidden sm:block">{film.description}</p>

                    {/* Awards */}
                    <div className="flex flex-wrap gap-2">
                      {film.awards.map(a => (
                        <span key={a} className="text-[10px] tracking-widest uppercase text-yellow-400/80 border border-yellow-400/20 px-2 py-1 bg-black/30 backdrop-blur">
                          ★ {a}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Play + duration */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-3 ml-4">
                    <motion.div
                      className="w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border-2 border-white/60"
                      style={{ background: 'rgba(255,30,30,0.2)', backdropFilter: 'blur(8px)' }}
                      animate={hovered === film.id ? { scale: 1.1 } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg className="w-5 h-5 sm:w-7 sm:h-7 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 5v10l7-5-7-5z" />
                      </svg>
                    </motion.div>
                    <span className="text-white/60 text-xs font-mono">{film.duration}</span>
                    <span className="text-white/40 text-[10px] tracking-widest">{film.year}</span>
                  </div>
                </div>

                {/* Red border on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-red-500/40 transition-colors duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-[10000] bg-black/96 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}>
            <motion.div className="relative w-full max-w-6xl"
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}>
              <button className="absolute -top-10 sm:-top-12 right-0 text-gray-400 hover:text-white text-xs tracking-[0.3em] uppercase flex items-center gap-2" onClick={() => setActive(null)}>
                Close <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="aspect-video bg-zinc-900 overflow-hidden">
                <video src={FILMS.find(f => f.id === active)?.video} controls autoPlay controlsList="nodownload noplaybackrate" disablePictureInPicture onContextMenu={(e) => e.preventDefault()} className="w-full h-full object-cover" />
              </div>
              <div className="mt-4 sm:mt-6">
                <h3 className="text-white text-xl sm:text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                  {FILMS.find(f => f.id === active)?.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 max-w-2xl">{FILMS.find(f => f.id === active)?.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
