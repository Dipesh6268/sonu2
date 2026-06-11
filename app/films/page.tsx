'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FEATURED_FILMS } from '../utils/constants'
import RevealText from '../components/RevealText'
import Marquee from '../components/Marquee'
import Footer from '../components/Footer'

export default function FilmsPage() {
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  const handleEnter = (id: string) => {
    setHoveredId(id)
    const v = videoRefs.current[id]
    if (v) v.play().catch(() => {})
  }
  const handleLeave = (id: string) => {
    setHoveredId(null)
    const v = videoRefs.current[id]
    if (v) { v.pause(); v.currentTime = 0 }
  }

  return (
    <main className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Page Hero */}
      <section className="relative pt-28 sm:pt-36 md:pt-40 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center gap-3 mb-6 sm:mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="h-px w-8 sm:w-12 bg-red-500" />
            <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">Selected work · 2017–2024</span>
          </motion.div>

          <RevealText
            text="Films"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black text-white leading-[0.85] tracking-tight"
            as="h1"
            delay={0.7}
          />
          <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
            <motion.div
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] xl:text-[9rem] 2xl:text-[14rem] font-black leading-[1.25] tracking-tight italic"
              style={{
                fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              & stories
            </motion.div>
          </div>

          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-xl mt-8 sm:mt-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Every film begins with a conversation, a meeting of hearts, and ends with something neither of us could have made alone.
          </motion.p>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 sm:py-8 border-y border-white/5">
        <Marquee text="Watch the films" speed={45} />
      </div>

      {/* Films — alternating rows */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20 md:space-y-24">
          {FEATURED_FILMS.map((film, i) => (
            <motion.article
              key={film.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Video card */}
              <div
                className="relative overflow-hidden cursor-pointer group [direction:ltr]"
                style={{ aspectRatio: '16/10' }}
                onMouseEnter={() => handleEnter(film.id)}
                onMouseLeave={() => handleLeave(film.id)}
                onClick={() => setActiveModal(film.id)}
              >
                <img
                  src={film.thumbnail}
                  alt={film.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <video
                  ref={(el) => { videoRefs.current[film.id] = el }}
                  src={film.video}
                  muted
                  loop
                  playsInline
                  preload="none"
                  controlsList="nodownload"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Play button */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={hoveredId === film.id ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center border-2 border-white/80"
                    style={{ background: 'rgba(255,30,30,0.2)', backdropFilter: 'blur(8px)' }}>
                    <svg className="w-5 h-5 sm:w-7 sm:h-7 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 5v10l7-5-7-5z" />
                    </svg>
                  </div>
                </motion.div>

                {/* Mobile tap-to-play indicator */}
                <div className="absolute bottom-4 right-4 sm:hidden">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500/80 backdrop-blur">
                    <svg className="w-4 h-4 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 5v10l7-5-7-5z" />
                    </svg>
                  </div>
                </div>

                {/* Film number */}
                <div className="absolute top-4 left-4 text-white text-xs tracking-[0.3em] uppercase bg-black/40 backdrop-blur px-2 py-1">
                  Film {String(i + 1).padStart(2, '0')}
                </div>
              </div>

              {/* Info */}
              <div className="[direction:ltr]">
                <p className="text-red-400 text-xs tracking-[0.4em] uppercase mb-3 sm:mb-4">
                  {film.year} · {film.location}
                </p>
                <h2
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 leading-tight"
                  style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}
                >
                  {film.title}
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6 sm:mb-8 max-w-md text-sm sm:text-base">
                  {film.description}
                </p>
                <div className="flex items-center gap-6 mb-6 sm:mb-8">
                  <div>
                    <div className="text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-1">Duration</div>
                    <div className="text-white text-sm font-mono">{film.duration}</div>
                  </div>
                  <div className="w-px h-8 sm:h-10 bg-white/10" />
                  <div>
                    <div className="text-[10px] text-gray-500 tracking-[0.3em] uppercase mb-1">Year</div>
                    <div className="text-white text-sm font-mono">{film.year}</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(film.id)}
                  className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3 border border-white/20 text-white text-xs tracking-[0.3em] uppercase font-medium hover:border-red-500 hover:text-red-400 transition-all duration-300 w-full sm:w-auto justify-center sm:justify-start"
                >
                  Watch the film
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 5v10l7-5-7-5z" />
                  </svg>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {activeModal !== null && (
          <motion.div
            className="fixed inset-0 z-[10000] bg-black/97 flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-10 sm:-top-12 right-0 text-gray-400 hover:text-white text-xs tracking-[0.3em] uppercase flex items-center gap-2 touch-manipulation"
                onClick={() => setActiveModal(null)}
              >
                Close
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="aspect-video bg-zinc-900 overflow-hidden">
                <video
                  src={FEATURED_FILMS.find(f => f.id === activeModal)?.video}
                  controls
                  autoPlay
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4">
                <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                  {FEATURED_FILMS.find(f => f.id === activeModal)?.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  {FEATURED_FILMS.find(f => f.id === activeModal)?.location} · {FEATURED_FILMS.find(f => f.id === activeModal)?.year}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
