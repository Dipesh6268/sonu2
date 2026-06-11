'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { PROCESS_STEPS } from '../utils/constants'

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 20%'] })
  const lineWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="process" ref={ref} className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10 relative" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14 sm:mb-20 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4 sm:mb-6">
            <div className="h-px w-8 bg-red-500" />
            <span className="text-red-400 text-xs tracking-[0.4em] uppercase">How It Works</span>
            <div className="h-px w-8 bg-red-500" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Your Journey<br />With Us
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Animated connecting line — desktop only */}
          <div className="hidden md:block absolute top-[55px] left-0 right-0 h-px bg-white/5 mx-24 lg:mx-32">
            <motion.div className="h-full bg-red-500" style={{ width: lineWidth }} />
          </div>

          {/* Mobile: vertical line */}
          <div className="md:hidden absolute left-7 top-8 bottom-8 w-px bg-white/5">
            <motion.div
              className="w-full bg-red-500"
              style={{ height: lineWidth }}
            />
          </div>

          {/* Desktop grid / Mobile stacked */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-10 md:gap-4">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                className="relative flex md:flex-col items-start md:items-center text-left md:text-center gap-5 md:gap-0 pl-16 md:pl-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Circle */}
                <motion.div
                  className="relative z-10 flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-[100px] md:h-[100px] lg:w-[120px] lg:h-[120px] rounded-full border border-white/10 flex items-center justify-center md:mb-6 lg:mb-8 absolute left-0 md:static"
                  whileHover={{ borderColor: 'rgba(255,30,30,0.5)', scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-5 h-5 md:w-7 md:h-7 rounded-full bg-red-500 flex items-center justify-center">
                    <span className="text-black text-[10px] md:text-xs font-black">{i + 1}</span>
                  </div>
                  <div className="text-xl md:text-3xl font-black text-white/10 select-none absolute" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {step.number}
                  </div>
                  <div className="relative z-10 text-red-400">
                    {i === 0 && <svg className="w-5 h-5 md:w-7 md:h-7 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
                    {i === 1 && <svg className="w-5 h-5 md:w-7 md:h-7 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
                    {i === 2 && <svg className="w-5 h-5 md:w-7 md:h-7 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>}
                    {i === 3 && <svg className="w-5 h-5 md:w-7 md:h-7 lg:w-8 lg:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>}
                  </div>
                </motion.div>

                {/* Text */}
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg md:text-xl mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs md:max-w-[180px] lg:max-w-[200px] mx-auto md:mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14 sm:mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-red-500 text-black font-bold text-xs sm:text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300"
          >
            Start The Journey
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
