'use client'

import { useRef } from 'react'
import { motion, type Variants } from 'framer-motion'
import Card3D from '../components/Card3D'
import { BRAND } from '../utils/constants'

const POSTS = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop',
    type: 'video',
    likes: '2.4k',
    caption: 'Arjun & Priya · Udaipur',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '1.8k',
    caption: 'Pre-wedding · Golden Hour',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&q=80&auto=format&fit=crop',
    type: 'video',
    likes: '3.1k',
    caption: 'Vikram & Ananya · Mumbai',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '2.7k',
    caption: 'Quiet Moments · Delhi',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '4.2k',
    caption: 'Dev & Meera · Jaipur',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&q=80&auto=format&fit=crop',
    type: 'video',
    likes: '1.9k',
    caption: 'Mehendi Magic · Punjab',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '3.5k',
    caption: 'The Embrace · Kerala',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '2.2k',
    caption: 'Wanderers · Himachal',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80&auto=format&fit=crop',
    type: 'video',
    likes: '5.1k',
    caption: 'Reception Lights · Bangalore',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '1.6k',
    caption: 'Bridal Portrait · Hyderabad',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&q=80&auto=format&fit=crop',
    type: 'image',
    likes: '2.9k',
    caption: 'Soft Light · Pondicherry',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1525258946800-98cfd641d0de?w=600&q=80&auto=format&fit=crop',
    type: 'video',
    likes: '3.8k',
    caption: 'Sangeet Night · Chandigarh',
  },
]

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const item: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function Instagram() {
  return (
    <section className="py-16 sm:py-24 md:py-32 xl:py-40 px-4 sm:px-6 xl:px-10 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="h-px w-8 bg-red-500" />
              <span className="text-red-400 text-xs tracking-[0.4em] uppercase">Instagram</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              Follow Our<br />
              <span style={{ color: '#FF1E1E' }}>Journey</span>
            </h2>
          </div>

          <motion.a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 border border-white/10 text-gray-300 hover:border-red-500 hover:text-white transition-all duration-300 text-xs tracking-[0.3em] uppercase self-start md:self-auto"
            whileHover={{ x: 4 }}
          >
            <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            {BRAND.instagram}
          </motion.a>
        </motion.div>

        {/* Grid — 3 cols, 4 rows = 12 posts, first post spans 2 rows */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-1 sm:gap-1.5"
          style={{ perspective: '1500px' }}
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {POSTS.map((post, i) => (
            <motion.a
              key={post.id}
              href={BRAND.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              className={`relative group overflow-hidden bg-zinc-900 ${
                i === 0 ? 'row-span-2 col-span-1' : ''
              }`}
              style={{
                aspectRatio: i === 0 ? 'auto' : '1/1',
                transformStyle: 'preserve-3d',
              }}
              whileHover={{ scale: 1.04, z: 30, rotateX: -3, rotateY: 3 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Image */}
              <img
                src={post.src}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ minHeight: i === 0 ? '100%' : undefined }}
              />

              {/* Dark overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-400" />

              {/* Video indicator */}
              {post.type === 'video' && (
                <div className="absolute top-2.5 right-2.5 z-10">
                  <svg className="w-3.5 h-3.5 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zm12.553 1.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
              )}

              {/* Hover info */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-3 text-center z-10">
                {/* Likes */}
                <div className="flex items-center gap-1.5 mb-2">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  <span className="text-white text-xs font-bold tracking-wider">{post.likes}</span>
                </div>
                {/* Caption */}
                <p className="text-white/80 text-[10px] sm:text-xs tracking-wider leading-tight px-2">
                  {post.caption}
                </p>
              </div>

              {/* Red border on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-red-500/50 transition-colors duration-400 pointer-events-none z-20" />
            </motion.a>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-10 sm:mt-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href={BRAND.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-gray-400 text-xs tracking-[0.3em] uppercase font-medium hover:text-white hover:gap-5 transition-all duration-300"
          >
            <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            See all posts on Instagram
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
