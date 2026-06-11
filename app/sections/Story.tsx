'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import RevealText from '../components/RevealText'
import ImageReveal from '../components/ImageReveal'
import AnimatedCounter from '../components/AnimatedCounter'
import { STATS } from '../utils/constants'

export default function Story() {
  return (
    <section id="story" className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10 overflow-hidden relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-14 lg:gap-24 items-center">

          {/* Left: Image with parallax + reveal */}
          <motion.div className="relative pb-10 sm:pb-8 lg:pb-0">
            <ImageReveal
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80&auto=format&fit=crop"
              alt="Wedding moment"
              aspectRatio="4/5"
              parallax
            />

            {/* Corner decorations */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-10 h-10 sm:w-16 sm:h-16 border-l-2 border-t-2 border-red-500" />
            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-10 h-10 sm:w-16 sm:h-16 border-r-2 border-b-2 border-red-500" />

            {/* Floating stat card */}
            <motion.div
              className="absolute -bottom-6 -right-3 sm:-right-6 md:right-0 bg-black border border-white/10 p-4 sm:p-6 md:p-8 backdrop-blur-md"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-10">
                {STATS.slice(0, 2).map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-1" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                      <AnimatedCounter value={s.number} />
                    </div>
                    <div className="text-gray-500 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: text */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6 sm:mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Our Story</span>
            </motion.div>

            <RevealText
              text="We don't just"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
              as="h2"
            />
            <RevealText
              text="shoot weddings."
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight italic mb-6 sm:mb-10"
              as="h2"
              delay={0.2}
            />

            <motion.p
              className="text-gray-400 text-base sm:text-lg leading-relaxed mb-5 sm:mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              We capture moments you'll <span className="text-white font-semibold">feel forever</span>. Every tear, every laugh, every stolen glance — told through the language of cinema.
            </motion.p>

            <motion.p
              className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8 sm:mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Founded by two passionate storytellers, Photoholic Studio has spent years perfecting the art of emotional filmmaking. We believe your wedding film should be something you return to again and again.
            </motion.p>

            <motion.div
              className="h-px w-full bg-white/5 mb-6 sm:mb-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.7 }}
              style={{ transformOrigin: 'left' }}
            />

            <motion.blockquote
              className="border-l-2 border-red-500 pl-5 sm:pl-6 mb-8 sm:mb-10"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-white italic text-lg sm:text-xl leading-relaxed" style={{ fontFamily: 'Playfair Display, serif' }}>
                "Every love story is beautiful. Let us help you tell yours."
              </p>
              <footer className="text-gray-500 text-sm mt-3 tracking-wider">— Photoholic Studio</footer>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-red-400 text-xs tracking-[0.3em] uppercase font-medium hover:gap-5 transition-all duration-300"
              >
                Read our full story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
