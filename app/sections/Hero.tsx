'use client'

import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import dynamic from 'next/dynamic'
import RevealText from '../components/RevealText'
import MagneticButton from '../components/MagneticButton'

// 3D scene loaded only on client (WebGL requires browser)
const Hero3D = dynamic(() => import('../components/Hero3D'), { ssr: false })

type Particle = { id: number; x: number; y: number; size: number; duration: number; delay: number }

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [particles, setParticles] = useState<Particle[]>([])

  // Generate particles only on client to avoid SSR/hydration mismatch
  useEffect(() => {
    setParticles(
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 6 + 4,
        delay: Math.random() * 4,
      }))
    )
  }, [])
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative w-full h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Video Background with parallax */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{ y: videoY, scale: videoScale }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          controlsList="nodownload"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source src="/videos/film-1.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />
      </motion.div>

      {/* WebGL 3D layer — distorted glassy sphere + particle field */}
      <div className="absolute inset-0 z-[1] opacity-60 pointer-events-none">
        <Hero3D />
      </div>

      {/* Floating red particles — client only */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-red-500"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              boxShadow: `0 0 ${p.size * 4}px rgba(255,30,30,0.6)`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 0.7, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto w-full"
        style={{ y: contentY, opacity }}
      >
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10 mt-10 sm:mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-px w-6 sm:w-12 bg-red-500" />
          <span className="text-red-400 text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.5em] uppercase font-medium">
            Award-Winning · Est. 2017
          </span>
          <div className="h-px w-6 sm:w-12 bg-red-500" />
        </motion.div>

        {/* Main Heading */}
        <RevealText
          text="Crafting timeless"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black text-white leading-[0.95] tracking-tight mb-1"
          as="h1"
          delay={1.7}
        />
        <div style={{ clipPath: 'inset(0 -10px -0.6em -10px)' }}>
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black leading-[1.25] tracking-tight italic"
            style={{
              fontFamily: 'Playfair Display, serif',
              background: 'linear-gradient(90deg, #FF1E1E, #ff6b6b, #FF1E1E)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, delay: 2.3, ease: [0.22, 1, 0.36, 1] }}
          >
            wedding stories
          </motion.h1>
        </div>

        {/* Subtext */}
        <motion.p
          className="text-gray-300 text-sm sm:text-base md:text-lg mt-6 sm:mt-10 mb-8 sm:mb-12 tracking-wide max-w-sm sm:max-w-xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.7 }}
        >
          We're cinematographers, photographers, and storytellers from India.
          We turn your love story into a film you'll watch a thousand times.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3 }}
        >
          <MagneticButton href="/films">
            <div className="group relative px-8 sm:px-10 py-4 bg-red-500 text-black font-bold text-xs tracking-[0.3em] uppercase overflow-hidden w-full sm:w-auto text-center">
              <span className="relative z-10">Watch Films</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
          </MagneticButton>

          <MagneticButton href="/contact">
            <div className="group px-8 sm:px-10 py-4 border border-white/30 text-white font-bold text-xs tracking-[0.3em] uppercase hover:border-red-500 hover:text-red-400 transition-all duration-300 w-full sm:w-auto text-center">
              Enquire Now
            </div>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4 }}
      >
        <span className="text-gray-500 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          className="w-px h-8 sm:h-12 bg-gradient-to-b from-red-500 to-transparent"
          animate={{ scaleY: [0, 1], opacity: [1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.div>

      {/* Corner badges — desktop only */}
      <motion.div
        className="absolute bottom-8 left-6 hidden lg:block z-10 text-gray-500 text-[10px] tracking-[0.4em] uppercase"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.6 }}
      >
        Photoholic / Studio<br />Est. 2017
      </motion.div>
      <motion.div
        className="absolute bottom-8 right-6 hidden lg:block z-10 text-gray-500 text-[10px] tracking-[0.4em] uppercase text-right"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.6 }}
      >
        India · Worldwide<br />200+ Weddings
      </motion.div>

      <style>{`
        /* Global hero styles if needed */
      `}</style>
    </section>
  )
}
