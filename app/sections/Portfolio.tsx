'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CATEGORIES = ['All', 'Weddings', 'Pre-Wedding', 'Highlights']

const ITEMS = [
  { id: 1, category: 'Weddings', label: 'Arjun & Priya', sublabel: 'Udaipur', type: 'image', col: 'col-span-1 md:col-span-2', row: 'row-span-1' },
  { id: 2, category: 'Pre-Wedding', label: 'Rohan & Kavya', sublabel: 'Goa', type: 'image', col: 'col-span-1', row: 'row-span-1' },
  { id: 3, category: 'Highlights', label: 'Vikram & Ananya', sublabel: 'Mumbai', type: 'video', col: 'col-span-1', row: 'row-span-1' },
  { id: 4, category: 'Weddings', label: 'Dev & Meera', sublabel: 'Jaipur', type: 'image', col: 'col-span-1', row: 'row-span-1' },
  { id: 5, category: 'Pre-Wedding', label: 'Aditya & Nisha', sublabel: 'Delhi', type: 'image', col: 'col-span-1 md:col-span-2', row: 'row-span-1' },
  { id: 6, category: 'Highlights', label: 'Karan & Simran', sublabel: 'Punjab', type: 'image', col: 'col-span-1', row: 'row-span-1' },
]

const GRADIENTS = [
  'linear-gradient(135deg, #1a1a2e, #16213e)',
  'linear-gradient(135deg, #0f3460, #533483)',
  'linear-gradient(135deg, #2c003e, #1a0533)',
  'linear-gradient(135deg, #003049, #023e8a)',
  'linear-gradient(135deg, #370617, #6a040f)',
  'linear-gradient(135deg, #1b4332, #081c15)',
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? ITEMS
    : ITEMS.filter(i => i.category === activeCategory)

  return (
    <section id="portfolio" className="py-32 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-red-500" />
                <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Portfolio</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                Our<br />Work
              </h2>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-xs tracking-widest uppercase font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-red-500 text-black'
                      : 'border border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className={`relative group overflow-hidden ${item.col}`}
                style={{ aspectRatio: item.col.includes('col-span-2') ? '21/9' : '4/5', background: GRADIENTS[item.id - 1] }}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Type indicator */}
                {item.type === 'video' && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur px-2 py-1 rounded">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-white text-[10px] tracking-wider">VIDEO</span>
                    </div>
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-gray-400 text-[10px] tracking-widest uppercase bg-black/40 backdrop-blur px-2 py-1">
                    {item.category}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Info on hover */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400"
                >
                  <h3 className="text-white font-bold text-xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {item.label}
                  </h3>
                  <p className="text-gray-400 text-xs tracking-widest mt-1">{item.sublabel}</p>
                </motion.div>

                {/* Play icon for videos */}
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <div className="w-14 h-14 rounded-full border-2 border-white/60 flex items-center justify-center bg-black/30 backdrop-blur">
                      <svg className="w-5 h-5 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 5v10l7-5-7-5z" />
                      </svg>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
