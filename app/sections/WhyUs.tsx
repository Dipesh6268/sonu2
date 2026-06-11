'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { WHY_US } from '../utils/constants'

const ICONS = [
  <svg key="camera" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>,
  <svg key="star" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>,
  <svg key="heart" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>,
  <svg key="trophy" className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
  </svg>,
]

function TiltCard({ item, icon, index }: { item: { title: string; description: string }; icon: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })
  const glowX = useTransform(x, [-0.5, 0.5], [0, 100])
  const glowY = useTransform(y, [-0.5, 0.5], [0, 100])
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden cursor-pointer"
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', transformPerspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { x.set(0); y.set(0); setHovered(false) }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Card body */}
      <div className="relative bg-black p-6 sm:p-8 md:p-10 border border-white/5 h-full"
        style={{ background: hovered ? '#0d0d0d' : '#000' }}>

        {/* Animated top + bottom border lines */}
        <motion.div className="absolute top-0 left-0 h-0.5 bg-red-500"
          animate={hovered ? { width: '100%' } : { width: '0%' }}
          transition={{ duration: 0.4 }} />
        <motion.div className="absolute bottom-0 right-0 h-0.5 bg-red-500"
          animate={hovered ? { width: '100%' } : { width: '0%' }}
          transition={{ duration: 0.4, delay: 0.05 }} />

        {/* Moving glow */}
        {hovered && (
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${glowX.get()}% ${glowY.get()}%, rgba(255,30,30,0.07) 0%, transparent 60%)`,
            }}
          />
        )}

        {/* Number */}
        <div
          className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 sm:mb-6 select-none leading-none"
          style={{
            fontFamily: 'Montserrat, sans-serif',
            background: hovered
              ? 'linear-gradient(135deg, #FF1E1E, #ff6b6b)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            transition: 'background 0.4s',
          }}
        >
          0{index + 1}
        </div>

        {/* Icon */}
        <motion.div className="text-red-500 mb-3 sm:mb-4"
          animate={hovered ? { scale: 1.15, rotate: 5 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.3 }}>
          {icon}
        </motion.div>

        <h3 className="text-white font-bold text-base sm:text-lg mb-2 sm:mb-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {item.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  )
}

export default function WhyUs() {
  return (
    <section className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-10 sm:mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
            <motion.div className="h-px bg-red-500"
              initial={{ width: 0 }} whileInView={{ width: 32 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Why Choose Us</span>
            <motion.div className="h-px bg-red-500"
              initial={{ width: 0 }} whileInView={{ width: 32 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            The Photoholic<br />
            <span className="italic" style={{ fontFamily: 'Playfair Display, serif', color: '#FF1E1E' }}>Difference</span>
          </h2>
        </motion.div>

        {/* 3D Tilt Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5" style={{ perspective: '1200px' }}>
          {WHY_US.map((item, i) => (
            <TiltCard key={item.title} item={item} icon={ICONS[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
