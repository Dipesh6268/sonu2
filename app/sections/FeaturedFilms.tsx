'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import Link from 'next/link'
import { FEATURED_FILMS } from '../utils/constants'
import RevealText from '../components/RevealText'
import Card3D from '../components/Card3D'

export default function FeaturedFilms() {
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

  const stagger: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  }
  const card: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  }

  return (
    <section id="films" className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 sm:mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-4 sm:mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Selected Work</span>
            </motion.div>
            <RevealText
              text="Featured films"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[0.95] tracking-tight"
              as="h2"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xs"
          >
            <p className="text-gray-500 text-sm leading-relaxed mb-3">
              Each film is a unique love story told through light, motion, and emotion.
            </p>
            <Link href="/films" className="inline-flex items-center gap-2 text-red-400 text-xs tracking-[0.3em] uppercase font-medium hover:gap-4 transition-all">
              View all films
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Grid with 3D tilt cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          style={{ perspective: '1500px' }}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {FEATURED_FILMS.map((film, i) => (
            <motion.div
              key={film.id}
              variants={card}
              className={`${i === 0 ? 'md:row-span-2' : ''}`}
            >
              <Card3D intensity={8} scale={1.015} className={`relative overflow-hidden group cursor-pointer touch-manipulation ${i === 0 ? 'aspect-video md:aspect-[3/4]' : 'aspect-video'}`}>
              <div
                className="absolute inset-0"
                onMouseEnter={() => handleEnter(film.id)}
                onMouseLeave={() => handleLeave(film.id)}
                onClick={() => setActiveModal(film.id)}
                data-cursor="video"
              >
              {/* Thumbnail image */}
              <img
                src={film.thumbnail}
                alt={film.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover preview video */}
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

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />

              {/* Play button */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0, opacity: 0 }}
                animate={hoveredId === film.id ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center border-2 border-white/80"
                  style={{ background: 'rgba(255,30,30,0.2)', backdropFilter: 'blur(8px)' }}
                >
                  <svg className="w-7 h-7 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 5v10l7-5-7-5z" />
                  </svg>
                </div>
              </motion.div>

              {/* Top-left tag */}
              <div className="absolute top-5 left-5 z-10">
                <span className="text-white/80 text-[10px] tracking-[0.3em] uppercase bg-black/30 backdrop-blur px-3 py-1.5">
                  {film.year}
                </span>
              </div>

              {/* Mobile tap indicator */}
              <div className="absolute bottom-4 right-4 sm:hidden">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-red-500/80 backdrop-blur">
                  <svg className="w-4 h-4 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 5v10l7-5-7-5z" />
                  </svg>
                </div>
              </div>

              {/* Film info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                <div className="flex justify-between items-end gap-4">
                  <div>
                    <p className="text-gray-300 text-[10px] tracking-[0.3em] uppercase mb-2">{film.location}</p>
                    <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                      {film.title}
                    </h3>
                  </div>
                  <div className="text-gray-300 text-sm font-mono tracking-wider">{film.duration}</div>
                </div>
              </div>

              {/* Hover red border */}
              <div className="absolute inset-0 border border-transparent group-hover:border-red-500/40 transition-colors duration-500 pointer-events-none" />
              </div>
              </Card3D>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeModal !== null && (
          <motion.div
            className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-3 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
              <div className="mt-3 sm:mt-6">
                <h3 className="text-white text-xl sm:text-2xl md:text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}>
                  {FEATURED_FILMS.find(f => f.id === activeModal)?.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 max-w-2xl">
                  {FEATURED_FILMS.find(f => f.id === activeModal)?.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
