'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TESTIMONIALS } from '../utils/constants'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)

  // Auto-advance every 7s
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setDirection(1)
      setCurrent((p) => (p + 1) % TESTIMONIALS.length)
    }, 7000)
    return () => clearInterval(id)
  }, [paused])

  const paginate = (dir: number) => {
    setDirection(dir)
    setCurrent((p) => (p + dir + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  const t = TESTIMONIALS[current]

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  }

  return (
    <section
      className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10 bg-black overflow-hidden relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background BG image with deep blur */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.08, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        >
          <img src={t.image} alt="" className="w-full h-full object-cover" style={{ filter: 'blur(40px)' }} />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
            <motion.div className="h-px bg-red-500"
              initial={{ width: 0 }} whileInView={{ width: 32 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Love Notes</span>
            <motion.div className="h-px bg-red-500"
              initial={{ width: 0 }} whileInView={{ width: 32 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Words From<br />
            <span className="italic" style={{ fontFamily: 'Playfair Display, serif', color: '#FF1E1E' }}>Our Couples</span>
          </h2>
        </motion.div>

        {/* Testimonial Card */}
        <div className="relative min-h-[460px] sm:min-h-[400px] flex items-center">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 sm:gap-12 items-center"
            >
              {/* Couple Image */}
              <motion.div
                className="relative mx-auto md:mx-0 flex-shrink-0"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Image with red corner accents */}
                <div className="relative w-44 h-56 sm:w-56 sm:h-72 md:w-64 md:h-80 overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Red overlay tint */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-900/30 via-transparent to-transparent mix-blend-multiply" />
                  {/* Inner border glow */}
                  <div className="absolute inset-0 border border-white/10" />
                </div>

                {/* Floating corner accents */}
                <motion.div
                  className="absolute -top-2 -left-2 w-8 h-8 sm:w-10 sm:h-10 border-l-2 border-t-2 border-red-500"
                  initial={{ opacity: 0, x: -20, y: -20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />
                <motion.div
                  className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 border-r-2 border-b-2 border-red-500"
                  initial={{ opacity: 0, x: 20, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />

                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-red-500 text-black text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-bold px-3 py-1.5 whitespace-nowrap"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  Real Couple
                </motion.div>
              </motion.div>

              {/* Quote + Info */}
              <div className="text-center md:text-left">
                {/* Big quote mark */}
                <div
                  className="text-red-500/30 text-7xl sm:text-8xl md:text-9xl font-serif leading-none mb-2 select-none"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  "
                </div>

                <blockquote
                  className="text-white text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed font-light max-w-2xl mb-6 sm:mb-8 -mt-4 sm:-mt-6 px-2 md:px-0"
                  style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic' }}
                >
                  {t.quote}
                </blockquote>

                {/* Name + Location */}
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <div className="h-px w-8 bg-red-500" />
                  <div>
                    <div
                      className="text-white font-bold text-sm sm:text-base"
                      style={{ fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {t.name}
                    </div>
                    <div className="text-gray-500 text-[10px] sm:text-xs tracking-[0.3em] uppercase mt-0.5">
                      {t.location}
                    </div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex justify-center md:justify-start gap-1 mt-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <motion.svg
                      key={i}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 + i * 0.08 }}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </motion.svg>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mt-10 sm:mt-14">
          <button
            onClick={() => paginate(-1)}
            className="w-11 h-11 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-400 transition-all duration-300 touch-manipulation"
            aria-label="Previous testimonial"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Thumbnail dots — using avatar minis */}
          <div className="flex gap-2 sm:gap-3 items-center">
            {TESTIMONIALS.map((tn, i) => (
              <button
                key={tn.id}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
                className={`relative transition-all duration-500 touch-manipulation overflow-hidden ${
                  i === current ? 'w-10 h-10 sm:w-11 sm:h-11 ring-2 ring-red-500 ring-offset-2 ring-offset-black' : 'w-7 h-7 sm:w-8 sm:h-8 opacity-40 hover:opacity-90'
                }`}
                style={{ borderRadius: '50%' }}
                aria-label={`View testimonial ${i + 1}`}
              >
                <img src={tn.image} alt={tn.name} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <button
            onClick={() => paginate(1)}
            className="w-11 h-11 sm:w-12 sm:h-12 border border-white/10 flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-400 transition-all duration-300 touch-manipulation"
            aria-label="Next testimonial"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Progress bar (auto-advance indicator) */}
        <div className="mt-6 max-w-md mx-auto h-px bg-white/5 overflow-hidden">
          <motion.div
            key={`progress-${current}-${paused}`}
            className="h-full bg-red-500"
            initial={{ width: '0%' }}
            animate={{ width: paused ? '100%' : '100%' }}
            transition={{ duration: paused ? 0 : 7, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  )
}
