'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '../components/AnimatedCounter'
import { STATS } from '../utils/constants'

export default function Stats() {
  return (
    <section className="py-12 sm:py-16 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Red accent line */}
      <motion.div
        className="absolute top-0 left-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent w-full"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent w-full"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="bg-black/80 px-6 sm:px-10 py-8 sm:py-10 text-center group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ backgroundColor: 'rgba(255,30,30,0.03)' }}
            >
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-red-500"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
              />
              <div
                className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-2 group-hover:text-red-400 transition-colors duration-300"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <AnimatedCounter value={stat.number} duration={2.5} />
              </div>
              <div className="text-gray-500 text-[10px] sm:text-xs tracking-[0.3em] uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
