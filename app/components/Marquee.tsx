'use client'

import { motion } from 'framer-motion'

interface MarqueeProps {
  text: string
  speed?: number
  direction?: 'left' | 'right'
  className?: string
  separator?: string
}

export default function Marquee({
  text,
  speed = 30,
  direction = 'left',
  className = '',
  separator = '✦',
}: MarqueeProps) {
  // Build a long string with separators
  const items = Array(8).fill(text)

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex gap-12 items-center w-max"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-12 text-7xl md:text-9xl font-black uppercase tracking-tight"
            style={{ fontFamily: 'Montserrat, sans-serif' }}>
            <span>{item}</span>
            <span className="text-red-500">{separator}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
